import { spawn } from 'node:child_process';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const chrome = process.argv[2];
if (!chrome) throw new Error('Informe o caminho de chrome.exe como primeiro argumento.');

const saida = path.resolve('docs/capturas');
const perfis = path.join(saida, '.perfis-temporarios', randomUUID());
if (!perfis.startsWith(`${saida}${path.sep}`)) throw new Error('Pasta de perfil fora de docs/capturas.');
await mkdir(perfis, { recursive: true });

const capturas = [
  { nome: 'home-claro-desktop.jpg', rota: '/', tema: 'claro', largura: 1280, altura: 900 },
  { nome: 'home-escuro-desktop.jpg', rota: '/', tema: 'escuro', largura: 1280, altura: 900 },
  { nome: 'home-escuro-mobile.jpg', rota: '/', tema: 'escuro', largura: 390, altura: 844 },
  { nome: 'paquimetro-claro-desktop.jpg', rota: '/ferramenta/paquimetro-micrometro', tema: 'claro', largura: 1280, altura: 900, calcular: true },
  { nome: 'oee-escuro-desktop.jpg', rota: '/ferramenta/oee', tema: 'escuro', largura: 1280, altura: 900, calcular: true },
  { nome: 'sobre-claro-desktop.jpg', rota: '/sobre', tema: 'claro', largura: 1280, altura: 900 },
];

async function aguardarPorta(arquivo) {
  for (let tentativa = 0; tentativa < 120; tentativa++) {
    try { return Number((await readFile(arquivo, 'utf8')).split(/\r?\n/)[0]); }
    catch { await new Promise((resolver) => setTimeout(resolver, 100)); }
  }
  throw new Error('O Chrome não iniciou a porta local de depuração.');
}

async function abrirProtocolo(url) {
  const conexao = new WebSocket(url);
  const pendentes = new Map(); const eventos = new Map(); let proximoId = 0;
  conexao.addEventListener('message', (evento) => {
    const resposta = JSON.parse(evento.data);
    if (resposta.id) { const resolver = pendentes.get(resposta.id); if (resolver) { pendentes.delete(resposta.id); resposta.error ? resolver.reject(new Error(resposta.error.message)) : resolver.resolve(resposta.result); } }
    else { for (const resolver of eventos.get(resposta.method) ?? []) resolver(); eventos.delete(resposta.method); }
  });
  await new Promise((resolve, reject) => { conexao.addEventListener('open', resolve, { once: true }); conexao.addEventListener('error', reject, { once: true }); });
  return {
    comando(metodo, parametros = {}) { const id = ++proximoId; return new Promise((resolve, reject) => { pendentes.set(id, { resolve, reject }); conexao.send(JSON.stringify({ id, method: metodo, params: parametros })); }); },
    evento(nome, prazo = 12000) { return new Promise((resolve, reject) => { const lista = eventos.get(nome) ?? []; lista.push(resolve); eventos.set(nome, lista); setTimeout(() => reject(new Error(`Tempo excedido aguardando ${nome}.`)), prazo); }); },
    fechar() { conexao.close(); },
  };
}

async function aguardarConteudo(cdp) {
  for (let tentativa = 0; tentativa < 100; tentativa++) {
    const resposta = await cdp.comando('Runtime.evaluate', { expression: 'Boolean(document.querySelector("main h1"))', returnByValue: true });
    if (resposta.result?.value) return;
    await new Promise((resolver) => setTimeout(resolver, 100));
  }
  throw new Error('O conteúdo da rota não carregou.');
}

async function removerPerfisTemporarios() {
  for (let tentativa = 0; tentativa < 12; tentativa++) {
    try { await rm(perfis, { recursive: true, force: true }); return; }
    catch (erro) { if (tentativa === 11) throw erro; await new Promise((resolver) => setTimeout(resolver, 250)); }
  }
}

const filtro = process.argv[3];
try { for (const captura of capturas.filter((item) => !filtro || item.nome === filtro)) {
  const perfil = path.join(perfis, captura.nome.replace(/\W/g, '-'));
  const processo = spawn(chrome, ['--headless=new', '--no-sandbox', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${perfil}`, `--window-size=${captura.largura},${captura.altura}`, 'about:blank'], { stdio: 'ignore', windowsHide: true });
  try {
    const porta = await aguardarPorta(path.join(perfil, 'DevToolsActivePort'));
    const abas = await (await fetch(`http://127.0.0.1:${porta}/json/list`)).json();
    const pagina = abas.find((aba) => aba.type === 'page');
    if (!pagina) throw new Error('Aba do Chrome não encontrada.');
    const cdp = await abrirProtocolo(pagina.webSocketDebuggerUrl);
    await cdp.comando('Page.enable');
    await cdp.comando('Runtime.enable');
    await cdp.comando('Emulation.setDeviceMetricsOverride', { width: captura.largura, height: captura.altura, deviceScaleFactor: 1, mobile: captura.largura < 600, screenWidth: captura.largura, screenHeight: captura.altura });
    await cdp.comando('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: captura.tema }] });
    await cdp.comando('Page.addScriptToEvaluateOnNewDocument', { source: `localStorage.setItem('mecanico:tema',${JSON.stringify(captura.tema)});` });
    const carregada = cdp.evento('Page.loadEventFired');
    await cdp.comando('Page.navigate', { url: `http://127.0.0.1:4173${captura.rota}` });
    await carregada;
    await aguardarConteudo(cdp);
    await cdp.comando('Runtime.evaluate', { expression: 'new Promise(resolve=>setTimeout(resolve,600))', awaitPromise: true });
    if (captura.calcular) {
      const clique = await cdp.comando('Runtime.evaluate', { expression: `(()=>{const botoes=[...document.querySelectorAll('button')];botoes.find(b=>b.textContent.trim()==='Usar exemplo')?.click();const calcular=botoes.find(b=>b.textContent.trim().startsWith('Calcular'));if(!calcular)throw new Error('Botão Calcular não encontrado.');calcular.click();return true})()`, returnByValue: true });
      if (clique.exceptionDetails) throw new Error(clique.exceptionDetails.text);
      await cdp.comando('Runtime.evaluate', { expression: 'new Promise(resolve=>setTimeout(resolve,800))', awaitPromise: true });
    }
    const imagem = await cdp.comando('Page.captureScreenshot', { format: 'jpeg', quality: 90, fromSurface: true, captureBeyondViewport: false });
    await writeFile(path.join(saida, captura.nome), Buffer.from(imagem.data, 'base64'));
    cdp.fechar();
    console.log(`${captura.nome} · ${captura.largura}×${captura.altura} · ${captura.tema}`);
  } finally {
    processo.kill();
  }
} } finally { await removerPerfisTemporarios(); }
