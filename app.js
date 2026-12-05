/* FIAT É SATÂNICA — página do e-book. Sem bibliotecas. */
(() => {
/* ===== AJUSTE AQUI ===== */
const PRECO = 'R$ 27,90';           // preço que aparece na página
const CHECKOUT = 'https://pay.kiwify.com.br/pNBm7UY';          // link do checkout (ex.: https://pay.kiwify.com.br/xxxx)
/* ======================= */

const DPR = Math.min(window.devicePixelRatio || 1, 2);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- símbolos ---------- */
const btcG = cor => `<g transform="rotate(14 50 50)" fill="${cor}">
  <text x="50" y="74" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-weight="800" font-size="74">B</text>
  <rect x="34" y="9" width="7" height="15" rx="1"/><rect x="48" y="9" width="7" height="15" rx="1"/>
  <rect x="34" y="72" width="7" height="15" rx="1"/><rect x="48" y="72" width="7" height="15" rx="1"/></g>`;
const svgBTC = cor => `<svg viewBox="0 0 100 100">${btcG(cor)}</svg>`;
const svgLogo = `<svg viewBox="-50 -50 100 100"><path d="M0,0 L40.4,-23.3 A46.6,46.6 0 1 0 40.4,23.3 Z" fill="#F7931A"/>
  <g transform="translate(-32 -22) scale(.44)">${btcG('#fff')}</g></svg>`;
document.querySelectorAll('.logo').forEach(e => e.innerHTML = svgLogo);
document.querySelectorAll('.btn .ic .b').forEach(e => e.innerHTML = svgBTC('#ffb43a'));
document.querySelectorAll('[data-valor]').forEach(e => e.textContent = PRECO.replace('R$ ', ''));
document.querySelectorAll('[data-preco]').forEach(e => e.textContent = PRECO);
document.querySelectorAll('[data-checkout]').forEach(e => e.href = CHECKOUT);

/* ---------- menu ---------- */
const nav = document.querySelector('.nav');
addEventListener('scroll', () => nav.classList.toggle('rolou', scrollY > 10), { passive: true });

window.FIAT = { btcG };

/* ---------- moedas fiat no chão da compra ---------- */
document.getElementById('moedas').innerHTML = ['$','€','£','¥','₹','₽','₩','₺','R$','₦','₱','₴','₪','₫','₡','₲','₵','₸','₼','฿']
  .map(s => `<span>${s}</span>`).join('');

/* ---------- revelar ao rolar ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.rev').forEach(e => io.observe(e));

/* ---------- gráfico do preço: clique num ponto = zoom na época; mouse em cima = o que aconteceu ---------- */
(function grafico() {
  const P = [[2010.55, .07], [2010.9, .25], [2011.2, .9], [2011.45, 26], [2011.6, 11], [2011.9, 3], [2012.0, 5.5], [2012.5, 7], [2012.9, 13],
    [2013.2, 90], [2013.28, 220], [2013.35, 110], [2013.6, 100], [2013.8, 200], [2013.92, 1150], [2014.1, 620], [2014.5, 600], [2014.9, 320],
    [2015.05, 200], [2015.5, 260], [2015.9, 430], [2016.4, 450], [2016.5, 660], [2016.9, 960], [2017.2, 1100], [2017.5, 2500], [2017.75, 4300],
    [2017.96, 19500], [2018.1, 8000], [2018.3, 9200], [2018.5, 6300], [2018.8, 6500], [2018.95, 3500], [2019.3, 5000], [2019.5, 11500],
    [2019.9, 7200], [2020.15, 9500], [2020.2, 5000], [2020.37, 8800], [2020.5, 9200], [2020.8, 13500], [2020.99, 29000], [2021.28, 60000], [2021.45, 35000],
    [2021.55, 31000], [2021.86, 69000], [2022.0, 47000], [2022.3, 40000], [2022.45, 20000], [2022.7, 19500], [2022.87, 16500], [2023.0, 16600],
    [2023.2, 28000], [2023.5, 30000], [2023.7, 26500], [2023.9, 42000], [2024.03, 46000], [2024.2, 70000], [2024.3, 64000], [2024.5, 60000], [2024.6, 57000], [2024.85, 72000],
    [2024.95, 100000], [2025.1, 97000], [2025.3, 80000], [2025.5, 107000], [2025.6, 118000], [2025.77, 126000], [2025.9, 92000],
    [2026.15, 86000], [2026.5, 74000], [2026.85, 61000], [2026.92, 42000]];
  const EV = [
    [2010.55, 'jul/2010', 'Primeiras cotações. Em maio, alguém pagou 10 mil BTC em duas pizzas.'],
    [2011.45, 'jun/2011', 'Primeira bolha: de centavos a mais de US$ 30. Logo depois, o hack da Mt. Gox.'],
    [2012.9, 'nov/2012', '1º halving: a recompensa dos mineradores cai de 50 para 25 BTC.'],
    [2013.92, 'dez/2013', 'O bitcoin passa de US$ 1.000 pela primeira vez.'],
    [2014.1, 'fev/2014', 'A Mt. Gox, maior corretora da época, quebra.'],
    [2016.5, 'jul/2016', '2º halving: a recompensa cai para 12,5 BTC.'],
    [2017.96, 'dez/2017', 'Febre das ICOs e pico do ciclo, perto de US$ 20 mil.'],
    [2018.95, 'dez/2018', 'Inverno cripto: queda de mais de 80% desde o topo.'],
    [2020.2, 'mar/2020', 'Crash da pandemia: o preço cai pela metade em dois dias.'],
    [2020.37, 'mai/2020', '3º halving: a recompensa cai para 6,25 BTC.'],
    [2021.28, 'abr/2021', 'A Coinbase abre capital na bolsa americana.'],
    [2021.45, 'jun/2021', 'El Salvador aprova o bitcoin como moeda oficial.'],
    [2021.86, 'nov/2021', 'Recorde do ciclo, perto de US$ 69 mil.'],
    [2022.87, 'nov/2022', 'A corretora FTX quebra. Fundo do ciclo.'],
    [2024.03, 'jan/2024', 'Os ETFs de bitcoin à vista são aprovados nos EUA.'],
    [2024.3, 'abr/2024', '4º halving: a recompensa cai para 3,125 BTC.'],
    [2024.95, 'dez/2024', 'O bitcoin passa de US$ 100 mil pela primeira vez.'],
    [2025.77, 'out/2025', 'Recorde histórico, perto de US$ 126 mil.'],
    [2026.92, '05/dez/2026', 'Hoje: o preço despenca para a casa dos US$ 42 mil, −67% desde o recorde.']];
  const X0 = 2010.5, X1 = 2027.05, L0 = -1.5, L1 = 5.45, x0 = 74, x1 = 1086, y0 = 22, y1 = 384;
  const X = a => x0 + (a - X0) / (X1 - X0) * (x1 - x0);
  const Yl = l => y1 - (l - L0) / (L1 - L0) * (y1 - y0), Y = p => Yl(Math.log10(p));
  const preco = a => { for (let i = 0; i < P.length - 1; i++) if (a <= P[i + 1][0]) { const [a0, p0] = P[i], [a1, p1] = P[i + 1], c = (1 - Math.cos((a - a0) / (a1 - a0) * Math.PI)) / 2; return Math.pow(10, Math.log10(p0) + (Math.log10(p1) - Math.log10(p0)) * c); } return P[P.length - 1][1]; };
  const fmt = p => p >= 1000 ? 'US$ ' + (p / 1000).toLocaleString('pt-BR', { maximumFractionDigits: p >= 10000 ? 0 : 1 }) + ' mil' : 'US$ ' + p.toLocaleString('pt-BR', { maximumFractionDigits: p < 1 ? 2 : 0 });
  let sem = 11; const r = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  let d = '', ruido = 0;
  for (let i = 0; i < P.length - 1; i++) {
    const [a0, p0] = P[i], [a1, p1] = P[i + 1], n = Math.max(3, Math.round((a1 - a0) * 70));
    for (let j = 0; j < n; j++) {
      const k = j / n, c = (1 - Math.cos(k * Math.PI)) / 2;
      ruido = ruido * .7 + (r() - .5) * .07;
      const l = Math.log10(p0) + (Math.log10(p1) - Math.log10(p0)) * c + ruido * Math.sin(k * Math.PI);
      d += (d ? 'L' : 'M') + X(a0 + (a1 - a0) * k).toFixed(1) + ',' + Yl(l).toFixed(1);
    }
  }
  const [ua, up] = P[P.length - 1]; d += `L${X(ua).toFixed(1)},${Y(up).toFixed(1)}`;
  let h = `<defs><linearGradient id="gArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7931A" stop-opacity=".28"/><stop offset="1" stop-color="#F7931A" stop-opacity="0"/></linearGradient></defs><g class="grade">`;
  const precos = [[.1, 'US$ 0,10'], [1, 'US$ 1'], [10, 'US$ 10'], [100, 'US$ 100'], [1000, 'US$ 1 mil'], [10000, 'US$ 10 mil'], [100000, 'US$ 100 mil']];
  precos.forEach(([p]) => h += `<line x1="${x0}" x2="${x1}" y1="${Y(p).toFixed(1)}" y2="${Y(p).toFixed(1)}"/>`);
  h += '</g><g class="eixos">';
  precos.forEach(([p, t]) => h += `<text class="eixo" x="${x0 - 10}" y="${(Y(p) + 4).toFixed(1)}" text-anchor="end">${t}</text>`);
  for (let a = 2011; a <= 2026; a++) h += `<text class="eixo" x="${X(a).toFixed(1)}" y="${y1 + 26}" text-anchor="middle">${a === 2026 ? '2026' : "'" + String(a).slice(2)}</text>`;
  h += `</g><path class="area" d="${d}L${X(ua).toFixed(1)},${y1}L${X(P[0][0]).toFixed(1)},${y1}Z"/><path class="linha" d="${d}" vector-effect="non-scaling-stroke"/><g class="pontos">`;
  EV.forEach(([a, , ], i) => { const p = preco(a); h += `<g class="marco${i === EV.length - 1 ? ' hoje' : ''}" data-i="${i}"><circle class="alvo" cx="${X(a).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="16"/><circle class="pt" cx="${X(a).toFixed(1)}" cy="${Y(p).toFixed(1)}" r="5"/></g>`; });
  h += '</g><g class="rotulos">';
  [[2013.92, 'US$ 1,1 mil'], [2017.96, 'US$ 19,5 mil'], [2021.86, 'US$ 69 mil'], [2025.77, 'US$ 126 mil'], [2026.92, 'hoje · US$ 42 mil']].forEach(([a, t], i) =>
    h += `<text x="${(X(a) + (i === 4 ? -10 : 0)).toFixed(1)}" y="${(Y(preco(a)) - 16).toFixed(1)}" text-anchor="${i === 4 ? 'end' : 'middle'}">${t}</text>`);
  h += '</g>';
  const svg = document.getElementById('curva'); svg.innerHTML = h;
  const linha = svg.querySelector('.linha'); linha.style.setProperty('--len', linha.getTotalLength());
  const sec = document.getElementById('grafico');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { sec.classList.add('visto'); setTimeout(() => linha.style.strokeDasharray = 'none', 3400); o.disconnect(); } }, { threshold: .4 }).observe(svg);

  // zoom animando o viewBox
  const VB0 = [0, 0, 1100, 420]; let vb = VB0.slice(), anim = null;
  const pts = [...svg.querySelectorAll('.pt')], alvos = [...svg.querySelectorAll('.alvo')];
  function aplica(v) {
    vb = v; svg.setAttribute('viewBox', v.map(n => n.toFixed(2)).join(' '));
    const z = 1100 / v[2]; pts.forEach(c => c.setAttribute('r', (5 / z).toFixed(2))); alvos.forEach(c => c.setAttribute('r', (16 / z).toFixed(2)));
    svg.style.setProperty('--z', z);
  }
  function vai(alvo) {
    const de = vb.slice(), t0 = performance.now(); cancelAnimationFrame(anim);
    (function q(t) { const k = Math.min(1, (t - t0) / 900), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      aplica(de.map((v, i) => v + (alvo[i] - v) * e)); if (k < 1) anim = requestAnimationFrame(q); })(t0);
  }
  const $ = id => document.getElementById(id), orig = [$('g-sub').textContent, $('g-valor').textContent, $('g-info').textContent];
  function foca(i) {
    const [a, quando, txt] = EV[i], p = preco(a), w = 300, hh = w * 420 / 1100, cx = X(a), cy = Y(p);
    vai([cx - w / 2, cy - hh / 2, w, hh]);
    $('g-sub').textContent = quando; $('g-valor').textContent = '≈ ' + fmt(p); $('g-info').textContent = txt;
    sec.classList.add('zoom'); $('g-volta').hidden = false; $('g-dica').hidden = true;
    svg.querySelectorAll('.marco').forEach(m => m.classList.toggle('ativo', +m.dataset.i === i));
  }
  function volta() {
    vai(VB0); [$('g-sub').textContent, $('g-valor').textContent, $('g-info').textContent] = orig;
    sec.classList.remove('zoom'); $('g-volta').hidden = true; $('g-dica').hidden = false;
    svg.querySelectorAll('.marco').forEach(m => m.classList.remove('ativo'));
  }
  const tip = $('g-tip'), area = svg.parentElement;
  svg.querySelectorAll('.marco').forEach(m => {
    const i = +m.dataset.i;
    m.addEventListener('click', e => { e.stopPropagation(); foca(i); });
    m.addEventListener('mouseenter', () => {
      const b = m.querySelector('.pt').getBoundingClientRect(), ab = area.getBoundingClientRect();
      tip.innerHTML = `<b>${EV[i][1]} · ≈ ${fmt(preco(EV[i][0]))}</b>${EV[i][2]}`;
      tip.style.left = (b.left - ab.left + b.width / 2) + 'px'; tip.style.top = (b.top - ab.top) + 'px'; tip.classList.add('on');
    });
    m.addEventListener('mouseleave', () => tip.classList.remove('on'));
  });
  $('g-volta').addEventListener('click', volta);
  svg.addEventListener('click', () => { if (sec.classList.contains('zoom')) volta(); });
})();

