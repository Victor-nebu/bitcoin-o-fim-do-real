/* O e-book em 3D: gira bem devagar de frente e corre rápido pelas costas, flutuando sobre o chão. */
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const palco = document.getElementById("palco");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.outputColorSpace = THREE.SRGBColorSpace;
palco.appendChild(renderer.domElement);

const cena = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
cam.position.set(0, 0.2, 9.6);
const pm = new THREE.PMREMGenerator(renderer);
cena.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;

const topo = new THREE.DirectionalLight(0xfff3e2, 2.6); topo.position.set(2, 3, 6); cena.add(topo, topo.target);
const recorte = new THREE.DirectionalLight(0xffe2b8, 2.2); recorte.position.set(-4, 3, -3); const recorte2 = new THREE.DirectionalLight(0xffffff, 1.4); recorte2.position.set(4, 1, -3); cena.add(recorte2); cena.add(recorte);
const chaoLuz = new THREE.PointLight(0xF7931A, 6, 6); chaoLuz.position.set(0, -2.4, 1.2); cena.add(chaoLuz);
cena.add(new THREE.AmbientLight(0xffffff, 0.5));

const raiz = new THREE.Group(); cena.add(raiz);
const giro = new THREE.Group(); raiz.add(giro);

/* ---------- texturas ---------- */
const W = 1.9, H = 3.38, D = 0.34;
function tela(w, h, desenha) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const pinta = () => { x.clearRect(0, 0, w, h); desenha(x, w, h); t.needsUpdate = true; };
  pinta(); document.fonts.ready.then(pinta); return t;
}
function quebra(x, txt, cx, y, larg, alt) {
  const pal = txt.split(" "); let lin = "";
  for (const p of pal) { const t = lin ? lin + " " + p : p; if (x.measureText(t).width > larg) { x.fillText(lin, cx, y); y += alt; lin = p; } else lin = t; }
  x.fillText(lin, cx, y); return y + alt;
}
function desenhaBTC(x, cx, cy, s, cor) {
  x.save(); x.translate(cx, cy); x.rotate(14 * Math.PI / 180); x.scale(s / 100, s / 100); x.translate(-50, -50); x.fillStyle = cor;
  x.font = "800 74px 'Inter Tight', Arial, sans-serif"; x.textAlign = "center"; x.fillText("B", 50, 74);
  [[34, 9], [48, 9], [34, 72], [48, 72]].forEach(([a, b]) => x.fillRect(a, b, 7, 15)); x.restore();
}
function pacman(x, cx, cy, r) {
  x.fillStyle = "#F7931A"; x.beginPath(); x.moveTo(cx, cy); x.arc(cx, cy, r, Math.PI / 6, -Math.PI / 6); x.closePath(); x.fill();
  desenhaBTC(x, cx - r * .3, cy, r * .95, "#fff");
}
const capa = new THREE.TextureLoader().load("img/capa.png?v=2"); capa.colorSpace = THREE.SRGBColorSpace; capa.anisotropy = 8;
const verso = tela(1080, 1920, (x, w, h) => {
  const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "#151313"); g.addColorStop(1, "#070707");
  x.fillStyle = g; x.fillRect(0, 0, w, h);
  x.strokeStyle = "rgba(255,255,255,.14)"; x.lineWidth = 3; x.strokeRect(70, 70, w - 140, h - 140);
  x.textAlign = "center"; x.fillStyle = "rgba(244,244,242,.55)"; x.font = "600 30px 'Inter Tight', sans-serif";
  x.fillText("F I A T   É   S A T Â N I C A", w / 2, 190);
  x.fillStyle = "#f4f4f2"; x.font = "italic 82px 'Instrument Serif', Georgia, serif";
  x.fillText("O dinheiro que você usa", w / 2, 330); x.fillText("perde valor todo dia.", w / 2, 425);
  x.fillStyle = "rgba(244,244,242,.72)"; x.font = "400 34px 'Inter Tight', sans-serif";
  let y = quebra(x, "Bitcoin: o fim do real é o resumo do Bitcoin Red Pill, de Renato Amoedo e Alan Schramm: o porquê, o como e o cuidado, explicados de um jeito simples.", w / 2, 540, 820, 50);
  x.textAlign = "left"; y += 44;
  for (const b of ["Por que o real perde valor", "O que o Bitcoin resolve", "Como comprar e guardar com segurança", "Como deixar de herança"]) {
    x.fillStyle = "#F7931A"; x.beginPath(); x.arc(178, y - 11, 7, 0, 7); x.fill();
    x.fillStyle = "#f4f4f2"; x.font = "500 34px 'Inter Tight', sans-serif"; x.fillText(b, 210, y); y += 66;
  }
  pacman(x, w / 2 + 20, 1430, 120);
  x.fillStyle = "rgba(255,255,255,.18)"; x.fillRect(140, 1600, w - 280, 2);
  x.textAlign = "left"; x.fillStyle = "#f4f4f2"; x.font = "700 40px 'Inter Tight', sans-serif"; x.fillText("FIAT É SATÂNICA", 140, 1690);
  x.fillStyle = "rgba(244,244,242,.65)"; x.font = "400 32px 'Inter Tight', sans-serif"; x.fillText("por Victor", 140, 1742);
  x.textAlign = "right"; x.fillStyle = "rgba(244,244,242,.45)"; x.font = "500 26px 'JetBrains Mono', monospace"; x.fillText("EDIÇÃO DEZ · 2026", w - 140, 1742);
});
const lombada = tela(120, 1920, (x, w, h) => {
  x.fillStyle = "#0b0b0b"; x.fillRect(0, 0, w, h);
  x.fillStyle = "rgba(247,147,26,.8)"; x.fillRect(0, 0, 3, h); x.fillRect(w - 3, 0, 3, h);
  x.save(); x.translate(w / 2, h / 2); x.rotate(Math.PI / 2); x.textAlign = "center"; x.textBaseline = "middle";
  x.fillStyle = "#f4f4f2"; x.font = "800 46px 'Inter Tight', sans-serif"; x.fillText("BITCOIN:", -330, 0);
  x.fillStyle = "#F7931A"; x.fillText("O FIM DO REAL", 130, 0);
  x.restore(); pacman(x, w / 2 + 6, 150, 36);
});
const folhas = v => tela(v ? 256 : 8, v ? 8 : 256, (x, w, h) => {
  x.fillStyle = "#e9e4d8"; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 256; i += 4) { x.fillStyle = `rgba(120,110,90,${.15 + Math.random() * .2})`; v ? x.fillRect(i, 0, 1, h) : x.fillRect(0, i, w, 1); }
});
const pag = v => new THREE.MeshStandardMaterial({ map: folhas(v), roughness: .9 });
const mats = [pag(true), new THREE.MeshPhysicalMaterial({ map: lombada, roughness: .4, clearcoat: 1 }), pag(false), pag(false),
  new THREE.MeshPhysicalMaterial({ map: capa, roughness: .35, clearcoat: 1, clearcoatRoughness: .15 }),
  new THREE.MeshPhysicalMaterial({ map: verso, roughness: .4, clearcoat: 1 })];
