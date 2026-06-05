let px = 4;
let bgSky, bgMoon, bgGround;

let flocos = [];
let estrelas = [];
let numFlocos = 700;
let numEstrelas = 350;
let palette;

let fogueteY;
let fogueteAtivo = false;
let tempoProximaDecolagem = 120;
let particulasFumaca = [];
let chaoY;

let musica;
let somLigado = false;
let statusAudio = "Carregando música...";

function preload() {
  soundFormats("mp3");
  musica = loadSound(
    "musica.mp3",
    () => {
      statusAudio = "CLIQUE PARA TOCAR A MÚSICA";
    },
    () => {
      musica = loadSound(
        "https://archive.org/download/cyberpunk-edgerunners-i-really-want-to-stay-at-your-house/music.mp3",
        () => {
          statusAudio = "CLIQUE NA TELA PARA TOCAR";
        },
        () => {
          statusAudio = "ERRO DE CONEXÃO COM O ÁUDIO";
        },
      );
    },
  );
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  noSmooth();
  frameRate(60);

  bgSky = createGraphics(windowWidth, windowHeight);
  bgMoon = createGraphics(windowWidth, windowHeight);
  bgGround = createGraphics(windowWidth, windowHeight);

  bgSky.noSmooth();
  bgSky.noStroke();
  bgMoon.noSmooth();
  bgMoon.noStroke();
  bgGround.noSmooth();
  bgGround.noStroke();

  palette = {
    S: color(10, 12, 20),
    P: color(250, 220, 200),
    p: color(210, 175, 155),

    H: color(30, 32, 40),
    h: color(50, 55, 70),
    K: color(75, 80, 100),
    Y: color(255, 240, 50),
    y: color(200, 170, 15),
    j: color(140, 115, 5),
    C: color(0, 245, 255),
    c: color(0, 150, 180),
    D: color(38, 42, 58),
    d: color(60, 70, 95),
    M: color(95, 110, 145),
    A: color(110, 115, 125),

    W: color(255, 255, 255),
    w: color(190, 200, 215),
    g: color(135, 145, 165),
    L: color(160, 255, 225),
    l: color(250, 150, 200),
    u: color(190, 120, 235),
    B: color(20, 22, 30),
    b: color(45, 50, 68),
    v: color(75, 85, 115),
    E: color(255, 64, 128),
  };

  iniciarParticulas();
  renderizarCenario();
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  bgSky.resizeCanvas(windowWidth, windowHeight);
  bgMoon.resizeCanvas(windowWidth, windowHeight);
  bgGround.resizeCanvas(windowWidth, windowHeight);

  flocos = [];
  estrelas = [];
  iniciarParticulas();
  renderizarCenario();
}

function draw() {
  image(bgSky, 0, 0);

  animarEstrelas();

  image(bgMoon, 0, 0);

  gerenciarFoguete();

  image(bgGround, 0, 0);

  animarNeve();

  if (!somLigado) {
    fill(0, 255, 255, 130 + sin(frameCount * 0.1) * 125);
    textAlign(CENTER);
    textSize(11);
    textFont("Courier New");
    text(
      "// CHIP DE ÁUDIO DETECTADO: CLIQUE NA TELA OU NO BOTÃO PARA TOCAR",
      width / 2,
      height - 30,
    );
  }

  desenharBotaoAudio();
}

function desenharBotaoAudio() {
  push();
  textFont("Courier New");
  textSize(11);

  let btnX = width - 170;
  let btnY = 30;
  let btnW = 140;
  let btnH = 32;

  stroke(0, 245, 255, 150);
  strokeWeight(1.5);
  fill(10, 12, 20, 220);
  rect(btnX, btnY, btnW, btnH, 4);

  noStroke();
  textAlign(CENTER, CENTER);
  if (somLigado) {
    if (musica && musica.isPlaying()) {
      fill(0, 245, 255);
      text("[ ⏸ PAUSAR ]", btnX + btnW / 2, btnY + btnH / 2);
    } else {
      fill(255, 240, 50);
      text("[ ▶ TOCAR ]", btnX + btnW / 2, btnY + btnH / 2);
    }
  } else {
    fill(140, 145, 160);
    text("[ 🔇 LIGAR ÁUDIO ]", btnX + btnW / 2, btnY + btnH / 2);
  }
  pop();
}

