let viewBuf;
let rain = [];
let spinners = [];
let frameTime = 0;

// Variáveis de Áudio e Interface
let bgMusic;
let playBtn;

// O preload carrega a música antes do código rodar
function preload() {
  // ATENÇÃO: O nome do arquivo aqui deve ser EXATAMENTE igual ao que você fez upload!
  soundFormats("mp3", "ogg");
  bgMusic = loadSound("memory_reboot.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);

  viewBuf = createGraphics(400, 225);
  viewBuf.noSmooth();
  noSmooth();

  // Criação do Botão Cyberpunk para Tocar/Pausar a música
  playBtn = createButton("▶ PLAY MEMORY REBOOT");
  playBtn.position(20, 20);
  // Estilização CSS via p5.js
  playBtn.style("background-color", "rgba(255, 20, 120, 0.6)");
  playBtn.style("color", "#0ff");
  playBtn.style("border", "1px solid #0ff");
  playBtn.style("padding", "10px 15px");
  playBtn.style("font-family", "monospace");
  playBtn.style("font-size", "14px");
  playBtn.style("cursor", "pointer");
  playBtn.style("border-radius", "4px");
  playBtn.style("backdrop-filter", "blur(4px)");
  // Ação de clique
  playBtn.mousePressed(toggleAudio);

  for (let i = 0; i < 150; i++) {
    rain.push({
      x: random(0, 400),
      y: random(-100, 225),
      speed: random(4, 9),
      len: random(2, 6),
    });
  }

  for (let i = 0; i < 6; i++) {
    spinners.push({
      x: random(0, 400),
      y: random(30, 130),
      speed: random(0.5, 2.5) * (random() > 0.5 ? 1 : -1),
      c: random() > 0.5 ? color(0, 255, 255) : color(255, 50, 100),
    });
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// Lógica de Tocar e Pausar
function toggleAudio() {
  if (bgMusic.isPlaying()) {
    bgMusic.pause();
    playBtn.html("▶ PLAY MEMORY REBOOT");
    playBtn.style("background-color", "rgba(255, 20, 120, 0.6)");
  } else {
    bgMusic.loop(); // loop() faz a música tocar infinitamente
    playBtn.html("⏸ PAUSE ÁUDIO");
    playBtn.style("background-color", "rgba(0, 200, 255, 0.4)");
    playBtn.style("color", "#fff");
  }
}

function draw() {
  background(2, 4, 9);
  viewBuf.clear();
  viewBuf.noStroke();

  frameTime += 0.05;

  // ====================================================================
  // 1. CÉU, PLANETA E SMOG
  // ====================================================================
  for (let y = 0; y < 185; y++) {
    let t = y / 185;
    let baseCol = lerpColor(color(2, 3, 8), color(15, 20, 40), t);
    viewBuf.fill(baseCol);
    viewBuf.rect(0, y, 400, 1);
  }

  viewBuf.fill(80, 90, 110, 30);
  viewBuf.ellipse(320, 60, 70, 70);
  viewBuf.fill(2, 4, 9, 60);
  viewBuf.ellipse(315, 65, 65, 65);

  // ====================================================================
  // 2. MEGAPRÉDIOS (COM ANTENAS)
  // ====================================================================
  let buildings = [
    { x: -10, w: 45, h: 150, c: [6, 9, 15] },
    { x: 40, w: 35, h: 95, c: [8, 12, 22] },
    { x: 85, w: 55, h: 120, c: [5, 8, 14] },
    { x: 270, w: 45, h: 105, c: [7, 11, 18] },
    { x: 320, w: 75, h: 140, c: [5, 7, 12] },
  ];

  for (let b of buildings) {
    let bY = 185 - b.h;

    viewBuf.fill(15, 20, 30);
    viewBuf.rect(b.x + b.w / 2, bY - 15, 1, 15);
    viewBuf.rect(b.x + b.w / 3, bY - 8, 1, 8);

    if (sin(frameTime * 3 + b.x) > 0.8) {
      viewBuf.fill(255, 0, 0, 200);
      viewBuf.rect(b.x + b.w / 2 - 1, bY - 16, 3, 2);
    }

    viewBuf.fill(b.c[0], b.c[1], b.c[2]);
    viewBuf.rect(b.x, bY, b.w, b.h);

    viewBuf.fill(30, 80, 120, 50);
    for (let wx = b.x + 3; wx < b.x + b.w - 3; wx += 5) {
      for (let wy = bY + 5; wy < 185; wy += 8) {
        if (noise(wx * 0.1, wy * 0.1) > 0.55) {
          viewBuf.fill(
            random() > 0.9 ? color(0, 200, 255, 100) : color(40, 70, 90, 50),
          );
          viewBuf.rect(wx, wy, 2, 3);
        }
      }
    }
  }

  // ====================================================================
  // 3. O OLHO GIGANTE COM FEIXE VOLUMÉTRICO E OUTROS NEONS
  // ====================================================================
  let eX = 110,
    eY = 45;
  let beamAngle = sin(frameTime * 0.8) * 0.5 + HALF_PI + 0.1;
  let beamLength = 160;

  viewBuf.push();
  for (let i = 0; i < 4; i++) {
    viewBuf.fill(0, 220, 255, 6 - i);
    let spread = 0.08 + i * 0.06;
    let bx1 = eX + cos(beamAngle - spread) * beamLength;
    let by1 = eY + sin(beamAngle - spread) * beamLength;
    let bx2 = eX + cos(beamAngle + spread) * beamLength;
    let by2 = eY + sin(beamAngle + spread) * beamLength;
    viewBuf.triangle(eX, eY, bx1, by1, bx2, by2);
  }
  viewBuf.pop();

  viewBuf.fill(3, 5, 12, 220);
  viewBuf.rect(eX - 35, eY - 20, 70, 40, 3);

  viewBuf.stroke(0, 180, 255, 200);
  viewBuf.strokeWeight(2);
  viewBuf.noFill();
  viewBuf.bezier(eX - 25, eY, eX - 10, eY - 15, eX + 10, eY - 15, eX + 25, eY);
  viewBuf.bezier(eX - 25, eY, eX - 10, eY + 15, eX + 10, eY + 15, eX + 25, eY);

  viewBuf.noStroke();
  viewBuf.fill(0, 150, 255);
  viewBuf.ellipse(eX, eY, 16, 16);
  viewBuf.fill(0, 255, 255);
  viewBuf.ellipse(eX, eY, 6, 6);
  viewBuf.fill(255);
  viewBuf.rect(eX - 2, eY - 3, 3, 2);

  let dnaX = 25,
    dnaY = 40;
  for (let dy = 0; dy < 60; dy += 4) {
    let w1 = sin(frameTime * 1.5 + dy * 0.1) * 8;
    let w2 = sin(frameTime * 1.5 + dy * 0.1 + PI) * 8;
    viewBuf.fill(0, 255, 255, 200);
    viewBuf.rect(dnaX + w1, dnaY + dy, 4, 3);
    viewBuf.fill(255, 0, 150, 200);
    viewBuf.rect(dnaX + w2, dnaY + dy, 4, 3);
  }

  let tX = 350,
    tY = 60;
  viewBuf.stroke(255, 20, 40, 180);
  viewBuf.strokeWeight(2);
  viewBuf.noFill();
  viewBuf.triangle(tX, tY - 20, tX - 25, tY + 20, tX + 25, tY + 20);
  viewBuf.strokeWeight(1);
  viewBuf.stroke(255, 100, 100);
  viewBuf.triangle(tX, tY - 20, tX - 25, tY + 20, tX + 25, tY + 20);
  viewBuf.noStroke();

  // ====================================================================
  // 4. TRÁFEGO AÉREO (SPINNERS)
  // ====================================================================
  for (let sp of spinners) {
    viewBuf.fill(red(sp.c), green(sp.c), blue(sp.c), 150);
    viewBuf.rect(sp.x, sp.y, 8, 1);
    viewBuf.fill(255, 255, 255, 200);
    viewBuf.rect(sp.speed > 0 ? sp.x + 8 : sp.x - 2, sp.y - 1, 2, 3);

    sp.x += sp.speed;
    if (sp.x > 450) {
      sp.x = -50;
      sp.y = random(30, 150);
    }
    if (sp.x < -50) {
      sp.x = 450;
      sp.y = random(30, 150);
    }
  }

  // ====================================================================
  // 5. A JOI HOLOGRÁFICA
  // ====================================================================
  let jX = 200,
    jY = 90;
  let alphaJoi = 200 + noise(frameTime * 4) * 20;

  viewBuf.push();
  drawNeonGlow(jX, jY + 15, 200, color(255, 20, 120, 12));

  viewBuf.fill(220, 50, 150, alphaJoi - 80);
  viewBuf.ellipse(jX, jY + 85, 150, 55);
  viewBuf.fill(255, 120, 190, alphaJoi - 30);
  viewBuf.ellipse(jX, jY + 80, 110, 40);
  viewBuf.fill(180, 30, 110, alphaJoi);
  viewBuf.rect(jX - 14, jY + 30, 28, 45);
  viewBuf.fill(255, 150, 210, alphaJoi);
  viewBuf.rect(jX - 6, jY + 30, 12, 40);
  viewBuf.fill(120, 15, 70, alphaJoi);
  viewBuf.ellipse(jX, jY + 38, 26, 12);

  viewBuf.fill(245, 100, 170, alphaJoi);
  viewBuf.ellipse(jX, jY, 60, 65);
  viewBuf.beginShape();
  viewBuf.vertex(jX - 30, jY + 5);
  viewBuf.bezierVertex(jX - 28, jY + 25, jX - 14, jY + 42, jX, jY + 45);
  viewBuf.bezierVertex(jX + 14, jY + 42, jX + 28, jY + 25, jX + 30, jY + 5);
  viewBuf.endShape(CLOSE);

  viewBuf.fill(200, 40, 120, alphaJoi - 50);
  viewBuf.triangle(jX - 30, jY + 10, jX - 10, jY + 30, jX - 26, jY + 25);
  viewBuf.triangle(jX + 30, jY + 10, jX + 10, jY + 30, jX + 26, jY + 25);

  viewBuf.fill(160, 30, 80, alphaJoi);
  viewBuf.beginShape();
  viewBuf.vertex(jX - 3, jY - 8);
  viewBuf.bezierVertex(jX - 4, jY + 8, jX - 7, jY + 15, jX - 8, jY + 18);
  viewBuf.vertex(jX, jY + 22);
  viewBuf.vertex(jX + 6, jY + 17);
  viewBuf.vertex(jX + 3, jY + 14);
  viewBuf.vertex(jX - 2, jY + 14);
  viewBuf.endShape(CLOSE);
  viewBuf.fill(255, 150, 200, alphaJoi);
  viewBuf.rect(jX - 2, jY - 5, 3, 18);

  viewBuf.fill(150, 20, 80, alphaJoi - 40);
  viewBuf.ellipse(jX - 16, jY - 1, 18, 10);
  viewBuf.ellipse(jX + 16, jY - 1, 18, 10);
  viewBuf.fill(255, 210, 230, alphaJoi);
  viewBuf.beginShape();
  viewBuf.vertex(jX - 24, jY);
  viewBuf.bezierVertex(jX - 18, jY - 4, jX - 12, jY - 4, jX - 8, jY + 2);
  viewBuf.bezierVertex(jX - 12, jY + 4, jX - 18, jY + 4, jX - 24, jY);
  viewBuf.endShape(CLOSE);
  viewBuf.beginShape();
  viewBuf.vertex(jX + 24, jY);
  viewBuf.bezierVertex(jX + 18, jY - 4, jX + 12, jY - 4, jX + 8, jY + 2);
  viewBuf.bezierVertex(jX + 12, jY + 4, jX + 18, jY + 4, jX + 24, jY);
  viewBuf.endShape(CLOSE);
  viewBuf.fill(15, 5, 30, alphaJoi);
  viewBuf.ellipse(jX - 14, jY, 7, 7);
  viewBuf.ellipse(jX + 14, jY, 7, 7);
  viewBuf.fill(0, 150, 255, alphaJoi);
  viewBuf.ellipse(jX - 14, jY, 4, 4);
  viewBuf.ellipse(jX + 14, jY, 4, 4);
  viewBuf.fill(255, alphaJoi);
  viewBuf.rect(jX - 16, jY - 2, 2, 2);
  viewBuf.rect(jX + 12, jY - 2, 2, 2);

  viewBuf.stroke(40, 5, 20, alphaJoi);
  viewBuf.strokeWeight(2);
  viewBuf.noFill();
  viewBuf.bezier(jX - 25, jY, jX - 18, jY - 6, jX - 12, jY - 6, jX - 7, jY);
  viewBuf.bezier(jX + 25, jY, jX + 18, jY - 6, jX + 12, jY - 6, jX + 7, jY);
  viewBuf.noStroke();

  viewBuf.fill(80, 10, 40, alphaJoi);
  viewBuf.bezier(
    jX - 12,
    jY + 31,
    jX - 5,
    jY + 30,
    jX + 5,
    jY + 30,
    jX + 12,
    jY + 31,
  );
  viewBuf.fill(180, 30, 90, alphaJoi);
  viewBuf.beginShape();
  viewBuf.vertex(jX - 11, jY + 30);
  viewBuf.bezierVertex(jX - 6, jY + 26, jX - 2, jY + 28, jX, jY + 29);
  viewBuf.bezierVertex(jX + 2, jY + 28, jX + 6, jY + 26, jX + 11, jY + 30);
  viewBuf.bezierVertex(jX + 5, jY + 30, jX - 5, jY + 30, jX - 11, jY + 30);
  viewBuf.endShape(CLOSE);
  viewBuf.fill(255, 100, 170, alphaJoi);
  viewBuf.beginShape();
  viewBuf.vertex(jX - 10, jY + 31);
  viewBuf.bezierVertex(jX - 5, jY + 38, jX + 5, jY + 38, jX + 10, jY + 31);
  viewBuf.bezierVertex(jX + 5, jY + 30, jX - 5, jY + 30, jX - 10, jY + 31);
  viewBuf.endShape(CLOSE);

  viewBuf.fill(190, 40, 110, alphaJoi - 20);
  viewBuf.rect(jX - 45, jY + 30, 18, 55, 6);
  viewBuf.fill(255, 120, 180, alphaJoi);
  viewBuf.rect(jX - 40, jY + 30, 6, 55);
  viewBuf.fill(235, 90, 160, alphaJoi);
  viewBuf.ellipse(jX - 28, jY + 32, 22, 28);
  viewBuf.fill(255, 130, 180, alphaJoi);
  viewBuf.rect(jX - 20, jY + 15, 4, 18, 2);
  viewBuf.rect(jX - 26, jY + 18, 4, 18, 2);
  viewBuf.rect(jX - 32, jY + 22, 4, 15, 2);

  viewBuf.fill(120, 15, 80, alphaJoi);
  viewBuf.arc(jX, jY - 10, 92, 85, PI, 0);
  viewBuf.fill(180, 30, 120, alphaJoi);
  viewBuf.arc(jX, jY - 12, 86, 80, PI, 0);
  viewBuf.rect(jX - 46, jY - 12, 18, 65, 4);
  viewBuf.rect(jX + 28, jY - 12, 18, 65, 4);
  viewBuf.fill(0, 255, 255, alphaJoi);
  viewBuf.rect(jX + 40, jY - 5, 3, 50, 2);
  viewBuf.fill(255, 150, 220, alphaJoi);
  viewBuf.rect(jX - 44, jY - 5, 3, 50, 2);

  for (let sy = jY - 60; sy < jY + 80; sy += 2) {
    viewBuf.fill(0, 0, 0, 85);
    viewBuf.rect(jX - 80, sy, 160, 1);
  }
  for (let sx = jX - 70; sx < jX + 70; sx += 3) {
    if (random() > 0.8) {
      viewBuf.fill(0, 255, 255, random(10, 50));
      viewBuf.rect(sx, jY - 60, 1, 140);
    }
  }
  viewBuf.pop();

  // ====================================================================
  // 6. O DECK, NEBLINA E K
  // ====================================================================
  let deckY = 185;
  let kX = 275,
    kY = deckY - 18;

  for (let rx = 0; rx < 400; rx += 2) {
    let wave = sin(frameTime * 3 + rx * 0.2) * 2;
    if (rx > jX - 50 && rx < jX + 50) {
      let intensity = map(abs(rx - jX), 0, 50, 90, 0);
      viewBuf.fill(255, 50, 150, intensity);
      viewBuf.rect(rx, deckY + 5 + wave, 2, 30);
    }
    if (rx > kX - 8 && rx < kX + 16) {
      viewBuf.fill(2, 4, 8, 150);
      viewBuf.rect(rx, deckY + 2 + wave, 2, 15);
    }
  }

  viewBuf.fill(8, 10, 15, 240);
  viewBuf.rect(0, deckY, 400, 40);

  viewBuf.fill(15, 20, 30);
  viewBuf.rect(0, deckY - 20, 400, 4);
  for (let bx = 10; bx < 400; bx += 30) {
    viewBuf.rect(bx, deckY - 20, 4, 20);
  }

  drawNeonGlow(kX + 5, kY - 10, 60, color(255, 100, 180, 20));

  viewBuf.fill(4, 5, 8);
  viewBuf.rect(kX - 4, kY - 28, 18, 30, 2);
  viewBuf.rect(kX, kY + 2, 4, 16);
  viewBuf.rect(kX + 8, kY + 2, 4, 16);

  viewBuf.fill(15, 18, 22);
  viewBuf.triangle(kX - 6, kY - 20, kX + 8, kY - 12, kX - 2, kY - 32);
  viewBuf.triangle(kX + 18, kY - 20, kX + 8, kY - 12, kX + 14, kY - 32);
  viewBuf.rect(kX - 4, kY - 32, 16, 6, 2);

  viewBuf.fill(4, 5, 8);
  viewBuf.ellipse(kX + 6, kY - 34, 11, 13);
  viewBuf.rect(kX - 1, kY - 35, 3, 3);

  viewBuf.fill(12, 15, 18);
  viewBuf.rect(kX + 3, kY - 41, 8, 5, 2);
  viewBuf.rect(kX + 8, kY - 38, 4, 5);

  viewBuf.fill(255, 100, 180, 220);
  viewBuf.rect(kX - 4, kY - 28, 2, 22);
  viewBuf.rect(kX - 2, kY - 37, 1, 6);
  viewBuf.rect(kX, kY + 2, 1, 12);

  viewBuf.fill(0, 255, 255, 150);
  viewBuf.rect(kX + 14, kY - 20, 2, 18);
  viewBuf.rect(kX + 11, kY - 40, 1, 4);

  // ====================================================================
  // 7. CHUVA VOLUMÉTRICA
  // ====================================================================
  for (let drop of rain) {
    let inJoi = drop.x > 150 && drop.x < 250 && drop.y > 50 && drop.y < 160;
    viewBuf.fill(inJoi ? color(255, 150, 200, 160) : color(100, 150, 200, 130));

    viewBuf.rect(drop.x, drop.y, 1, drop.len);
    drop.y += drop.speed;
    drop.x -= 0.4;

    if (drop.y > 225) {
      drop.y = random(-100, -10);
      drop.x = random(0, 400);
    }
  }

  // ====================================================================
  // 8. RENDER FINAL
  // ====================================================================
  let scaleX = width / viewBuf.width;
  let scaleY = height / viewBuf.height;
  let s = min(scaleX, scaleY);

  let w = viewBuf.width * s;
  let h = viewBuf.height * s;
  let x = (width - w) / 2;
  let y = (height - h) / 2;

  image(viewBuf, x, y, w, h);
}

function drawNeonGlow(x, y, r, col) {
  viewBuf.push();
  for (let i = r; i > 0; i -= 8) {
    let alphaFactor = map(i, 0, r, 1, 0.03);
    let c = color(red(col), green(col), blue(col), alpha(col) * alphaFactor);
    viewBuf.fill(c);
    viewBuf.ellipse(x, y, i, i);
  }
  viewBuf.pop();
}
