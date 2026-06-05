let viewBuf;
let rain = [];
let skyline = [];
let frameTime = 0;

let bgMusic;
let playBtn;

function preload() {
  soundFormats("mp3", "ogg");
  bgMusic = loadSound("its_a_sin.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  viewBuf = createGraphics(400, 225);
  viewBuf.noSmooth();
  noSmooth();

  playBtn = createButton("▶ PLAY IT'S A SIN");
  playBtn.position(20, 20);
  playBtn.style("background-color", "rgba(255, 20, 120, 0.6)");
  playBtn.style("color", "#0ff");
  playBtn.style("border", "1px solid #0ff");
  playBtn.style("padding", "10px 15px");
  playBtn.style("font-family", "monospace");
  playBtn.style("font-size", "14px");
  playBtn.style("cursor", "pointer");
  playBtn.style("border-radius", "4px");
  playBtn.style("backdrop-filter", "blur(4px)");
  playBtn.mousePressed(toggleAudio);

  for (let i = 0; i < 120; i++) {
    rain.push({
      x: random(0, 400),
      y: random(-100, 225),
      speed: random(8, 15),
      len: random(5, 12),
    });
  }

  // Gera o Skyline Procedural
  randomSeed(101);
  for (let i = 0; i < 40; i++) {
    let zDepth = random();
    skyline.push({
      baseX: random(0, 600),
      w: random(20, 60),
      h: random(30, 100) + zDepth * 40,
      depth: zDepth,
      hasNeon: random() > 0.5,
      neonColor: random() > 0.5 ? color(0, 255, 255) : color(255, 20, 147),
    });
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// ====================================================================
// LÓGICA DE TOCAR/PAUSAR A MÚSICA
// ====================================================================
function toggleAudio() {
  if (bgMusic.isPlaying()) {
    bgMusic.pause();
    playBtn.html("▶ PLAY IT'S A SIN");
    playBtn.style("background-color", "rgba(255, 20, 120, 0.6)");
    playBtn.style("color", "#0ff");
  } else {
    bgMusic.loop(); // loop() faz a música tocar infinitamente
    playBtn.html("⏸ PAUSE ÁUDIO");
    playBtn.style("background-color", "rgba(0, 200, 255, 0.4)");
    playBtn.style("color", "#fff");
  }
}

function draw() {
  background(0);
  viewBuf.clear();
  viewBuf.noStroke();

  frameTime += 0.05;

  // Velocidade global do movimento reduzida para um "Night Drive" relaxante
  let driveSpeed = frameTime * 0.2;

  // ====================================================================
  // 1. CÉU E PARALLAX DO SKYLINE (FUNDO)
  // ====================================================================
  for (let y = 0; y < 150; y++) {
    let t = y / 150;
    let baseCol = lerpColor(color(10, 15, 40), color(40, 25, 60), t);
    viewBuf.fill(baseCol);
    viewBuf.rect(0, y, 400, 1);
  }

  // Lasers varrendo o céu
  viewBuf.fill(0, 255, 255, 15);
  let laserX1 = 150 + sin(frameTime * 0.5) * 100;
  viewBuf.triangle(laserX1, 140, laserX1 - 40, 0, laserX1 + 40, 0);

  // Skyline com Parallax mais lento
  for (let b of skyline) {
    let moveX = (b.baseX - frameTime * 8 * b.depth) % 600;
    if (moveX < -100) moveX += 600;

    let bY = 140 - b.h;
    let bCol = lerpColor(color(8, 10, 20), color(25, 30, 50), b.depth);

    viewBuf.fill(bCol);
    viewBuf.rect(moveX, bY, b.w, b.h);

    // Luzes dos prédios
    let winAlpha = map(b.depth, 0, 1, 30, 120);
    viewBuf.fill(255, 220, 150, winAlpha);
    for (let wx = moveX + 4; wx < moveX + b.w - 4; wx += 6) {
      for (let wy = bY + 6; wy < 140; wy += 10) {
        if (noise(wx * 0.1, wy * 0.1) > 0.5) viewBuf.rect(wx, wy, 2, 3);
      }
    }

    if (b.hasNeon) {
      viewBuf.fill(b.neonColor);
      viewBuf.rect(moveX + b.w / 2, bY + 10, 2, b.h * 0.5);
    }
  }

  // ====================================================================
  // 2. A RUA E AS LINHAS DE ASFALTO (PSEUDO-3D SUAVE)
  // ====================================================================
  viewBuf.fill(12, 12, 22);
  viewBuf.beginShape();
  viewBuf.vertex(0, 225);
  viewBuf.vertex(170, 140);
  viewBuf.vertex(230, 140);
  viewBuf.vertex(400, 225);
  viewBuf.endShape(CLOSE);

  viewBuf.fill(6, 6, 12);
  viewBuf.triangle(0, 160, 170, 140, 0, 225);
  viewBuf.triangle(400, 160, 230, 140, 400, 225);

  // Linhas Centrais Animadas vindo em direção à tela
  viewBuf.fill(200, 200, 200, 120);
  for (let i = 0; i < 6; i++) {
    let z = (i * 0.166 + driveSpeed * 1.5) % 1.0;
    let pZ = Math.pow(z, 2);

    let ly = map(pZ, 0, 1, 140, 230);
    let lw = map(pZ, 0, 1, 1, 6);
    let lh = map(pZ, 0, 1, 2, 25);

    if (ly < 225) viewBuf.rect(198, ly, lw, lh);
  }

  // ====================================================================
  // 3. LADO ESQUERDO: POSTES DE LUZ PASSANDO
  // ====================================================================
  for (let i = 0; i < 5; i++) {
    let z = (i * 0.2 + driveSpeed) % 1.0;
    let pZ = Math.pow(z, 2.5);

    let py = map(pZ, 0, 1, 140, 260);
    let px = map(pZ, 0, 1, 165, -80);
    let s = map(pZ, 0, 1, 0.05, 3);

    viewBuf.fill(5, 8, 12);
    viewBuf.rect(px, py - 100 * s, 4 * s, 100 * s);

    drawNeonGlow(px + 2 * s, py - 100 * s, 40 * s, color(255, 200, 50, 15));
    viewBuf.fill(255, 255, 200);
    viewBuf.ellipse(px + 2 * s, py - 100 * s, 6 * s, 6 * s);
  }

  // ====================================================================
  // 4. LADO DIREITO: MEGA OUTDOORS CORPORATIVOS
  // ====================================================================
  for (let i = 0; i < 5; i++) {
    let z = (i * 0.2 + driveSpeed) % 1.0;
    let pZ = Math.pow(z, 2.5);

    let py = map(pZ, 0, 1, 140, 260);
    let px = map(pZ, 0, 1, 235, 480);
    let s = map(pZ, 0, 1, 0.05, 3.5);

    viewBuf.fill(15, 10, 20);
    viewBuf.rect(px, py - 80 * s, 30 * s, 120 * s);

    drawNeonGlow(px + 15 * s, py - 50 * s, 50 * s, color(255, 200, 50, 15));
    viewBuf.fill(255, 220, 100);
    viewBuf.rect(px + 5 * s, py - 60 * s, 20 * s, 25 * s);

    drawNeonGlow(px + 15 * s, py - 15 * s, 40 * s, color(255, 20, 147, 20));
    viewBuf.fill(255, 50, 150);
    viewBuf.rect(px + 10 * s, py - 20 * s, 10 * s, 15 * s);
  }

  // ====================================================================
  // 5. REFLEXOS MOLHADOS
  // ====================================================================
  for (let ry = 140; ry < 225; ry += 2) {
    let widthSpread = map(ry, 140, 225, 50, 180);
    let centerX = 200;

    let wave = sin(frameTime * 5 + ry * 0.2) * 3;

    if (noise(ry * 0.1, frameTime * 1.5) > 0.3) {
      viewBuf.fill(255, 200, 50, map(ry, 140, 225, 5, 25));
      viewBuf.rect(centerX + widthSpread / 4 + wave, ry, widthSpread / 3, 1);

      viewBuf.fill(255, 50, 150, map(ry, 140, 225, 5, 30));
      viewBuf.rect(centerX + widthSpread / 2 + wave, ry, widthSpread / 4, 1);
    }
  }

  // ====================================================================
  // 6. O CARRO (AMORTECEDORES SUAVES)
  // ====================================================================
  let bounce = sin(frameTime * 15) * 0.5;
  let cX = 160;
  let cY = 145 + bounce;

  viewBuf.fill(3, 3, 6, 200);
  viewBuf.rect(cX - 5, 165, 90, 8);

  let wheelBounce = bounce * 0.2;
  viewBuf.fill(8, 8, 12);
  viewBuf.rect(cX - 2, 160 + wheelBounce, 12, 12, 2);
  viewBuf.rect(cX + 70, 160 + wheelBounce, 12, 12, 2);

  viewBuf.fill(20, 20, 30);
  viewBuf.rect(cX, cY, 80, 20, 2);
  viewBuf.fill(35, 35, 45);
  viewBuf.rect(cX, cY, 80, 5);

  viewBuf.fill(0, 255, 255, 100);
  viewBuf.rect(cX + 32, cY + 15, 16, 8);
  viewBuf.fill(200, 220, 255);
  viewBuf.rect(cX + 32, cY + 12, 16, 6);
  viewBuf.fill(0);
  viewBuf.rect(cX + 34, cY + 14, 12, 2);

  viewBuf.fill(12, 12, 20);
  viewBuf.beginShape();
  viewBuf.vertex(cX + 10, cY);
  viewBuf.vertex(cX + 70, cY);
  viewBuf.vertex(cX + 60, cY - 20);
  viewBuf.vertex(cX + 20, cY - 20);
  viewBuf.endShape(CLOSE);

  viewBuf.fill(50, 70, 100, 50);
  viewBuf.quad(
    cX + 15,
    cY - 2,
    cX + 65,
    cY - 2,
    cX + 58,
    cY - 18,
    cX + 22,
    cY - 18,
  );

  let tailGlow = 40 + sin(frameTime * 8) * 3;
  drawNeonGlow(cX + 12, cY + 6, tailGlow, color(255, 10, 30, 40));
  drawNeonGlow(cX + 68, cY + 6, tailGlow, color(255, 10, 30, 40));

  viewBuf.fill(255, 20, 40);
  viewBuf.rect(cX + 2, cY + 3, 22, 6, 1);
  viewBuf.rect(cX + 56, cY + 3, 22, 6, 1);
  viewBuf.fill(255, 200, 200);
  viewBuf.rect(cX + 4, cY + 4, 18, 2);
  viewBuf.rect(cX + 58, cY + 4, 18, 2);

  for (let ry = 165; ry < 225; ry += 2) {
    let wave = sin(frameTime * 5 + ry * 0.1) * 2;
    viewBuf.fill(255, 10, 30, map(ry, 165, 225, 150, 0));
    viewBuf.rect(155 - (ry - 165) * 0.5 + wave, ry, 25 + (ry - 165) * 0.2, 1);
    viewBuf.rect(215 + (ry - 165) * 0.5 + wave, ry, 25 + (ry - 165) * 0.2, 1);
  }

  // ====================================================================
  // 7. CHUVA VOLUMÉTRICA
  // ====================================================================
  viewBuf.fill(120, 160, 255, 120);
  for (let drop of rain) {
    viewBuf.rect(drop.x, drop.y, 1, drop.len);
    drop.y += drop.speed;
    drop.x -= 1;
    if (drop.y > 225) {
      drop.y = random(-50, -10);
      drop.x = random(0, 450);
    }
  }

  // ====================================================================
  // 8. RENDERIZAÇÃO FINAL COM FILTRO CRT
  // ====================================================================
  let scaleX = width / viewBuf.width;
  let scaleY = height / viewBuf.height;
  let s = min(scaleX, scaleY);

  let w = viewBuf.width * s;
  let h = viewBuf.height * s;
  let x = (width - w) / 2;
  let y = (height - h) / 2;

  // Aberração Cromática
  blendMode(SCREEN);
  tint(255, 0, 0, 255);
  image(viewBuf, x - 3, y, w, h);
  tint(0, 255, 255, 255);
  image(viewBuf, x + 3, y, w, h);
  tint(255, 255, 255, 200);
  image(viewBuf, x, y, w, h);
  blendMode(BLEND);
  noTint();

  // Scanlines do CRT
  fill(0, 0, 0, 85);
  for (let i = y; i < y + h; i += 4) rect(x, i, w, 2);

  // Vinheta
  fill(0, 0, 0, 150);
  rect(x, y, w, h * 0.1);
  rect(x, y + h * 0.9, w, h * 0.1);
  rect(x, y, w * 0.05, h);
  rect(x + w * 0.95, y, w * 0.05, h);
}

function drawNeonGlow(x, y, r, col) {
  viewBuf.push();
  for (let i = r; i > 0; i -= 6) {
    let alphaFactor = map(i, 0, r, 1, 0.05);
    let c = color(red(col), green(col), blue(col), alpha(col) * alphaFactor);
    viewBuf.fill(c);
    viewBuf.ellipse(x, y, i, i);
  }
  viewBuf.pop();
}
