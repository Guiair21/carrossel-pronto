// Tira o fundo liso de uma imagem (a que veio do ChatGPT, do Gemini ou do Grok) e salva um PNG recortado.
// Uso: node recortar.mjs imagens/objeto-original.png imagens/objeto-capa.png
// Sobrou fundo num vão fechado (alça, grade, espiral)? Rode de novo com --furos no fim.
// Funciona com fundo de UMA cor só. Se a imagem já tiver transparência, só apara as sobras.
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { abrirNavegador } from './navegador.mjs';

const args = process.argv.slice(2);
const furos = args.includes('--furos');
const [entrada, saida] = args.filter(a => a !== '--furos');
if (!entrada || !saida || !existsSync(entrada)) {
  console.error('Uso: node recortar.mjs imagem-original.png imagem-recortada.png [--furos]');
  process.exit(1);
}
if (resolve(entrada) === resolve(saida)) { console.error('Use um nome diferente na saída, para não perder a original.'); process.exit(1); }
if (!/\.png$/i.test(saida)) { console.error('A saída precisa terminar em .png (o JPG não guarda fundo transparente).'); process.exit(1); }

const bytes = readFileSync(entrada);
const tipo = bytes[0] === 0x89 ? 'png' : bytes[0] === 0xff ? 'jpeg' : bytes.toString('latin1', 8, 12) === 'WEBP' ? 'webp' : null;
if (!tipo) { console.error('Formato não reconhecido. Use PNG, JPG ou WEBP.'); process.exit(1); }

function recortar(img, furos) {
  let sobrou = false;
  const escala = Math.min(1, 1400 / Math.max(img.width, img.height));
  const L = Math.round(img.width * escala), A = Math.round(img.height * escala);
  const c = document.createElement('canvas'); c.width = L; c.height = A;
  const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, L, A);
  const dados = x.getImageData(0, 0, L, A), d = dados.data;
  const borda = [];
  for (let i = 0; i < L; i++) borda.push(i, (A - 1) * L + i);
  for (let j = 0; j < A; j++) borda.push(j * L, j * L + L - 1);
  const jaTem = borda.filter(p => d[p * 4 + 3] < 20).length > borda.length * .5;
  if (!jaTem) {
    const mediana = k => borda.map(p => d[p * 4 + k]).sort((a, b) => a - b)[borda.length >> 1];
    const F = [mediana(0), mediana(1), mediana(2)];
    const dist = p => Math.max(Math.abs(d[p * 4] - F[0]), Math.abs(d[p * 4 + 1] - F[1]), Math.abs(d[p * 4 + 2] - F[2]));
    const lisa = borda.filter(p => dist(p) <= 22).length / borda.length;
    if (lisa < .8) return { erro: 'O fundo não é liso (ou o objeto encosta na borda). Peça a imagem de novo com "fundo de uma cor só" e o objeto inteiro com folga em volta.' };
    // Anda a partir da borda: o que é da cor do fundo sai, o que está dentro do objeto fica.
    const fora = new Uint8Array(L * A), fila = borda.filter(p => dist(p) <= 22);
    fila.forEach(p => { fora[p] = 1; });
    while (fila.length) {
      const p = fila.pop(), i = p % L, j = (p / L) | 0;
      for (const [q, vale] of [[p - 1, i > 0], [p + 1, i < L - 1], [p - L, j > 0], [p + L, j < A - 1]])
        if (vale && !fora[q] && dist(q) <= 22) { fora[q] = 1; fila.push(q); }
    }
    {
      // Vãos fechados: manchas da cor exata do fundo, grandes o bastante para não serem brilho ou sombra do objeto.
      const visto = new Uint8Array(L * A), minimo = L * A * .00005;
      for (let ini = 0; ini < L * A; ini++) {
        if (visto[ini] || fora[ini] || dist(ini) > 20) continue;
        const mancha = [ini]; visto[ini] = 1;
        for (let k = 0; k < mancha.length; k++) {
          const p = mancha[k], i = p % L, j = (p / L) | 0;
          for (const [q, vale] of [[p - 1, i > 0], [p + 1, i < L - 1], [p - L, j > 0], [p + L, j < A - 1]])
            if (vale && !visto[q] && !fora[q] && dist(q) <= 20) { visto[q] = 1; mancha.push(q); }
        }
        if (mancha.length < minimo) continue;
        if (furos) for (const p of mancha) fora[p] = 1; else if (mancha.length > minimo * 6) sobrou = true;
      }
    }
    // Suaviza 2 pixels na beira e tira o resto da cor do fundo que ficou misturada.
    const perto = p => { const i = p % L, j = (p / L) | 0; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const m = i + a, n = j + b; if (m >= 0 && n >= 0 && m < L && n < A && fora[n * L + m]) return true; } return false; };
    for (let p = 0; p < L * A; p++) {
      if (fora[p]) { d[p * 4 + 3] = 0; continue; }
      if (!perto(p)) continue;
      const alfa = Math.min(1, Math.max(.05, (dist(p) - 10) / 70));
      for (let k = 0; k < 3; k++) d[p * 4 + k] = Math.max(0, Math.min(255, (d[p * 4 + k] - F[k] * (1 - alfa)) / alfa));
      d[p * 4 + 3] = Math.round(alfa * 255);
    }
    x.putImageData(dados, 0, 0);
  }
  let e = L, t = A, r = -1, b = -1, cheio = 0;
  for (let p = 0; p < L * A; p++) if (d[p * 4 + 3] > 12) { const i = p % L, j = (p / L) | 0; cheio++; if (i < e) e = i; if (i > r) r = i; if (j < t) t = j; if (j > b) b = j; }
  if (cheio < L * A * .02) return { erro: 'Sobrou quase nada depois do recorte: o objeto é da mesma cor do fundo. Peça de novo com fundo branco (objeto escuro) ou preto (objeto claro).' };
  const s = document.createElement('canvas'); s.width = r - e + 1; s.height = b - t + 1;
  s.getContext('2d').drawImage(c, e, t, s.width, s.height, 0, 0, s.width, s.height);
  return { png: s.toDataURL('image/png').split(',')[1], largura: s.width, altura: s.height, sobrou };
}

const pasta = mkdtempSync(join(tmpdir(), 'recorte-'));
const pagina = join(pasta, 'recorte.html');
writeFileSync(pagina, `<!doctype html><meta charset="utf-8"><body><script>${recortar}
const img = new Image();
const fim = r => { const p = document.createElement('pre'); p.id = 'fim'; p.textContent = JSON.stringify(r); document.body.append(p); };
img.onload = () => { try { fim(recortar(img, ${furos})); } catch (e) { fim({ erro: String(e) }); } };
img.onerror = () => fim({ erro: 'A imagem está corrompida.' });
img.src = 'data:image/${tipo};base64,${bytes.toString('base64')}';
</script>`);
const navegador = await abrirNavegador();
const achado = await navegador.abrir(pathToFileURL(pagina).href, "document.getElementById('fim')?.textContent").catch(() => null);
await navegador.fechar();
rmSync(pasta, { recursive: true, force: true });
const r = achado ? JSON.parse(achado) : { erro: 'O navegador não respondeu. Rode de novo.' };
if (r.erro) { console.error(r.erro); process.exit(1); }
writeFileSync(saida, Buffer.from(r.png, 'base64'));
console.log(`ok ${saida} (${r.largura}x${r.altura}, fundo transparente)`);
if (r.sobrou) console.log('Confira: ficou alguma área fechada da cor do fundo. Se for um vão (alça, grade, espiral), rode de novo com --furos. Se for parte do objeto (tela, papel), deixe assim.');