/* ---------- chuva de código atrás da compra ---------- */
(function matrix() {
  const cv = document.getElementById('matrix'), x = cv.getContext('2d'), sec = cv.parentElement, card = sec.querySelector('.cartao');
  const CH = '01₿$€£¥アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF';
  let W, H, cols, gotas, vis = false, FS = 15;
  function tam() { W = sec.offsetWidth; H = sec.offsetHeight; cv.width = W * DPR; cv.height = H * DPR; cols = Math.ceil(W / FS); gotas = Array.from({ length: cols }, () => Math.random() * -H / FS); }
  tam(); addEventListener('resize', tam);
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && Math.abs(sec.offsetHeight - H) > 4) tam(); }).observe(sec);
  let ult = 0;
  (function q(t) {
    requestAnimationFrame(q);
    if (!vis || t - ult < 55) return; ult = t;
    const cb = card.getBoundingClientRect(), sb = sec.getBoundingClientRect();
    const cx = cb.left - sb.left + cb.width / 2, cy = cb.top - sb.top + cb.height / 2, rx = cb.width * .95, ry = cb.height * .85;
    x.setTransform(DPR, 0, 0, DPR, 0, 0);
    x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.1)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    x.font = `500 ${FS - 2}px "JetBrains Mono", monospace`;
    for (let i = 0; i < cols; i++) {
      const px = i * FS, py = gotas[i] * FS;
      const dn = Math.hypot((px - cx) / rx, (py - cy) / ry);          // < 1 = perto do cartão
      const a = Math.max(0, Math.min(1, (dn - .7) / .9)) * .3;
      if (a > .004) { x.fillStyle = `rgba(255,255,255,${a.toFixed(3)})`; x.fillText(CH[Math.floor(Math.random() * CH.length)], px, py); }
      gotas[i] += 1; if (py > H && Math.random() > .975) gotas[i] = Math.random() * -20;
    }
  })(0);
})();