mats.forEach(m => m.envMapIntensity = .8);
// livro de verdade: capa dura grossa que sobra além das folhas, lombada e miolo recuado
const TC = 0.045, SOBRA = 0.07;
const placa = new THREE.MeshPhysicalMaterial({ color: 0x0e0d0c, roughness: .45, clearcoat: 1, clearcoatRoughness: .2, envMapIntensity: .8 });
const dentro = new THREE.MeshStandardMaterial({ color: 0x1a1816, roughness: .8 });
const livro = new THREE.Group(); giro.add(livro);
const capaFrente = new THREE.Mesh(new THREE.BoxGeometry(W, H, TC), [placa, placa, placa, placa, mats[4], dentro]);
capaFrente.position.z = D / 2 - TC / 2; livro.add(capaFrente);
const capaTras = new THREE.Mesh(new THREE.BoxGeometry(W, H, TC), [placa, placa, placa, placa, dentro, mats[5]]);
capaTras.position.z = -D / 2 + TC / 2; livro.add(capaTras);
const lombo = new THREE.Mesh(new THREE.BoxGeometry(TC, H, D), [placa, mats[1], placa, placa, placa, placa]);
lombo.position.x = -W / 2 + TC / 2; livro.add(lombo);
const mW = W - TC - SOBRA, mH = H - SOBRA * 2, mD = D - TC * 2 - 0.004;
const miolo = new THREE.Mesh(new THREE.BoxGeometry(mW, mH, mD), [mats[0], mats[0], mats[2], mats[3], dentro, dentro]);
miolo.position.x = -W / 2 + TC + mW / 2; livro.add(miolo);