function mousePressed() {
  let btnX = width - 170;
  let btnY = 30;
  let btnW = 140;
  let btnH = 32;

  if (
    mouseX >= btnX &&
    mouseX <= btnX + btnW &&
    mouseY >= btnY &&
    mouseY <= btnY + btnH
  ) {
    if (!somLigado && musica && musica.isLoaded()) {
      musica.loop();
      musica.setVolume(0.35);
      somLigado = true;
    } else if (somLigado && musica) {
      if (musica.isPlaying()) {
        musica.pause();
      } else {
        musica.loop();
      }
    }
  } else {
    if (!somLigado && musica && musica.isLoaded()) {
      musica.loop();
      musica.setVolume(0.35);
      somLigado = true;
    }
  }
}

function gerenciarFoguete() {
  let centroX = width / 2;

  if (!fogueteAtivo) {
    tempoProximaDecolagem--;
    if (tempoProximaDecolagem <= 0) {
      fogueteAtivo = true;
      fogueteY = chaoY + 140;
    }
  } else {
    fogueteY -= 1.25;

    if (fogueteY > -200 && frameCount % 2 === 0) {
      particulasFumaca.push({
        x: centroX + random(-18, 18),
        y: fogueteY + 80,
        tam: random(12, 26),
        opacidade: 240,
        vx: random(-0.3, 0.3),
      });
    }

    if (fogueteY < -250) {
      fogueteAtivo = false;
      tempoProximaDecolagem = random(500, 800);
    }

    noStroke();

    fill(100, 105, 120);
    rect(centroX - 22, fogueteY + 35, 7, 45, 3);
    rect(centroX + 15, fogueteY + 35, 7, 45, 3);
    fill(140, 145, 160);
    rect(centroX - 20, fogueteY + 35, 3, 45);
    rect(centroX + 15, fogueteY + 35, 3, 45);

    fill(180, 60, 60);
    triangle(
      centroX - 22,
      fogueteY + 35,
      centroX - 15,
      fogueteY + 35,
      centroX - 18,
      fogueteY + 23,
    );
    triangle(
      centroX + 15,
      fogueteY + 35,
      centroX + 22,
      fogueteY + 35,
      centroX + 18,
      fogueteY + 23,
    );

    fill(225, 230, 240);
    rect(centroX - 14, fogueteY, 28, 80, 4);
    fill(170, 175, 190);
    rect(centroX + 4, fogueteY, 10, 80, 0, 4, 4, 0);

    fill(30, 35, 45);
    rect(centroX - 14, fogueteY + 50, 28, 6);

    fill(255);
    triangle(
      centroX - 14,
      fogueteY,
      centroX + 14,
      fogueteY,
      centroX,
      fogueteY - 45,
    );
    fill(200, 205, 220);
    triangle(centroX, fogueteY, centroX + 14, fogueteY, centroX, fogueteY - 45);

    fill(190, 40, 40);
    triangle(
      centroX - 22,
      fogueteY + 60,
      centroX - 22,
      fogueteY + 80,
      centroX - 34,
      fogueteY + 80,
    );
    triangle(
      centroX + 22,
      fogueteY + 60,
      centroX + 22,
      fogueteY + 80,
      centroX + 34,
      fogueteY + 80,
    );

    fill(0, 210, 255);
    circle(centroX, fogueteY + 12, 7);
    circle(centroX, fogueteY + 28, 7);

    let flutuarFogo = random(0, 18);
    fill(255, 255, 240);
    triangle(
      centroX - 11,
      fogueteY + 80,
      centroX + 11,
      fogueteY + 80,
      centroX,
      fogueteY + 115 + flutuarFogo,
    );
    fill(255, 130, 0, 230);
    triangle(
      centroX - 9,
      fogueteY + 80,
      centroX + 9,
      fogueteY + 80,
      centroX,
      fogueteY + 135 + flutuarFogo,
    );

    fill(255, 190, 30, 240);
    triangle(
      centroX - 21,
      fogueteY + 80,
      centroX - 16,
      fogueteY + 80,
      centroX - 18.5,
      fogueteY + 100 + random(0, 8),
    );
    triangle(
      centroX + 16,
      fogueteY + 80,
      centroX + 21,
      fogueteY + 80,
      centroX + 18.5,
      fogueteY + 100 + random(0, 8),
    );
  }

  for (let i = particulasFumaca.length - 1; i >= 0; i--) {
    let p = particulasFumaca[i];
    p.y += 0.2;
    p.x += p.vx;
    p.opacidade -= 0.9;
    p.tam += 0.25;

    fill(215, 220, 225, p.opacidade);
    ellipse(p.x, p.y, p.tam, p.tam);

    if (p.opacidade <= 0) particulasFumaca.splice(i, 1);
  }
}