/* ---------- moeda em ASCII ---------- */
(function ascii() {
  const cv = document.getElementById('ascii'), x = cv.getContext('2d');
  const RAMPA = ' .:;r7XS2BM';
  const mask = document.createElement('canvas'); mask.width = mask.height = 200;
  const mx = mask.getContext('2d'); let md = null;
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    const img = new Image();
    img.onload = () => { mx.drawImage(img, 18, 18, 164, 164); md = mx.getImageData(0, 0, 200, 200).data; };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${btcG('#fff')}</svg>`);
  });
  let W, H, cols, cw, ch, rows, rato = { x: -1e4, y: -1e4 }, visivel = false;
  function tam() { W = cv.offsetWidth; H = cv.offsetHeight; cv.width = W * DPR; cv.height = H * DPR; cols = Math.round(W / 8.2); cw = W / cols; ch = cw * 1.55; rows = Math.floor(H / ch); }
  tam(); addEventListener('resize', tam);
  cv.addEventListener('mousemove', e => { const b = cv.getBoundingClientRect(); rato = { x: e.clientX - b.left, y: e.clientY - b.top }; });
  cv.addEventListener('mouseleave', () => rato = { x: -1e4, y: -1e4 });
  new IntersectionObserver(([e]) => visivel = e.isIntersecting).observe(cv);
  const chuva = Array.from({ length: 400 }, () => Math.random());
  function quadro(t) {
    requestAnimationFrame(quadro);
    if (!visivel || !W) return;
    const s = t / 1000, esc = Math.cos(s * .5), ae = Math.abs(esc), R = .74, M = Math.min(W, H) / 2;
    x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, W, H);
    x.font = `700 ${(ch * .78).toFixed(1)}px "JetBrains Mono", monospace`; x.textBaseline = 'top';
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const px = (i + .5) * cw, py = (j + .5) * ch, u = (px - W / 2) / M, v = (py - H / 2 - 8) / M;
      let b = 0;
      if (ae > .04) {
        const xu = u / ae, r2 = xu * xu + v * v;
        if (r2 < R * R) {
          const rr = Math.sqrt(r2) / R;
          b = .16 + .1 * (1 - rr) + .1 * (-xu * .5 - v * .5);
          if (rr > .87) b = .95; else if (rr > .81) b = .12;
          if (md && rr < .81) {
            const gx = Math.floor((xu / R * .5 + .5) * 200), gy = Math.floor((v / R * .5 + .5) * 200);
            if (gx >= 0 && gx < 200 && gy >= 0 && gy < 200 && md[(gy * 200 + gx) * 4 + 3] > 100) b = 1;
          }
          b *= .55 + .45 * ae;
        }
      }
      if (b === 0 && Math.abs(u) < Math.max(.03, (1 - ae) * .05) && Math.abs(v) < R) b = .7 * (1 - ae);
      if (b === 0) {
        const k = (chuva[i % 400] + s * .06 + j / rows) % 1;
        if (k > .97) { x.fillStyle = 'rgba(150,140,125,.18)'; x.fillText(':', i * cw, j * ch); }
        continue;
      }
      let c = RAMPA[clamp(Math.round(b * (RAMPA.length - 1) + (Math.random() - .5) * 1.4), 1, RAMPA.length - 1)];
      if (Math.hypot(px - rato.x, py - rato.y) < 46) c = RAMPA[1 + Math.floor(Math.random() * (RAMPA.length - 1))];
      const g = Math.round(110 + 110 * b);
      x.fillStyle = b > .9 ? `rgb(255,${g},${Math.round(40 + 60 * b)})` : `rgba(247,${g - 20},26,${(.3 + .6 * b).toFixed(2)})`;
      x.fillText(c, i * cw, j * ch);
    }
  }
  requestAnimationFrame(quadro);
})();
})();