// faixa de luz que passa na capa
const brilhoMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 } },
  vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
  fragmentShader: "uniform float t; varying vec2 v; void main(){ float p = fract(t*.16)*2.6-.8; float d = abs((v.x*.6+v.y*.4) - p); float a = smoothstep(.12,.0,d)*.4; gl_FragColor = vec4(vec3(1.,.93,.82), a); }"
});
const brilho = new THREE.Mesh(new THREE.PlaneGeometry(W, H), brilhoMat); brilho.position.z = D / 2 + .002; giro.add(brilho);

/* ---------- moeda de bitcoin no chão, ofuscada, girando ao contrário ---------- */
const moedaTex = tela(1024, 1024, (x, w) => {
  const c = w / 2; x.filter = "blur(3px)";
  const g = x.createRadialGradient(c, c, 0, c, c, c); g.addColorStop(0, "rgba(247,147,26,.55)"); g.addColorStop(.75, "rgba(247,147,26,.25)"); g.addColorStop(1, "rgba(247,147,26,0)");
  x.fillStyle = g; x.beginPath(); x.arc(c, c, c * .98, 0, 7); x.fill();
  x.strokeStyle = "rgba(255,190,100,.9)"; x.lineWidth = 10; x.beginPath(); x.arc(c, c, c * .86, 0, 7); x.stroke();
  x.lineWidth = 4; x.beginPath(); x.arc(c, c, c * .76, 0, 7); x.stroke();
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; x.lineWidth = 3; x.beginPath(); x.moveTo(c + Math.cos(a) * c * .78, c + Math.sin(a) * c * .78); x.lineTo(c + Math.cos(a) * c * .84, c + Math.sin(a) * c * .84); x.stroke(); }
  desenhaBTC(x, c, c, 560, "rgba(255,200,120,.95)");
});
const moeda = new THREE.Group(); moeda.position.y = -1.72; cena.add(moeda);
const disco = new THREE.Mesh(new THREE.CircleGeometry(1.55, 96), new THREE.MeshBasicMaterial({ map: moedaTex, transparent: true, opacity: .42, depthWrite: false, blending: THREE.AdditiveBlending }));
disco.rotation.x = -Math.PI / 2; moeda.add(disco);

/* ---------- interação: arrastar e inclinar com o mouse ---------- */
let arrastando = false, ultX = 0, velY = 0, rotY = -0.5, alvoX = 0, alvoY = 0, tilt = { x: 0, y: 0 };
const cv = renderer.domElement;
cv.addEventListener("pointerdown", e => { arrastando = true; ultX = e.clientX; cv.setPointerCapture(e.pointerId); });
cv.addEventListener("pointerup", () => arrastando = false);
cv.addEventListener("pointercancel", () => arrastando = false);
cv.addEventListener("pointermove", e => {
  const r = cv.getBoundingClientRect();
  alvoY = ((e.clientX - r.left) / r.width - .5) * .5; alvoX = ((e.clientY - r.top) / r.height - .5) * .25;
  if (arrastando) { velY = (e.clientX - ultX) * .012; rotY += velY; ultX = e.clientX; }
});
cv.addEventListener("pointerleave", () => { alvoX = alvoY = 0; });

function tamanho() { const w = palco.clientWidth, h = palco.clientHeight; renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
addEventListener("resize", tamanho); tamanho();

const relogio = new THREE.Clock(); let ritmo = 1;
renderer.setAnimationLoop(() => {
  const dt = Math.min(relogio.getDelta(), .05), t = relogio.elapsedTime;
  raiz.position.y = 0.42 + Math.sin(t * .9) * .13;
  raiz.rotation.z = Math.sin(t * .6) * .02;
  // devagar de frente; quando vira as costas, acelera e volta para a frente
  const costas = Math.cos(rotY) < 0.15;
  ritmo += ((costas ? 9 : 1) - ritmo) * (costas ? .06 : .04);
  if (!arrastando) { rotY += velY; velY *= .94; rotY += dt * .17 * ritmo; }
  tilt.x += (alvoX - tilt.x) * .06; tilt.y += (alvoY - tilt.y) * .06;
  giro.rotation.set(.04 + tilt.x, rotY + tilt.y, 0);
  moeda.rotation.y = -rotY;
  
  chaoLuz.intensity = 5 + Math.sin(t * 1.1) * 1.2;
  brilhoMat.uniforms.t.value = t;
  renderer.render(cena, cam);
});