function iniciarParticulas() {
  for (let i = 0; i < numFlocos; i++) {
    let z = random(0.4, 3.0);
    flocos.push({
      x: random(width),
      y: random(-height, height),
      z: z,
      tamanho: z > 2.2 ? 2.5 : 1.2,
      velY: z * 0.9,
      vento: random(200),
    });
  }
  for (let i = 0; i < numEstrelas; i++) {
    estrelas.push({
      x: floor(random(width / px)) * px,
      y: floor(random(height / px)) * px,
      brilho: random(15, 255),
      vel: random(0.4, 2.5),
      subindo: random() > 0.5,
    });
  }
}

function animarNeve() {
  noStroke();
  let t = millis() * 0.0008;
  for (let f of flocos) {
    f.y += f.velY;
    f.x += sin(t + f.vento) * (0.25 * f.z);
    if (f.y > height) {
      f.y = random(-50, -10);
      f.x = random(width);
    }
    fill(240, 250, 255, map(f.z, 0.4, 3.0, 40, 240));
    rect(f.x, f.y, f.tamanho * (px / 2), f.tamanho * (px / 2));
  }
}

function animarEstrelas() {
  noStroke();
  for (let e of estrelas) {
    if (e.subindo) {
      e.brilho += e.vel;
      if (e.brilho > 255) e.subindo = false;
    } else {
      e.brilho -= e.vel;
      if (e.brilho < 20) e.subindo = true;
    }
    fill(255, 255, 255, e.brilho);
    rect(e.x, e.y, px, px);
  }
}

