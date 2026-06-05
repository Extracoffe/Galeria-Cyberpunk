let pg;
let W = 480;
let H = 270;

let stars = [];
let bgCity = [];
let midCity = [];
let waterReflections = [];
let flyingCars = [];
let smokeParticles = [];

// Variáveis que faltavam declarar
let rain = [];
let spinners = [];

let bgMusic;
let playBtn;

function preload() {
  // ATENÇÃO: O nome do arquivo aqui deve ser EXATAMENTE igual ao que você fez upload!
  soundFormats("mp3", "ogg");
  bgMusic = loadSound("delicate_weapon.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  pg = createGraphics(W, H);
  pg.noSmooth();
  noSmooth();

  // Criação do Botão Cyberpunk para Tocar/Pausar a música
  playBtn = createButton("▶ PLAY DELICATE WEAPON");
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

  // Geração da chuva
  for (let i = 0; i < 150; i++) {
    rain.push({
      x: random(0, 400),
      y: random(-100, 225),
      speed: random(4, 9),
      len: random(2, 6),
    });
  }

  // Geração dos spinners
  for (let i = 0; i < 6; i++) {
    spinners.push({
      x: random(0, 400),
      y: random(30, 130),
      speed: random(0.5, 2.5) * (random() > 0.5 ? 1 : -1),
      c: random() > 0.5 ? color(0, 255, 255) : color(255, 50, 100),
    });
  }

  generateWorld();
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

function generateWorld() {
  // Estrelas
  for (let i = 0; i < 100; i++) {
    stars.push({
      x: random(W),
      y: random(H / 2),
      size: random(1, 2),
      speed: random(0.01, 0.05),
    });
  }

  // Prédios no fundo (ULTRA DETALHADOS E COLORIDOS)
  let x = 0;
  while (x < W) {
    let w = random(18, 50);
    let h = random(70, 160);
    let windows = [];
    let LEDs = [];
    let by = H - h - 40;

    // Muitos mais Janelas no fundo
    if (random() > 0.05) {
      // Quase todos têm janelas
      for (let wy = by + 10; wy < H - 50; wy += 6) {
        if (random() > 0.4) {
          windows.push({
            wx: random(2, w - 4),
            wy: wy,
            col:
              random() > 0.9
                ? [255, 100, 100]
                : [random(100, 200), random(100, 200), 255],
          });
        }
      }
    }

    // LEDs Coloridos no fundo
    if (random() > 0.3) {
      for (let i = 0; i < random(1, 3); i++) {
        LEDs.push({
          lx: random(2, w - 6),
          ly: random(by + 10, by + h - 20),
          lw: random() > 0.5 ? random(3, 10) : 1.5,
          lh: random() > 0.5 ? random(10, 30) : 2,
          col: random([
            [0, 255, 255],
            [255, 0, 150],
            [255, 200, 0],
            [0, 255, 100],
          ]),
        });
      }
    }

    bgCity.push({
      x: x,
      w: w,
      h: h,
      windows: windows,
      LEDs: LEDs,
      antenna: random() > 0.4 ? random(10, 30) : 0,
      colorVariant: random(10, 40),
    });
    x += w + random(1, 5);
  }

  // Prédios médios detalhados e coloridos (Ainda mais janelas)
  x = -20;
  while (x < W) {
    let w = random(35, 75);
    let h = random(100, 200);
    let windows = [];
    let neons = [];

    // Janelas coloridas densas
    let winColorPalette = random([
      [100, 220, 255],
      [255, 100, 200],
      [255, 220, 100],
    ]);
    for (let wy = H - h + 10; wy < H - 50; wy += 7) {
      if (random() > 0.2) {
        windows.push({
          wx: random(2, w - 8),
          wy: wy,
          w: random(2, 6),
          col: random() > 0.85 ? [255, 70, 70] : winColorPalette,
        });
      }
    }

    // Letreiros holográficos mais frequentes
    if (random() > 0.4) {
      for (let i = 0; i < random(1, 3); i++) {
        neons.push({
          nx: random(2, w - 12),
          ny: H - h + random(15, 60),
          nw: random(6, 15),
          nh: random(25, 60),
          col: random([
            [0, 255, 255],
            [255, 50, 150],
            [200, 255, 50],
            [255, 100, 0],
          ]),
        });
      }
    }

    midCity.push({
      x: x,
      w: w,
      h: h,
      windows: windows,
      neons: neons,
      antenna: random() > 0.5 ? random(20, 40) : 0,
    });
    x += w + random(10, 25);
  }

  // Reflexos da Água
  for (let y = H - 60; y < H; y += random(2, 4)) {
    for (let i = 0; i < 3; i++) {
      waterReflections.push({
        x: random(W * 0.2, W * 0.8),
        y: y,
        w: random(10, map(y, H - 60, H, 20, 90)),
        offset: random(100),
        speed: random(0.01, 0.04),
      });
    }
  }

  // Carros Voadores
  for (let i = 0; i < 10; i++) {
    flyingCars.push({
      x: random(W),
      y: random(25, 150),
      speed: random() > 0.5 ? random(0.5, 1.8) : random(-1.8, -0.5),
      w: random(3, 7),
    });
  }
}

function draw() {
  background(10, 5, 15);
  drawScene();

  // -- AJUSTE DE ESCALA PARA NÃO CORTAR NADA --
  let s = min(width / W, height / H);
  let drawW = W * s;
  let drawH = H * s;
  let drawX = (width - drawW) / 2;
  let drawY = (height - drawH) / 2;

  image(pg, drawX, drawY, drawW, drawH);
  drawCRT();
}

function drawScene() {
  pg.background(10, 8, 20); // Fundo mais escuro

  // -- CÉU GRADIENTE --
  for (let y = 0; y < H / 2; y++) {
    let lerpC = lerpColor(color(25, 15, 50), color(100, 70, 140), y / (H / 2));
    pg.stroke(lerpC);
    pg.line(0, y, W, y);
  }
  pg.noStroke();

  // -- ESTRELAS E LUA --
  for (let s of stars) {
    let alpha = map(sin(frameCount * s.speed), -1, 1, 30, 255);
    pg.fill(255, alpha);
    pg.rect(s.x, s.y, s.size, s.size);
  }
  pg.fill(220, 240, 255);
  pg.circle(W * 0.75, 50, 16);
  pg.fill(25, 15, 50);
  pg.circle(W * 0.75 - 4, 48, 14);

  // -- CARROS VOADORES --
  for (let c of flyingCars) {
    c.x += c.speed;
    if (c.x > W + 10) c.x = -10;
    if (c.x < -10) c.x = W + 10;
    pg.fill(40, 30, 70);
    pg.rect(c.x, c.y, c.w, 2);
    // Rastro neon pulsante
    let trailAlpha = 150 + sin(frameCount * 0.2 + c.x) * 100;
    pg.fill(
      c.speed > 0 ? [0, 255, 255, trailAlpha] : [255, 50, 150, trailAlpha],
    );
    pg.rect(c.speed > 0 ? c.x - 3 : c.x + c.w + 3, c.y, 2, 1);
  }

  // -- PRÉDIOS DE FUNDO (Coloridos e Cheios de Janelas) --
  for (let b of bgCity) {
    let by = H - b.h - 40;
    pg.fill(30 + b.colorVariant, 20, 70);
    pg.rect(b.x, by, b.w, b.h);

    // Janelas de fundo
    for (let win of b.windows) {
      pg.fill(win.col[0], win.col[1], win.col[2], 120);
      pg.rect(b.x + win.wx, win.wy, 1.5, 1.5);
    }

    // LEDs de fundo
    for (let led of b.LEDs) {
      pg.fill(
        led.col[0],
        led.col[1],
        led.col[2],
        100 + sin(frameCount * 0.1 + b.x) * 50,
      );
      pg.rect(b.x + led.lx, led.ly, led.lw, led.lh);
    }

    // Antena com luz piscante
    if (b.antenna > 0) {
      pg.fill(20, 10, 50);
      pg.rect(b.x + b.w / 2 - 0.5, by - b.antenna, 1, b.antenna);
      if (frameCount % 60 < 20) {
        // Pisca mais rápido
        pg.fill(255, 70, 70);
        pg.rect(b.x + b.w / 2 - 0.5, by - b.antenna - 1, 1.5, 1.5);
      }
    }
  }

  // -- PRÉDIOS MÉDIOS --
  for (let b of midCity) {
    let by = H - b.h - 40;
    pg.fill(20, 15, 50);
    pg.rect(b.x, by, b.w, b.h);

    // Janelas Coloridas Densas
    for (let win of b.windows) {
      pg.fill(
        win.col[0],
        win.col[1],
        win.col[2],
        160 + sin(frameCount * 0.06 + win.wy) * 50,
      );
      pg.rect(b.x + win.wx, win.wy, win.w, 3.5);
    }

    // Letreiros Holográficos Intensos
    for (let n of b.neons) {
      pg.fill(
        n.col[0],
        n.col[1],
        n.col[2],
        100 + sin(frameCount * 0.1 + n.ny) * 70,
      );
      pg.rect(b.x + n.nx, n.ny, n.nw, n.nh);
      // Brilho intenso no centro
      pg.fill(255, 180 + sin(frameCount * 0.2) * 50);
      pg.rect(b.x + n.nx + 1.5, n.ny + 3, n.nw - 3, n.nh - 6);
    }

    // Antenas robustas
    if (b.antenna > 0) {
      pg.fill(15, 10, 40);
      pg.rect(b.x + b.w / 2 - 1, by - b.antenna, 2, b.antenna);
      if (frameCount % 80 < 30) {
        pg.fill(255, 0, 0);
        pg.rect(b.x + b.w / 2 - 1, by - b.antenna - 2, 2.5, 2.5);
      }
    }
  }

  // -- ÁGUA --
  pg.fill(12, 8, 30);
  pg.rect(0, H - 60, W, 60);
  for (let r of waterReflections) {
    let animX = sin(frameCount * r.speed + r.offset) * 15;
    let waterAlpha = map(r.y, H - 60, H, 40, 210);
    // Água reflete as novas cores: rosa, ciano e amarelo
    let waterCol;
    let p = map(r.y, H - 60, H, 0, 1);
    if (p < 0.5)
      waterCol = lerpColor(color(255, 0, 150), color(255, 200, 0), p * 2);
    else
      waterCol = lerpColor(
        color(255, 200, 0),
        color(0, 255, 255),
        (p - 0.5) * 2,
      );

    waterCol.setAlpha(waterAlpha);
    pg.fill(waterCol);
    pg.rect(r.x + animX, r.y, r.w, 1.5);
  }

  // -- PRÉDIO PRIMEIRO PLANO --
  pg.fill(12, 9, 20);
  pg.rect(0, 0, 80, H);
  pg.rect(70, 80, 50, H);

  // Telão Gigante
  pg.fill(0, 200, 220, 25);
  pg.rect(75, 105, 40, 100);
  pg.fill(0, 255, 255);
  pg.rect(80, 110, 30, 90);
  pg.fill(12, 9, 20);
  for (let ty = 115; ty < 195; ty += 6) {
    if (random() > 0.1) pg.rect(83, ty, random(10, 24), 3.5);
  }

  // -- SACADA E APARTAMENTO --
  let balcX = W * 0.6;
  let balcY = H * 0.65;

  pg.fill(8, 6, 15);
  pg.rect(balcX, balcY, W, H);
  pg.rect(balcX, 0, 22, H); // Pilar mais grosso

  // Grade do chão
  pg.fill(18, 12, 25);
  for (let gx = balcX + 30; gx < W; gx += 20)
    pg.rect(gx, balcY, 2.5, H - balcY);
  for (let gy = balcY + 20; gy < H; gy += 15)
    pg.rect(balcX + 22, gy, W - balcX, 2.5);

  // Vidro
  pg.fill(60, 40, 100, 70);
  pg.rect(balcX + 22, balcY + 8, W, H);
  pg.fill(5, 5, 10);
  pg.rect(balcX, balcY, W, 8);

  // Terminal Computador
  let termX = W - 70;
  let termY = balcY - 45;

  pg.stroke(30, 25, 40);
  pg.strokeWeight(2);
  pg.noFill();
  pg.bezier(
    termX + 10,
    termY + 30,
    termX + 20,
    termY + 60,
    termX - 30,
    termY + 40,
    termX - 20,
    H,
  );
  pg.bezier(
    termX + 40,
    termY + 30,
    termX + 50,
    termY + 80,
    termX + 10,
    termY + 60,
    termX + 10,
    H,
  );
  pg.noStroke();

  pg.fill(20, 15, 30);
  pg.rect(termX, termY, 55, 40);
  pg.rect(termX - 5, termY + 40, 65, 10);

  pg.fill(0, 255, 150, 25);
  pg.rect(termX + 2, termY + 2, 51, 36);
  pg.fill(0, 255, 150);
  pg.rect(termX + 5, termY + 5, 45, 30);
  pg.fill(10, 8, 20);
  let codeOffset = (frameCount * 0.4) % 10;
  for (let cy = termY + 8 - codeOffset; cy < termY + 32; cy += 4) {
    if (cy > termY + 5) pg.rect(termX + 8, cy, random(10, 35), 2);
  }
  pg.fill(0, 255, 150, 140);
  for (let bx = termX; bx < termX + 50; bx += 6) pg.rect(bx, termY + 43, 4, 3);

  // -- PERSONAGEM E CIGARRO --
  let charX = balcX + 55;
  let charY = balcY - 80;

  pg.fill(5, 5, 10);
  pg.rect(charX, charY, 22, 26);
  pg.rect(charX + 20, charY + 10, 5, 15);
  pg.rect(charX - 6, charY + 26, 34, 60);

  pg.rect(charX - 10, charY + 32, 10, 18);
  pg.rect(charX - 22, charY + 40, 14, 8);

  // Cigarro robusto
  let cigX = charX - 26;
  let cigY = charY + 42;
  pg.fill(180);
  pg.rect(cigX, cigY, 5, 2.5);

  let pulse = map(sin(frameCount * 0.2), -1, 1, 70, 255);
  pg.fill(255, 60, 40, pulse);
  pg.rect(cigX - 2.5, cigY, 2.5, 2.5);

  // Fumaça densa
  if (frameCount % 5 == 0) {
    smokeParticles.push({ x: cigX - 2.5, y: cigY - 2, alpha: 190, size: 2.5 });
  }

  for (let i = smokeParticles.length - 1; i >= 0; i--) {
    let p = smokeParticles[i];
    p.y -= 0.7;
    p.x += sin(p.y * 0.08) * 1.0 - 0.4;
    p.alpha -= 2.2;
    p.size += 0.1;

    pg.fill(200, 230, 255, p.alpha);
    pg.rect(p.x, p.y, p.size, p.size);
    if (p.alpha <= 0) smokeParticles.splice(i, 1);
  }
}

// -- FILTRO CRT (Pega tudo) --
function drawCRT() {
  stroke(0, 65); // Scanlines
  strokeWeight(2);
  for (let y = 0; y < height; y += 4) {
    line(0, y, width, y);
  }

  // Vinheta
  noFill();
  strokeWeight(6);
  for (let i = 0; i < 180; i++) {
    stroke(0, map(i, 0, 180, 210, 0));
    rect(i, i, width - i * 2, height - i * 2);
  }

  // Ruído
  fill(255, random(4, 9));
  noStroke();
  rect(0, 0, width, height);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
