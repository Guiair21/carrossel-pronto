// Gera lamina-01.png, lamina-02.png... (1080x1350) a partir do carrossel.html.
// Usa o Chrome ou o Edge que já está no computador. Não precisa instalar pacote nenhum.
// Uso: node exportar.mjs caminho/para/carrossel.html
import { existsSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { abrirNavegador } from './navegador.mjs';

const arquivo = process.argv[2];
if (!arquivo) {
  console.error('Uso: node exportar.mjs caminho/para/carrossel.html');
  process.exit(1);
}
if (!existsSync(arquivo)) {
  console.error(`Arquivo não encontrado: ${arquivo}. Confira o caminho do carrossel.html.`);
  process.exit(1);
}
const caminho = resolve(arquivo);
const pasta = dirname(caminho);
const icones = join(dirname(fileURLToPath(import.meta.url)), 'icones');
const erros = [];

// 1. Cola o desenho dos ícones: <span class="ic" data-ic="clock"></span>
let html = readFileSync(caminho, 'utf8');
const comIcones = html.replace(/<!--[\s\S]*?-->|(<span\b[^>]*\bdata-ic=["']([^"']*)["'][^>]*>)[\s\S]*?<\/span>/g, (tudo, abre, nome) => {
  if (!abre) return tudo; // trecho comentado
  const svg = join(icones, `${nome}.svg`);
  if (!/^[a-z0-9-]+$/.test(nome) || !existsSync(svg)) { erros.push(`ícone "${nome}" não existe na pasta icones/`); return tudo; }
  return abre + readFileSync(svg, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s+/g, ' ').trim() + '</span>';
});
const mudou = comIcones !== html;
html = comIcones;

// 2. Confere o que ficou faltando, sem olhar para o que está comentado.
const limpo = html.replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
const texto = limpo.replace(/<(script|style|title)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '');
for (const m of new Set(texto.match(/\[[^\]]{2,}\]/g) || [])) erros.push(`texto do modelo sem trocar: ${m.replace(/\s+/g, ' ')}`);
for (const m of limpo.matchAll(/<(\w+)\b[^>]*\bclass=["'](?:[^"']*\s)?ic(?:\s[^"']*)?["'][^>]*>\s*(?!<svg)/g)) if (!limpo.slice(m.index + m[0].length).startsWith('<svg')) erros.push('há um ícone sem desenho: use <span class="ic" data-ic="nome"></span>');
const imagens = [...limpo.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g), ...limpo.matchAll(/<img\b[^>]*?\bsrc=(["'])(.*?)\1/g)].map(m => m[2]);
for (const img of new Set(imagens)) {
  if (/^(data:|https?:|#)/.test(img)) continue;
  if (!existsSync(resolve(pasta, decodeURI(img)))) erros.push(`imagem não encontrada: ${img}. Salve o arquivo com esse nome em imagens/, ou troque o <img> por <div class="falta-imagem" data-arquivo="..."> até ela chegar.`);
}
if (erros.length) {
  console.error('Antes de exportar, corrija:\n- ' + erros.join('\n- '));
  process.exit(1);
}

if (mudou) writeFileSync(caminho, html);

// 3. Mede a página inteira de uma vez.
const url = pathToFileURL(caminho).href;
let navegador = await abrirNavegador();
process.on('uncaughtException', async e => { console.error('Erro inesperado: ' + e.message); await navegador.fechar(); process.exit(1); });
const sair = async codigo => { await navegador.fechar(); process.exit(codigo); };
const bruto = await navegador.abrir(url, 'document.body.dataset.relatorio');
if (!bruto) {
  console.error('A página não carregou direito. Confira se o <script> do fim do modelo continua no arquivo.');
  await sair(1);
}
const { laminas, fontes } = JSON.parse(bruto);
if (!laminas.length) {
  console.error('Nenhuma lâmina encontrada (procuro <section class="lamina">).');
  await sair(1);
}
if (!fontes) console.error('AVISO: as fontes do Google não carregaram (sem internet?). As lâminas vão sair com a fonte do sistema.');

// Antivírus e sincronização de pasta às vezes seguram o arquivo por um instante: insiste um pouco.
async function gravar(destino, dados) {
  for (let k = 0; k < 12; k++) { try { writeFileSync(destino, dados); return true; } catch { await new Promise(r => setTimeout(r, 250)); } }
  return false;
}

// 4. Gera um PNG por lâmina e confere o tamanho de cada um.
for (const f of readdirSync(pasta)) if (/^(rascunho-)?lamina-\d+\.png$/.test(f)) try { rmSync(join(pasta, f), { force: true, maxRetries: 5, retryDelay: 200 }); } catch {}
let ok = 0;
const pendentes = [];
// Se falta imagem em qualquer lâmina, o carrossel inteiro é rascunho: nenhuma sai com nome de pronta.
const rascunho = laminas.some(l => (l.faltam || []).length);
for (const [i, { cabe, vazia, problemas = [], avisos = [], faltam = [] }] of laminas.entries()) {
  const num = i + 1;
  if (vazia) { console.error(`lâmina ${num}: vazia. Preencha ou apague.`); continue; }
  let png, motivo = 'a página não respondeu';
  for (let tentativa = 0; tentativa < 2 && !png; tentativa++) {
    try { if (await navegador.abrir(`${url}?l=${num}`, 'document.body.dataset.relatorio')) png = await navegador.foto(); }
    catch (e) { motivo = e.message; await navegador.fechar(); navegador = await abrirNavegador(); }
  }
  if (png && !cabe) {
    console.error(`lâmina ${num}: corrija e rode de novo:\n  - ` + (problemas.length ? problemas.join('\n  - ') : 'texto demais, não coube.'));
    continue;
  }
  if (!png) { console.error(`lâmina ${num}: o navegador não gerou a imagem (${motivo}). Rode de novo.`); continue; }
  if (png.readUInt32BE(16) !== 1080 || png.readUInt32BE(20) !== 1350) { console.error(`lâmina ${num}: saiu fora de 1080x1350.`); continue; }
  const saida = join(pasta, `${rascunho ? 'rascunho-' : ''}lamina-${String(num).padStart(2, '0')}.png`);
  if (!await gravar(saida, png)) { console.error(`lâmina ${num}: o computador não deixou gravar ${saida}. Feche a imagem se ela estiver aberta e rode de novo.`); continue; }
  ok++; console.log('ok', saida);
  if (faltam.length) pendentes.push(`lâmina ${num}: ${faltam.join(', ')}`);
  for (const p of avisos) console.log(`  aviso, lâmina ${num}: ${p}`);
}
if (pendentes.length) {
  console.log(`${ok} de ${laminas.length} lâminas exportadas em ${pasta}, mas AINDA FALTAM IMAGENS (todas saíram como rascunho-lamina-NN.png; não está pronto para postar):\n  - ` + pendentes.join('\n  - '));
  await sair(2);
}
if (ok === laminas.length) { console.log(`${laminas.length} de ${laminas.length} lâminas prontas em ${pasta}`); await sair(0); }
console.error(`NÃO ESTÁ PRONTO: ${laminas.length - ok} de ${laminas.length} lâminas ficaram de fora. Corrija o que está listado acima e rode de novo.`);
await sair(1);