function renderizarCenario() {
  bgSky.clear();
  bgMoon.clear();
  bgGround.clear();

  for (let y = 0; y < height; y += px) {
    bgSky.fill(lerpColor(color(3, 4, 8), color(12, 14, 26), y / height));
    bgSky.rect(0, y, width, px);
  }

  let cx = width / 2;
  let cy = 0;

  for (let r = 850; r > 300; r -= 25) {
    bgMoon.fill(150, 215, 255, map(r, 850, 300, 0, 16));
    bgMoon.ellipse(cx, cy, r, r);
  }

  bgMoon.noiseDetail(7, 0.52);
  let rGrid = 165;
  for (let x = -rGrid; x <= rGrid; x++) {
    for (let y = 0; y <= rGrid; y++) {
      if (x * x + y * y <= rGrid * rGrid) {
        let n = noise((x + 2000) * 0.032, (y + 2000) * 0.032);
        let borda = map(sqrt(x * x + y * y), rGrid - 25, rGrid, 1, 0.35, true);

        if (n > 0.62) bgMoon.fill(85 * borda, 105 * borda, 130 * borda);
        else if (n > 0.5) bgMoon.fill(120 * borda, 145 * borda, 170 * borda);
        else if (n > 0.38) bgMoon.fill(175 * borda, 200 * borda, 220 * borda);
        else bgMoon.fill(235 * borda, 245 * borda, 255 * borda);

        bgMoon.rect(cx + x * px, cy + y * px, px, px);
      }
    }
  }

  let gridW = ceil(width / px);
  let gridH = ceil(height / px);
  let chaoGridY = gridH - 32;
  chaoY = chaoGridY * px;

  bgGround.fill(0, 180, 255, 55);
  bgGround.rect(0, chaoY - px, width, px * 5);
  bgGround.fill(12, 14, 22);
  bgGround.rect(0, chaoY, width, height - chaoY);

  for (let i = 0; i < gridW * 6; i++) {
    bgGround.fill(random() > 0.72 ? color(40, 80, 120) : color(8, 24, 40));
    bgGround.rect(
      floor(random(gridW)) * px,
      floor(random(chaoGridY, gridH)) * px,
      px,
      px,
    );
  }

  let dx = floor(gridW / 2) - 45;
  let dy = chaoGridY - 42;

  desenharPixelStr(
    bgGround,
    dx + 11,
    dy + 0,
    "hhhhh",
    dx + 10,
    dy + 1,
    "hHHHHHh",
    dx + 9,
    dy + 2,
    "hHHHHHHHh",
    dx + 8,
    dy + 3,
    "hHHHHHHHHHh",
  );
  desenharPixelStr(
    bgGround,
    dx + 8,
    dy + 4,
    "hKkHHHHkKhh",
    dx + 9,
    dy + 5,
    "hHHHHHHHh",
    dx + 10,
    dy + 6,
    "hHHHHHh",
    dx + 11,
    dy + 7,
    "PPPPPP",
  );
  desenharPixelStr(
    bgGround,
    dx + 10,
    dy + 8,
    "pPPpPPPPp",
    dx + 9,
    dy + 9,
    "yccCCCCCCccy",
    dx + 8,
    dy + 10,
    "yycCCCCCCCCcyy",
    dx + 8,
    dy + 11,
    "YyycCCCCCCcyyY",
  );
  desenharPixelStr(
    bgGround,
    dx + 1,
    dy + 12,
    "YYYYYYYYYSSssssSSYYYYYYYYY",
    dx + 0,
    dy + 13,
    "YYYYYYYYYSSAAAAAASSYYYYYYYYY",
    dx + 0,
    dy + 14,
    "YyyyYYYYyySSAAAAAASSyyYYYYyyyyY",
    dx + 1,
    dy + 15,
    "yyjjYYYYyyySSpPPPPpSSyyyYYYYjjyy",
  );
  desenharPixelStr(
    bgGround,
    dx + 2,
    dy + 16,
    "yjjjYyyySSS  AA  SSSyyyYjjjy",
    dx + 2,
    dy + 17,
    "yjjjYyyjjSS   AA   SSjjyyYSjjy",
    dx + 3,
    dy + 18,
    "jSSYyjjjSS   AA   SSjjjyYSSj",
    dx + 5,
    dy + 19,
    "yjjjSSSSSSSSSSSSjjjy",
  );
  desenharPixelStr(
    bgGround,
    dx + 5,
    dy + 20,
    "yjjjjjjjjjjjjjjjjjjy",
    dx + 6,
    dy + 21,
    "jjjjjjjjjjjjjjjj",
    dx + 6,
    dy + 22,
    "MMddDDDDDDDDddMM",
    dx + 5,
    dy + 23,
    "MMMdddDDDDDDDDdddMMM",
  );
  desenharPixelStr(
    bgGround,
    dx + 5,
    dy + 24,
    "MMMdddDDDDDDDDdddMMM",
    dx + 4,
    dy + 25,
    "MMMMddddDDDDDDDDddddMMMM",
    dx + 4,
    dy + 26,
    "MMMddddd      dddddMMM",
    dx + 4,
    dy + 27,
    "MMdddddd      ddddddMM",
  );
  desenharPixelStr(
    bgGround,
    dx + 3,
    dy + 28,
    "MMMdddddd      ddddddMMM",
    dx + 3,
    dy + 29,
    "MMddddddd      dddddddMM",
    dx + 3,
    dy + 30,
    "MMddddddd      dddddddMM",
    dx + 3,
    dy + 31,
    "MMddddddd      dddddddMM",
  );
  desenharPixelStr(
    bgGround,
    dx + 3,
    dy + 32,
    "MMddddddd      dddddddMM",
    dx + 3,
    dy + 33,
    "MMddddddd      dddddddMM",
    dx + 3,
    dy + 34,
    "md  dd D        D dd  dm",
    dx + 3,
    dy + 35,
    "md  dd D        D dd  dm",
  );
  desenharPixelStr(
    bgGround,
    dx + 3,
    dy + 36,
    "md  dd D        D dd  dm",
    dx + 3,
    dy + 37,
    "md  dd D        D dd  dm",
    dx + 2,
    dy + 38,
    "SSSSS            SSSSS",
    dx + 1,
    dy + 39,
    "SSSSSSS          SSSSSSS",
  );
  desenharPixelStr(
    bgGround,
    dx + 1,
    dy + 40,
    "WWWWSSSS        WWWWSSSS",
    dx + 1,
    dy + 41,
    "WWWWSSSS        WWWWSSSS",
  );

  let lx = floor(gridW / 2) + 18;
  let ly = chaoGridY - 42;

  desenharPixelStr(
    bgGround,
    lx + 8,
    ly + 0,
    "LLLLuuuu",
    lx + 6,
    ly + 1,
    "LLLLLLuuuuulll",
    lx + 5,
    ly + 2,
    "LLLLLLLLuuuuullll",
    lx + 4,
    ly + 3,
    "LLLLLLLLLuuuuulllll",
  );
  desenharPixelStr(
    bgGround,
    lx + 4,
    ly + 4,
    "LLLLLLLLluuuuulllll",
    lx + 5,
    ly + 5,
    "LLLLLLLuuuuullll",
    lx + 6,
    ly + 6,
    "LLLLLLuuuuulll",
    lx + 8,
    ly + 7,
    "PPPPPP",
  );
  desenharPixelStr(
    bgGround,
    lx + 7,
    ly + 8,
    "pPPPPPPp",
    lx + 6,
    ly + 9,
    "WWWWWWWWWWWW",
    lx + 5,
    ly + 10,
    "WWWWWWWWWWWWWW",
    lx + 4,
    ly + 11,
    "WWWWwBBBBBBBBwWWWW",
  );
  desenharPixelStr(
    bgGround,
    lx + 3,
    ly + 12,
    "WWWWwBBBBBBBBBBwWWWW",
    lx + 3,
    ly + 13,
    "WWWwwBBBBBBBBBBwwWWW",
    lx + 3,
    ly + 14,
    "WWWwwBBEEEEEEBBwwWWW",
    lx + 4,
    ly + 15,
    "WWwwBBEEEEEEBBwwWW",
  );
  desenharPixelStr(
    bgGround,
    lx + 4,
    ly + 16,
    "WWwwBBEEEEEEBBwwWW",
    lx + 5,
    ly + 17,
    "WwwBBBBBBBBBBwwW",
    lx + 6,
    ly + 18,
    "wwBBBBBBBBBBww",
    lx + 6,
    ly + 19,
    "wBBBBBBBBBBw",
  );
  desenharPixelStr(
    bgGround,
    lx + 6,
    ly + 20,
    "BBBBBBBBBBBB",
    lx + 5,
    ly + 21,
    "bbBBBBBBBBBBbb",
    lx + 4,
    ly + 22,
    "bbbBBBBBBBBBBbbb",
    lx + 4,
    ly + 23,
    "vvvbbBBBBBBbbvvv",
  );
  desenharPixelStr(
    bgGround,
    lx + 4,
    ly + 24,
    "vvvvbb      bbvvvv",
    lx + 4,
    ly + 25,
    "vvvvbb      bbvvvv",
    lx + 5,
    ly + 26,
    "vvvbb      bbvvv",
    lx + 5,
    ly + 27,
    "vvvbb      bbvvv",
  );
  desenharPixelStr(
    bgGround,
    lx + 5,
    ly + 28,
    "vvvbb      bbvvv",
    lx + 5,
    ly + 29,
    "vvbb        bbvv",
    lx + 5,
    ly + 30,
    "vvbb        bbvv",
    lx + 5,
    ly + 31,
    "vvbb        bbvv",
  );
  desenharPixelStr(
    bgGround,
    lx + 5,
    ly + 32,
    "v b          b v",
    lx + 5,
    ly + 33,
    "v b          b v",
    lx + 5,
    ly + 34,
    "v b          b v",
    lx + 5,
    ly + 35,
    "v b          b v",
  );
  desenharPixelStr(
    bgGround,
    lx + 5,
    ly + 36,
    "v b          b v",
    lx + 5,
    ly + 37,
    "v b          b v",
    lx + 4,
    ly + 38,
    "SS SS        SS SS",
    lx + 3,
    ly + 39,
    "SSSSSS      SSSSSS",
  );
  desenharPixelStr(
    bgGround,
    lx + 3,
    ly + 40,
    "SSSSSS      SSSSSS",
    lx + 3,
    ly + 41,
    "SSSSSS      SSSSSS",
  );
}

function desenharPixelStr(
  buffer,
  x1,
  y1,
  str1,
  x2,
  y2,
  str2,
  x3,
  y3,
  str3,
  x4,
  y4,
  str4,
) {
  let args = arguments;
  for (let i = 1; i < args.length; i += 3) {
    let cx = args[i];
    let cy = args[i + 1];
    let txt = args[i + 2];
    if (txt === undefined) continue;

    for (let c = 0; c < txt.length; c++) {
      let char = txt.charAt(c);
      let cor = palette[char];
      if (cor) {
        buffer.fill(cor);
        buffer.rect(cx * px + c * px, cy * px, px + 0.35, px + 0.35);
      }
    }
  }
}
