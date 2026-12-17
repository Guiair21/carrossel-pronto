// Acha o Chrome ou o Edge que já está no computador, abre sem janela e conversa com ele (protocolo DevTools).
// Um navegador só para o carrossel inteiro: espera cada lâmina avisar que está pronta antes de fotografar.
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import http from 'node:http';

const candidatos = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${process.env.LOCALAPPDATA}/Google/Chrome/Application/chrome.exe`,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/microsoft-edge',
  '/snap/bin/chromium',
].filter(Boolean);

const dorme = ms => new Promise(r => setTimeout(r, ms));

// Cliente WebSocket mínimo, só para falar com o navegador local. Evita depender da versão do Node ou de pacote.
function conectar(porta, caminho) {
  return new Promise((pronto, falhou) => {
    const req = http.request({ host: '127.0.0.1', port: porta, path: caminho, headers: {
      Connection: 'Upgrade', Upgrade: 'websocket', 'Sec-WebSocket-Version': '13', 'Sec-WebSocket-Key': randomBytes(16).toString('base64') } });
    req.on('error', falhou);
    req.on('response', r => falhou(new Error('o navegador recusou a conexão: ' + r.statusCode)));
    req.on('upgrade', (res, s, resto) => {
      const esperando = new Map();
      let proximo = 0, partes = [], tamanho = 0, texto = [];
      const pedidosFalham = () => { for (const p of esperando.values()) p.falhou(new Error('o navegador fechou')); esperando.clear(); };
      const escrever = (tipo, dados) => {
        const n = dados.length, cab = Buffer.alloc(n < 126 ? 2 : n < 65536 ? 4 : 10), chave = randomBytes(4), corpo = Buffer.from(dados);
        cab[0] = 0x80 | tipo;
        if (n < 126) cab[1] = 0x80 | n; else if (n < 65536) { cab[1] = 0xfe; cab.writeUInt16BE(n, 2); } else { cab[1] = 0xff; cab.writeBigUInt64BE(BigInt(n), 2); }
        for (let k = 0; k < n; k++) corpo[k] ^= chave[k & 3];
        s.write(Buffer.concat([cab, chave, corpo]));
      };
      const receber = pedaco => {
        partes.push(pedaco); tamanho += pedaco.length;
        for (;;) {
          if (tamanho < 2) return;
          if (partes[0].length < Math.min(10, tamanho)) partes = [Buffer.concat(partes)];
          const b = partes[0]; let n = b[1] & 127, ini = 2;
          if (n === 126) { if (tamanho < 4) return; n = b.readUInt16BE(2); ini = 4; } else if (n === 127) { if (tamanho < 10) return; n = Number(b.readBigUInt64BE(2)); ini = 10; }
          if (tamanho < ini + n) return;
          const tudo = partes.length > 1 ? Buffer.concat(partes) : b, dados = tudo.subarray(ini, ini + n), tipo = tudo[0] & 15, fim = tudo[0] & 128;
          partes = [tudo.subarray(ini + n)]; tamanho -= ini + n;
          if (tipo === 8) { s.end(); return; }
          if (tipo === 9) { escrever(10, dados); continue; }
          if (tipo > 2) continue;
          texto.push(dados);
          if (!fim) continue;
          const msg = JSON.parse(Buffer.concat(texto).toString('utf8')); texto = [];
          const p = esperando.get(msg.id);
          if (p) { esperando.delete(msg.id); msg.error ? p.falhou(new Error(msg.error.message)) : p.pronto(msg.result); }
        }
      };
      s.setNoDelay(true); s.on('data', receber); s.on('close', pedidosFalham); s.on('error', pedidosFalham);
      if (resto.length) receber(resto);
      pronto({
        pedir: (method, params = {}) => new Promise((ok, nok) => {
          const id = ++proximo, relogio = setTimeout(() => { esperando.delete(id); nok(new Error(method + ' demorou demais')); }, 60000);
          esperando.set(id, { pronto: v => { clearTimeout(relogio); ok(v); }, falhou: e => { clearTimeout(relogio); nok(e); } });
          escrever(1, Buffer.from(JSON.stringify({ id, method, params })));
        }),
        fechar: () => s.destroy(),
      });
    });
    req.end();
  });
}

const lerJson = (porta, caminho) => new Promise((ok, nok) => http.get({ host: '127.0.0.1', port: porta, path: caminho }, r => {
  let t = ''; r.setEncoding('utf8'); r.on('data', d => { t += d; }); r.on('end', () => { try { ok(JSON.parse(t)); } catch (e) { nok(e); } });
}).on('error', nok));

async function tentarAbrir(programa) {
  // Perfil temporário: não mexe no Chrome que a pessoa está usando.
  const perfil = mkdtempSync(join(tmpdir(), 'carrossel-'));
  const filho = spawn(programa, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    '--disable-extensions', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, 'about:blank'], { stdio: 'ignore', windowsHide: true });
  let erro; filho.on('error', e => { erro = e; });
  let cdp;
  const apagar = async () => { for (let k = 0; k < 20; k++) { try { rmSync(perfil, { recursive: true, force: true }); return; } catch { await dorme(200); } } };
  const fechar = async () => {
    try { await Promise.race([cdp?.pedir('Browser.close'), dorme(3000)]); } catch {}
    cdp?.fechar(); await dorme(300); try { filho.kill(); } catch {}
    await apagar();
  };
  try {
    // O navegador escreve a porta neste arquivo quando está pronto para conversar.
    const aviso = join(perfil, 'DevToolsActivePort');
    let porta;
    for (const fim = Date.now() + 45000; !porta; await dorme(60)) {
      if (erro) throw erro;
      if (Date.now() > fim) throw new Error('o navegador não abriu a tempo');
      try { porta = Number(readFileSync(aviso, 'utf8').split('\n')[0]); } catch {}
    }
    let aba;
    for (let k = 0; k < 50 && !aba; k++) { aba = (await lerJson(porta, '/json/list')).find(a => a.type === 'page'); if (!aba) await dorme(100); }
    cdp = await conectar(porta, new URL(aba.webSocketDebuggerUrl).pathname);
    await cdp.pedir('Page.enable');
    await cdp.pedir('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1350, deviceScaleFactor: 1, mobile: false });
  } catch (e) { await fechar(); throw e; }

  const avaliar = async expressao => {
    const r = await cdp.pedir('Runtime.evaluate', { expression: expressao, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  return {
    avaliar, fechar,
    // Abre a página e espera "expressao" dar algum valor, que é devolvido. Se não der em 40 segundos, devolve null.
    async abrir(url, expressao) {
      await cdp.pedir('Page.navigate', { url: 'about:blank' });
      await cdp.pedir('Page.navigate', { url });
      for (const fim = Date.now() + 40000; Date.now() < fim; await dorme(40)) {
        try { const v = await avaliar(`location.href !== 'about:blank' && document.readyState === 'complete' ? (${expressao}) : null`); if (v) return v; } catch (e) { if (/fechou/.test(e.message)) throw e; }
      }
      return null;
    },
    async foto() {
      await avaliar('new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(1))))');
      return Buffer.from((await cdp.pedir('Page.captureScreenshot', { format: 'png' })).data, 'base64');
    },
  };
}

export async function abrirNavegador() {
  const programas = candidatos.filter(p => existsSync(p));
  if (!programas.length) {
    console.error('Não achei o Chrome nem o Edge. Instale um dos dois, ou crie a variável de ambiente CHROME_PATH com o caminho do programa.');
    process.exit(1);
  }
  // Se o primeiro não abrir, tenta de novo e depois tenta o outro navegador.
  let ultimo;
  for (const p of [programas[0], ...programas]) try { return await tentarAbrir(p); } catch (e) { ultimo = e; }
  console.error('O navegador não abriu: ' + ultimo.message);
  process.exit(1);
}
