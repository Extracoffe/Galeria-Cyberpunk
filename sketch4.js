// ====================================================================
// MOTOR GRÁFICO CYBERPUNK: "FLY ME TO THE MOON" - GEMINI PRO MAX EDITION
// RENDERIZADO EM CAMADAS - RESOLUÇÃO NATIVA: 400x500 (Retrato)
// ====================================================================

let viewBuf;
let smokeParticles = [];
let stars = [];
let buildings = [];
let frameTime = 0;
let rocketY = 300;

let bgMusic;
let playBtn;

function preload() {
  soundFormats("mp3", "ogg");
  bgMusic = loadSound("musica.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  viewBuf = createGraphics(400, 500);
  viewBuf.noSmooth();
  noSmooth();

  playBtn = createButton("▶ PLAY AUDIO");
  playBtn.position(20, 20);
  playBtn.style("background-color", "rgba(0, 255, 255, 0.2)");
  playBtn.style("color", "#0ff");
  playBtn.style("border", "1px solid #0ff");
  playBtn.style("padding", "8px 12px");
  playBtn.style("font-family", "monospace");
  playBtn.style("cursor", "pointer");

  // Ação de clique corrigida (descomentada)
  playBtn.mousePressed(toggleAudio);

  for (let i = 0; i < 150; i++) {
    stars.push({
      x: random(400),
      y: random(350),
      size: random(1, 2),
      blink: random(0.05, 0.15),
    });
  }

  randomSeed(80085);
  for (let i = 0; i < 40; i++) {
    let isLeft = random() > 0.5;
    let bX = isLeft ? random(-40, 110) : random(260, 420);
    let bH = random(80, 240);
    buildings.push({
      x: bX,
      w: random(20, 60),
      h: bH,
      depth: random(),
      hasAntenna: random() > 0.4,
      blinkSpeed: random(2, 6),
      col: color(random(5, 15), random(10, 20), random(30, 50)),
    });
  }
  buildings.sort((a, b) => a.depth - b.depth);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(0);
  viewBuf.clear();
  viewBuf.noStroke();
  frameTime += 0.05;

  // ====================================================================
  // 1. CÉU NOTURNO (PIXELADO)
  // ====================================================================
  for (let y = 0; y < 350; y += 3) {
    let t = y / 350;
    let baseCol = lerpColor(color(2, 4, 15), color(35, 45, 120), t);
    viewBuf.fill(baseCol);
    viewBuf.rect(0, y, 400, 3);
  }

  for (let s of stars) {
    let alpha = 100 + sin(frameTime * s.blink * 10) * 155;
    viewBuf.fill(200, 240, 255, alpha);
    viewBuf.rect(s.x, s.y, s.size, s.size);
  }

  // ====================================================================
  // 2. A LUA GIGANTE
  // ====================================================================
  let mX = 200,
    mY = 120,
    mR = 240;
  drawNeonGlow(mX, mY, mR + 80, color(100, 255, 255, 15));

  viewBuf.fill(245, 255, 255);
  viewBuf.ellipse(mX, mY, mR, mR);

  viewBuf.fill(180, 230, 250, 100);
  viewBuf.rect(mX - 60, mY - 50, 50, 40, 5);
  viewBuf.rect(mX + 30, mY + 50, 70, 50, 5);
  viewBuf.rect(mX + 50, mY - 30, 40, 60, 5);
  viewBuf.rect(mX - 40, mY + 30, 80, 60, 5);
  viewBuf.fill(140, 200, 230, 80);
  viewBuf.rect(mX - 70, mY - 30, 30, 20, 3);
  viewBuf.rect(mX + 60, mY + 60, 40, 30, 3);

  // ====================================================================
  // 3. O FOGUETE E A FUMAÇA
  // ====================================================================
  rocketY -= 0.5;
  if (rocketY < -100) rocketY = 320;

  if (rocketY > -20 && rocketY < 300) {
    smokeParticles.push({
      x: 200 + random(-8, 8),
      y: rocketY + 25,
      r: random(15, 35),
      growth: random(0.2, 0.4),
      alpha: 255,
      off: random(20),
    });
  }

  for (let i = smokeParticles.length - 1; i >= 0; i--) {
    let p = smokeParticles[i];
    viewBuf.fill(40 + p.off, 40 + p.off, 70 + p.off, p.alpha);
    viewBuf.ellipse(p.x, p.y, p.r, p.r);
    viewBuf.fill(110 + p.off, 110 + p.off, 140 + p.off, p.alpha);
    viewBuf.ellipse(p.x + 1, p.y - 1, p.r * 0.6, p.r * 0.6);

    p.r += p.growth;
    p.y += 0.2;
    p.alpha -= 0.8;
    if (p.alpha <= 0) smokeParticles.splice(i, 1);
  }

  let fireH = 10 + sin(frameTime * 30) * 8;
  viewBuf.fill(255, 255, 255);
  viewBuf.rect(198, rocketY + 16, 4, fireH * 0.5);
  viewBuf.fill(255, 200, 50);
  viewBuf.rect(196, rocketY + 16, 8, fireH);

  viewBuf.fill(5, 5, 10);
  viewBuf.rect(196, rocketY - 12, 8, 28);
  viewBuf.rect(198, rocketY - 16, 4, 4);
  viewBuf.fill(100);
  viewBuf.rect(194, rocketY + 10, 2, 6);
  viewBuf.fill(100);
  viewBuf.rect(204, rocketY + 10, 2, 6);
  viewBuf.fill(0, 255, 255);
  viewBuf.rect(198, rocketY - 2, 4, 4);

  // ====================================================================
  // 4. A MEGACIDADE: PRÉDIOS E LEDS
  // ====================================================================
  let ledColors = [
    color(0, 255, 255),
    color(255, 20, 147),
    color(255, 200, 50),
    color(255, 80, 20),
    color(100, 150, 255),
  ];

  for (let b of buildings) {
    let bY = 400 - b.h;

    viewBuf.fill(b.col);
    viewBuf.rect(b.x, bY, b.w, b.h);
    viewBuf.fill(red(b.col) * 0.6, green(b.col) * 0.6, blue(b.col) * 0.6);
    viewBuf.rect(b.x, bY, b.w * 0.3, b.h);

    if (b.hasAntenna) {
      viewBuf.fill(10, 15, 20);
      viewBuf.rect(b.x + b.w / 2, bY - 25, 2, 25);
      if (sin(frameTime * b.blinkSpeed) > 0.5) {
        viewBuf.fill(255, 0, 0);
        viewBuf.rect(b.x + b.w / 2 - 1, bY - 27, 4, 4);
      }
    }

    for (let wx = b.x + 3; wx < b.x + b.w - 3; wx += 5) {
      for (let wy = bY + 10; wy < 350; wy += 6) {
        if (noise(wx * 0.4, wy * 0.4) > 0.65) {
          let lCol = random(ledColors);
          lCol.setAlpha(map(b.depth, 0, 1, 80, 255));
          viewBuf.fill(lCol);
          viewBuf.rect(wx, wy, 2, 2);
        }
      }
    }
  }

  // ====================================================================
  // 5. A PASSARELA DE NEON
  // ====================================================================
  let pY = 320;
  viewBuf.fill(10, 12, 18);
  viewBuf.rect(70, pY, 260, 25);
  viewBuf.fill(5, 5, 10);
  viewBuf.rect(70, pY + 25, 260, 5);

  viewBuf.fill(255, 60, 50);
  viewBuf.rect(90, pY + 4, 30, 16);
  viewBuf.fill(0, 200, 255);
  viewBuf.rect(130, pY + 4, 40, 16);
  viewBuf.fill(255, 200, 50);
  viewBuf.rect(180, pY + 4, 25, 16);
  viewBuf.fill(50, 100, 255);
  viewBuf.rect(215, pY + 4, 35, 16);
  viewBuf.fill(255, 100, 50);
  viewBuf.rect(260, pY + 4, 30, 16);

  viewBuf.fill(255, 255, 255, 150);
  viewBuf.rect(135, pY + 8, 15, 3);
  viewBuf.rect(220, pY + 12, 20, 2);
  viewBuf.rect(265, pY + 10, 10, 4);

  viewBuf.fill(15, 10, 20);
  viewBuf.rect(300, 250, 30, 120);
  viewBuf.fill(255, 180, 50);
  viewBuf.rect(305, 260, 20, 30);
  viewBuf.fill(255, 50, 150);
  viewBuf.rect(305, 300, 20, 50);
  viewBuf.fill(255);
  viewBuf.rect(310, 270, 10, 10);
  viewBuf.fill(200, 230, 255);
  viewBuf.rect(308, 310, 14, 20);

  // ====================================================================
  // 6. O TELHADO
  // ====================================================================
  let roofY = 440;
  viewBuf.fill(0);
  viewBuf.beginShape();
  viewBuf.vertex(20, 500);
  viewBuf.vertex(70, roofY);
  viewBuf.vertex(330, roofY);
  viewBuf.vertex(380, 500);
  viewBuf.endShape(CLOSE);

  viewBuf.fill(10, 15, 20);
  viewBuf.rect(70, roofY, 260, 15);

  viewBuf.fill(20, 30, 45);
  for (let rx = 75; rx < 320; rx += 15) {
    if (random() > 0.3) viewBuf.rect(rx, roofY, 8, 4);
    if (random() > 0.6) viewBuf.rect(rx + 2, roofY + 6, 2, 8);
  }

  viewBuf.fill(255, 20, 147, 40);
  viewBuf.triangle(20, 500, 70, roofY, 150, 500);
  viewBuf.fill(0, 255, 255, 40);
  viewBuf.triangle(380, 500, 330, roofY, 250, 500);

  // ====================================================================
  // 7. MICRO-ESCULTURA PIXEL ART ABSOLUTA: DAVID & LUCY
  // ====================================================================
  let cx = 200,
    cy = 435; // Centro da base do casal

  // --- LUCY (Lado Esquerdo, Recostada) ---
  let lX = cx - 12; // Eixo X da Lucy
  let lY = cy;

  // Pernas / Botas Pretas da Lucy
  viewBuf.fill(25, 25, 30);
  viewBuf.rect(lX - 18, lY - 12, 18, 12); // Coxa
  viewBuf.rect(lX - 22, lY - 4, 12, 14); // Bota/Panturrilha
  viewBuf.fill(255, 50, 150); // Faixa Neon Rosa na bota
  viewBuf.rect(lX - 20, lY + 2, 8, 2);

  // Torso / Roupa
  viewBuf.fill(220, 220, 230); // Jaqueta Branca Caída
  viewBuf.rect(lX - 18, lY - 26, 14, 16);
  viewBuf.fill(30, 30, 35); // Body / Roupa de baixo Preta
  viewBuf.rect(lX - 12, lY - 32, 14, 22);

  // Neon Cruzando o Body da Lucy
  viewBuf.fill(0, 255, 255); // Ciano
  viewBuf.rect(lX - 10, lY - 18, 10, 2);
  viewBuf.fill(255, 40, 120); // Rosa
  viewBuf.rect(lX - 8, lY - 24, 10, 2);

  // Pele Rosto/Pescoço (Virada para o David)
  viewBuf.fill(255, 230, 230);
  viewBuf.rect(lX - 6, lY - 38, 8, 6); // Pescoço
  viewBuf.rect(lX, lY - 42, 6, 8); // Perfil do rosto

  // Cabelo Pastel Dourado/Branco
  viewBuf.fill(240, 245, 255);
  viewBuf.rect(lX - 16, lY - 46, 18, 12); // Volume Topo
  viewBuf.rect(lX - 18, lY - 36, 8, 14); // Nuca/Queda
  viewBuf.rect(lX - 4, lY - 46, 6, 10); // Franja

  // Pontas de Neon do Cabelo da Lucy
  viewBuf.fill(0, 255, 255); // Ponta Ciano
  viewBuf.rect(lX - 16, lY - 22, 6, 4);
  viewBuf.fill(255, 50, 150); // Ponta Rosa
  viewBuf.rect(lX - 2, lY - 36, 4, 4);

  // --- DAVID (Lado Direito, Abraçando) ---
  let dX = cx + 8; // Eixo X do David
  let dY = cy;

  // Calça e Botas Cinza
  viewBuf.fill(30, 30, 35);
  viewBuf.rect(dX - 8, dY - 10, 16, 12); // Perna direita
  viewBuf.rect(dX, dY - 5, 12, 16); // Bota
  viewBuf.fill(200, 220, 30); // Listra Amarela na bota
  viewBuf.rect(dX + 6, dY + 6, 6, 4);

  // Jaqueta Amarela de Paramédico
  viewBuf.fill(210, 220, 30); // Amarelo vibrante
  viewBuf.rect(dX - 14, dY - 34, 22, 26); // Costas Largas
  viewBuf.fill(160, 170, 20); // Sombras das dobras
  viewBuf.rect(dX + 4, dY - 32, 6, 22);
  viewBuf.rect(dX - 12, dY - 12, 18, 4);

  // Cruz Verde de EMT nas costas! (Micro Pixel Art)
  viewBuf.fill(0, 220, 100);
  viewBuf.rect(dX - 8, dY - 26, 4, 12); // Cruz Vertical
  viewBuf.rect(dX - 12, dY - 22, 12, 4); // Cruz Horizontal

  // Gola Alta Gigante
  viewBuf.fill(220, 240, 40); // Exterior da gola
  viewBuf.rect(dX - 16, dY - 40, 22, 8);
  viewBuf.fill(100, 110, 120); // Forro Interno cinza/prata
  viewBuf.rect(dX - 14, dY - 42, 18, 4);

  // Braço abraçando a Lucy (Vindo de trás)
  viewBuf.fill(180, 190, 25);
  viewBuf.rect(dX - 32, dY - 22, 20, 8);

  // Cabeça, Pele e Cabelo
  viewBuf.fill(200, 150, 110); // Tom de pele do pescoço
  viewBuf.rect(dX - 6, dY - 45, 8, 6);
  viewBuf.fill(20, 15, 15); // Lado da cabeça raspado
  viewBuf.rect(dX + 2, dY - 48, 8, 10);
  viewBuf.fill(45, 35, 30); // Cabelo espetado escuro no topo
  viewBuf.rect(dX - 6, dY - 52, 16, 6);
  viewBuf.rect(dX - 4, dY - 54, 8, 2); // Ponta dos espetos

  // ====================================================================
  // 8. TEXTO DE RODAPÉ
  // ====================================================================
  viewBuf.fill(100, 200, 255);
  viewBuf.textAlign(CENTER, CENTER);
  viewBuf.textFont("Courier New");
  viewBuf.textStyle(BOLD);

  viewBuf.fill(0, 255, 255, 60);
  viewBuf.text("FLY YOU TO THE MOON, THAT'S A PROMISE!", 202, 477);
  viewBuf.fill(0, 200, 255);
  viewBuf.text("FLY YOU TO THE MOON, THAT'S A PROMISE!", 200, 475);

  viewBuf.fill(50, 60, 80);
  viewBuf.textSize(10);
  viewBuf.text("P I X E L   J E F F   T R I B U T E", 200, 490);

  // ====================================================================
  // 9. RENDERIZAÇÃO FINAL COM FILTRO CRT
  // ====================================================================
  let scaleX = width / viewBuf.width;
  let scaleY = height / viewBuf.height;
  let s = min(scaleX, scaleY);

  let w = viewBuf.width * s;
  let h = viewBuf.height * s;
  let x = (width - w) / 2;
  let y = (height - h) / 2;

  blendMode(SCREEN);
  tint(255, 0, 0, 255);
  image(viewBuf, x - 2, y, w, h);
  tint(0, 255, 255, 255);
  image(viewBuf, x + 2, y, w, h);
  tint(255, 255, 255, 200);
  image(viewBuf, x, y, w, h);
  blendMode(BLEND);
  noTint();

  fill(0, 0, 0, 90);
  for (let i = y; i < y + h; i += 3) rect(x, i, w, 1.5);

  fill(0, 0, 0, 180);
  rect(x, y, w, h * 0.05);
  rect(x, y + h * 0.95, w, h * 0.05);
  rect(x, y, w * 0.05, h);
  rect(x + w * 0.95, y, w * 0.05, h);
}

function drawNeonGlow(x, y, r, col) {
  viewBuf.push();
  for (let i = r; i > 0; i -= 10) {
    let alphaFactor = map(i, 0, r, 1, 0.05);
    let c = color(red(col), green(col), blue(col), alpha(col) * alphaFactor);
    viewBuf.fill(c);
    viewBuf.ellipse(x, y, i, i);
  }
  viewBuf.pop();
}

// ====================================================================
// FUNÇÃO DE ÁUDIO CORRIGIDA
// ====================================================================
function toggleAudio() {
  if (!bgMusic.isLoaded()) {
    console.log("A música ainda está carregando...");
    return;
  }

  if (bgMusic.isPlaying()) {
    bgMusic.pause();
    playBtn.html("▶ PLAY AUDIO");
    playBtn.style("background-color", "rgba(0, 255, 255, 0.2)");
    playBtn.style("color", "#0ff");
  } else {
    bgMusic.loop();
    playBtn.html("⏸ PAUSE AUDIO");
    playBtn.style("background-color", "rgba(255, 50, 150, 0.4)");
    playBtn.style("color", "#fff");
  }
}
