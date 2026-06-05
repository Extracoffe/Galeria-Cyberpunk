let pg;
let H = 340;
let W;
let rain = [];
let cars = [];
let people = [];
let flyingCars = [];
let roadOffset = 0;

let ambience;
let btnMusic;

function preload() {
  ambience = loadSound("ambience.mp3");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  W = Math.floor(H * (windowWidth / windowHeight));

  pg = createGraphics(W, H);
  pg.noSmooth();
  noSmooth();

  btnMusic = createButton("▶ PLAY AMBIENCE");
  btnMusic.position(20, 20);
  btnMusic.style("background-color", "#ff0055");
  btnMusic.style("color", "#ffffff");
  btnMusic.style("border", "2px solid #ff0055");
  btnMusic.style("border-radius", "4px");
  btnMusic.style("padding", "10px 15px");
  btnMusic.style("font-family", "Courier New, monospace");
  btnMusic.style("font-weight", "bold");
  btnMusic.style("cursor", "pointer");
  btnMusic.style("box-shadow", "0 0 15px #ff0055");
  btnMusic.style("text-shadow", "0 0 5px #ffffff");
  btnMusic.mousePressed(toggleMusic);

  for (let i = 0; i < 350; i++) rain.push(new RainDrop());

  for (let i = 0; i < 40; i++) cars.push(new Car(i % 2, random(1)));

  for (let i = 0; i < 20; i++) {
    let side = i % 2 === 0 ? -1 : 1;
    let dir = i % 4 < 2 ? 1 : -1;
    people.push(new Person(side, dir, random(1)));
  }

  for (let i = 0; i < 25; i++) flyingCars.push(new FlyingCar());
}

function toggleMusic() {
  if (ambience.isPlaying()) {
    ambience.pause();
    btnMusic.html("▶ PLAY AMBIENCE");
    btnMusic.style("background-color", "#222");
    btnMusic.style("box-shadow", "none");
  } else {
    ambience.loop();
    btnMusic.html("⏸ PAUSE AMBIENCE");
    btnMusic.style("background-color", "#ff0055");
    btnMusic.style("box-shadow", "0 0 15px #ff0055");
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  W = Math.floor(H * (windowWidth / windowHeight));
  pg = createGraphics(W, H);
  pg.noSmooth();
}

function draw() {
  let prlx = mouseX / width - 0.5;
  let vx = W / 2;
  let vy = H * 0.65;

  roadOffset += 0.025;
  if (roadOffset > 1) roadOffset -= 1;

  pg.background(5, 3, 12);

  for (let fc of flyingCars) fc.update();

  pg.push();
  pg.translate(prlx * -5, 0);
  randomSeed(100);
  drawFarCity(vx, vy);
  pg.pop();

  drawAtmosphere(vy);

  for (let fc of flyingCars) if (fc.z < 1.5) fc.draw(pg, prlx);

  pg.push();
  pg.translate(prlx * -20, 0);
  randomSeed(200);
  drawMidCity(vx, vy);
  pg.pop();

  for (let fc of flyingCars) if (fc.z >= 1.5 && fc.z < 3.0) fc.draw(pg, prlx);

  pg.push();
  pg.translate(prlx * -50, 0);
  randomSeed(300);

  drawStreetAndSidewalks(vx, vy);
  drawSidewalkDetails(vx, vy);
  drawForegroundBuildings(vx, vy);

  drawAndMoveCars(vx, vy);
  drawAndMovePeople(vx, vy);
  pg.pop();

  for (let fc of flyingCars) if (fc.z >= 3.0) fc.draw(pg, prlx);

  pg.push();
  pg.translate(prlx * -80, 0);
  randomSeed(400);
  drawCables(vx, vy);
  pg.pop();

  for (let drop of rain) {
    drop.fall();
    drop.show(pg, prlx);
  }

  image(pg, 0, 0, width, height);
}

function drawFarCity(vx, vy) {
  for (let i = 0; i < 25; i++) {
    let bw = random(30, 100);
    let bh = random(150, 320);
    let bx = random(-200, W + 200);
    pg.fill(12, 14, 28);
    pg.rect(bx, vy - bh, bw, bh);
    if (random() > 0.5) {
      pg.fill(0);
      pg.rect(bx + bw / 2, vy - bh - 30, 2, 30);
      pg.fill(random() > 0.5 ? color(255, 0, 0) : color(0, 255, 255));
      pg.rect(bx + bw / 2, vy - bh - 30, 2, 2);
    }
    drawWindowGrid(
      bx + 4,
      vy - bh + 20,
      bw - 8,
      bh - 30,
      0.1,
      color(100, 130, 255, 90),
    );
  }
}

function drawAtmosphere(vy) {
  pg.noStroke();
  for (let y = vy - 150; y < vy; y += 3) {
    let alpha = map(y, vy - 150, vy, 0, 200);
    pg.fill(130, 20, 220, alpha);
    pg.rect(0, y, W, 3);
  }
}

function drawMidCity(vx, vy) {
  for (let i = 0; i < 18; i++) {
    let bw = random(50, 120);
    let bh = random(120, 250);
    let bx = random(-200, W + 200);
    pg.fill(8, 6, 16);
    pg.rect(bx, vy - bh, bw, bh);
    drawGreebles(bx, vy - bh, bw, bh, 50);

    if (random() > 0.6) {
      let c = random([
        color(0, 255, 200),
        color(255, 50, 150),
        color(255, 200, 0),
      ]);
      c.setAlpha(60);
      pg.fill(c);
      pg.rect(bx - 10, vy - bh + 30, 15, random(50, 120));
      c.setAlpha(255);
      pg.fill(c);
      pg.rect(bx - 5, vy - bh + 32, 6, random(46, 116));
    }
    drawWindowGrid(
      bx + 5,
      vy - bh + 10,
      bw - 10,
      bh - 20,
      0.2,
      color(255, 220, 100, 180),
    );
  }
}

function drawStreetAndSidewalks(vx, vy) {
  pg.noStroke();
  let pL = vx - 150;
  let pR = vx + 150;
  let rL = vx - 90;
  let rR = vx + 90;

  pg.fill(18, 14, 25);
  pg.quad(vx - 20, vy, vx - 5, vy, rL, H + 50, pL - 100, H + 50);
  pg.fill(18, 14, 25);
  pg.quad(vx + 5, vy, vx + 20, vy, pR + 100, H + 50, rR, H + 50);
  pg.fill(6, 4, 10);
  pg.quad(vx - 5, vy, vx + 5, vy, rR, H + 50, rL, H + 50);

  pg.fill(150, 150, 180, 150);
  for (let i = 0; i < 15; i++) {
    let z1 = ((i + roadOffset) % 15) / 15;
    let z2 = ((i + roadOffset + 0.5) % 15) / 15;
    if (z1 > z2) continue;
    let y1 = lerp(vy, H + 50, z1 * z1);
    let y2 = lerp(vy, H + 50, z2 * z2);
    let w1 = lerp(0.5, 4, z1);
    let w2 = lerp(0.5, 4, z2);
    pg.quad(vx - w1 / 2, y1, vx + w1 / 2, y1, vx + w2 / 2, y2, vx - w2 / 2, y2);
  }

  for (let y = vy; y < H; y += 4) {
    let rw = map(y, vy, H, 10, 180);
    let alpha = map(y, vy, H, 10, 150);
    pg.fill(255, 0, 150, alpha);
    pg.rect(vx - rw * 0.4, y, rw * 0.2, 2);
    pg.fill(0, 255, 255, alpha);
    pg.rect(vx + rw * 0.2, y, rw * 0.3, 2);
  }
}

function drawSidewalkDetails(vx, vy) {
  for (let i = 1; i < 8; i++) {
    let z = i / 8;
    let pZ = z * z;
    let cy = lerp(vy, H + 20, pZ);
    let scale = lerp(0.2, 3, pZ);

    let pathW = lerp(15, 260, pZ);
    let leftPathCenter = vx - pathW * 0.4;
    let rightPathCenter = vx + pathW * 0.4;

    if (i % 2 === 0) {
      pg.fill(5, 5, 10);
      pg.rect(
        leftPathCenter - 2 * scale,
        cy - 30 * scale,
        2 * scale,
        30 * scale,
      );
      pg.rect(
        rightPathCenter + 2 * scale,
        cy - 30 * scale,
        2 * scale,
        30 * scale,
      );
      pg.fill(255, 200, 100);
      pg.circle(leftPathCenter - 1 * scale, cy - 30 * scale, 4 * scale);
      pg.circle(rightPathCenter + 3 * scale, cy - 30 * scale, 4 * scale);
      pg.fill(255, 200, 100, 50);
      pg.circle(leftPathCenter - 1 * scale, cy - 30 * scale, 15 * scale);
      pg.circle(rightPathCenter + 3 * scale, cy - 30 * scale, 15 * scale);
    }

    if (i % 3 === 0) {
      let vmH = 10 * scale;
      let vmW = 6 * scale;
      pg.fill(20, 15, 30);
      pg.rect(leftPathCenter - 10 * scale, cy - vmH, vmW, vmH);
      pg.fill(255, 255, 0);
      pg.rect(
        leftPathCenter - 9 * scale,
        cy - vmH + 1 * scale,
        vmW - 2 * scale,
        vmH / 2,
      );
      pg.fill(20, 15, 30);
      pg.rect(rightPathCenter + 8 * scale, cy - vmH, vmW, vmH);
      pg.fill(0, 255, 255);
      pg.rect(
        rightPathCenter + 9 * scale,
        cy - vmH + 1 * scale,
        vmW - 2 * scale,
        vmH / 2,
      );
    }
  }
}

function drawForegroundBuildings(vx, vy) {
  let bL = vx - 130;
  let bR = vx + 130;
  pg.fill(8, 6, 12);
  pg.rect(-300, -100, bL + 300, H + 200);
  pg.fill(12, 9, 16);
  pg.rect(bL, -100, 40, H + 200);
  drawGreebles(-100, -50, bL + 120, H, 250);
  drawNeonBox(bL - 80, vy - 120, 60, 50, color(255, 150, 0), "R");
  drawVerticalNeon(bL - 20, vy + 40, 12, 60, color(0, 255, 100));

  pg.fill(8, 6, 12);
  pg.rect(bR, -100, W, H + 200);
  pg.fill(10, 8, 14);
  pg.rect(bR - 40, -100, 40, H + 200);
  drawGreebles(bR - 40, -50, 300, H, 250);
  drawVerticalNeon(bR + 20, vy - 180, 25, 120, color(255, 0, 150));
  drawVerticalNeon(bR + 60, vy - 80, 15, 70, color(0, 200, 255));
}

function drawCables(vx, vy) {
  pg.noFill();
  pg.stroke(2);
  pg.strokeWeight(1);
  let le = vx - 220;
  let re = vx + 220;
  pg.bezier(le, 10, vx, 90, re, 60, re + 100, -20);
  pg.bezier(le - 50, 50, vx, 150, re + 50, 130, re + 150, 30);
  pg.bezier(le + 20, 200, vx, 230, re - 20, 220, re + 80, 170);
  pg.noStroke();
}

class FlyingCar {
  constructor() {
    this.spawn();
    this.x = random(-W, W * 2);
  }
  spawn() {
    this.y = random(10, H * 0.5);
    this.z = random(0.5, 4.5);
    this.dir = random() > 0.5 ? 1 : -1;
    this.speed = random(0.5, 1.5) * this.dir * this.z;
    this.x = this.dir === 1 ? -W - random(200) : W * 2 + random(200);
    this.col = random([
      color(0, 255, 255),
      color(255, 50, 150),
      color(255, 200, 0),
    ]);
  }
  update() {
    this.x += this.speed;
    if (this.dir === 1 && this.x > W * 2 + 300) this.spawn();
    if (this.dir === -1 && this.x < -W - 300) this.spawn();
  }
  draw(pg, prlx) {
    let px = this.x - prlx * 15 * this.z;
    let w = 12 * this.z;
    let h = 3 * this.z;

    pg.fill(this.col);
    if (this.dir === 1) pg.rect(px - w / 2, this.y + 1, w, h - 2);
    else pg.rect(px + w, this.y + 1, w, h - 2);

    pg.fill(15, 20, 30);
    pg.rect(px, this.y, w, h);
    pg.fill(200, 255, 255, 180);
    if (this.dir === 1) pg.rect(px + w * 0.6, this.y - 1, w * 0.3, 2);
    else pg.rect(px + w * 0.1, this.y - 1, w * 0.3, 2);
  }
}

class Car {
  constructor(lane, startZ) {
    this.lane = lane;
    this.spawn(startZ);
  }
  spawn(startZ) {
    if (startZ !== undefined) {
      this.z = startZ;
    } else {
      this.z = this.lane === 0 ? 0 : 1;
      if (this.lane === 0) this.z -= random(0, 0.3);
      else this.z += random(0, 0.3);
    }
    this.speed = this.lane === 0 ? random(0.003, 0.006) : -random(0.003, 0.006);
    this.color = random([color(30), color(70, 20, 20), color(20, 40, 70)]);
  }
  update() {
    this.z += this.speed;
    if (this.lane === 0 && this.z > 1.2) this.spawn();
    if (this.lane === 1 && this.z < -0.2) this.spawn();
  }
  draw(pg, vx, vy) {
    if (this.z <= 0 || this.z >= 1) return;
    let pZ = this.z * this.z;
    let cy = lerp(vy, H + 50, pZ);
    let carW = lerp(3, 80, pZ);
    let carH = carW * 0.4;
    let roadW = lerp(10, 190, pZ);
    let cx = this.lane === 0 ? vx - roadW * 0.25 : vx + roadW * 0.25;

    pg.fill(0, 150);
    pg.rect(cx - carW / 2, cy, carW, carH * 0.3);
    pg.fill(this.color);
    pg.rect(cx - carW / 2, cy - carH, carW, carH);
    pg.fill(10);
    pg.rect(cx - carW * 0.35, cy - carH * 1.6, carW * 0.7, carH * 0.6);

    let lightW = carW * 0.25;
    let lightH = carH * 0.3;
    if (this.lane === 0) {
      pg.fill(220, 255, 255);
      pg.rect(cx - carW * 0.45, cy - carH * 0.7, lightW, lightH);
      pg.rect(cx + carW * 0.2, cy - carH * 0.7, lightW, lightH);
      pg.fill(200, 255, 255, 100);
      pg.rect(cx - carW * 0.45, cy + 2, lightW, carH * 1.5);
      pg.rect(cx + carW * 0.2, cy + 2, lightW, carH * 1.5);
    } else {
      pg.fill(255, 20, 50);
      pg.rect(cx - carW * 0.45, cy - carH * 0.7, lightW, lightH);
      pg.rect(cx + carW * 0.2, cy - carH * 0.7, lightW, lightH);
      pg.fill(255, 20, 50, 100);
      pg.rect(cx - carW * 0.45, cy + 2, lightW, carH * 1.5);
      pg.rect(cx + carW * 0.2, cy + 2, lightW, carH * 1.5);
    }
  }
}

class Person {
  constructor(side, dir, startZ) {
    this.side = side;
    this.dir = dir;
    this.hasUmbrella = random() > 0.4;
    this.spawn(startZ);
  }
  spawn(startZ) {
    if (startZ !== undefined) this.z = startZ;
    else {
      this.z = this.dir === 1 ? 0 : 1;
      if (this.dir === 1) this.z -= random(0, 0.3);
      else this.z += random(0, 0.3);
    }
    this.speed = random(0.001, 0.003) * this.dir;
  }
  update() {
    this.z += this.speed;
    if (this.dir === 1 && this.z > 1.2) this.spawn();
    if (this.dir === -1 && this.z < -0.2) this.spawn();
  }
  draw(pg, vx, vy) {
    if (this.z <= 0 || this.z >= 1) return;
    let pZ = this.z * this.z;
    let cy = lerp(vy, H + 50, pZ);
    let sh = lerp(3, 40, pZ);
    let sw = sh * 0.35;
    let pathW = lerp(15, 260, pZ);
    let cx = this.side === -1 ? vx - pathW * 0.45 : vx + pathW * 0.45;
    let bob = sin(millis() * 0.01 * abs(this.speed * 1000)) * (sh * 0.08);

    pg.fill(2, 0, 5);
    pg.rect(cx - sw / 2, cy - sh + bob, sw, sh);
    if (this.hasUmbrella) {
      pg.fill(5, 5, 10);
      pg.arc(cx, cy - sh + bob - sh * 0.1, sh * 1.2, sh * 0.5, PI, 0);
      pg.rect(cx - 0.5, cy - sh + bob, 1, sh * 0.4);
    }
  }
}

function drawAndMoveCars(vx, vy) {
  cars.sort((a, b) => a.z - b.z);
  for (let car of cars) {
    car.update();
    car.draw(pg, vx, vy);
  }
}
function drawAndMovePeople(vx, vy) {
  people.sort((a, b) => a.z - b.z);
  for (let p of people) {
    p.update();
    p.draw(pg, vx, vy);
  }
}

function drawGreebles(x, y, w, h, amount) {
  for (let i = 0; i < amount; i++) {
    let gx = x + random(w - 5);
    let gy = y + random(h - 5);
    let gw = random(2, 15);
    let gh = random(2, 15);
    pg.fill(random(10, 30), random(10, 25), random(15, 35));
    pg.rect(gx, gy, gw, gh);
    pg.fill(0, 150);
    pg.rect(gx, gy + gh - 1, gw, 1);
    if (random() < 0.25) {
      let led = random([
        color(255, 0, 100),
        color(0, 255, 255),
        color(200, 255, 0),
      ]);
      pg.fill(led);
      pg.rect(gx + 1, gy + 1, random(1, 3), random(1, 3));
    }
  }
}

function drawWindowGrid(x, y, w, h, chance, col) {
  let cols = w / 6;
  let rows = h / 8;
  pg.fill(col);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (random() < chance) pg.rect(x + c * 6, y + r * 8, 4, 5);
    }
  }
}

function drawNeonBox(x, y, w, h, col, textChar) {
  col.setAlpha(60);
  pg.fill(col);
  pg.rect(x - 8, y - 8, w + 16, h + 16);
  col.setAlpha(150);
  pg.fill(col);
  pg.rect(x - 3, y - 3, w + 6, h + 6);
  col.setAlpha(255);
  pg.fill(col);
  pg.rect(x, y, w, h);
  pg.fill(255, 220, 180);
  pg.rect(x + 4, y + 4, w - 8, h - 8);
  pg.fill(255, 255, 0);
  let px = x + w * 0.3;
  let py = y + h * 0.25;
  pg.rect(px, py, 18, 6);
  pg.rect(px, py, 6, 28);
  pg.rect(px + 18, py, 6, 12);
  pg.rect(px, py + 12, 18, 6);
  pg.rect(px + 12, py + 18, 6, 10);
}

function drawVerticalNeon(x, y, w, h, col) {
  col.setAlpha(80);
  pg.fill(col);
  pg.rect(x - 6, y - 6, w + 12, h + 12);
  col.setAlpha(255);
  pg.fill(col);
  pg.rect(x, y, w, h);
  pg.fill(255);
  for (let i = 8; i < h - 10; i += 14) pg.rect(x + 3, y + i, w - 6, 8);
}

class RainDrop {
  constructor() {
    this.x = random(-W, W * 2);
    this.y = random(-H, H);
    this.z = random(0.5, 4);
    this.len = this.z * 7;
    this.yspeed = this.z * 12;
  }
  fall() {
    this.y += this.yspeed;
    if (this.y > H) {
      this.y = random(-50, -10);
      this.x = random(-W, W * 2);
    }
  }
  show(pg, prlx) {
    let px = this.x - prlx * 200 * this.z;
    let span = W * 2;
    let wrappedX = (((px % span) + span) % span) - W / 2;
    let alpha = map(this.z, 0.5, 4, 30, 200);
    pg.stroke(180, 200, 255, alpha);
    pg.strokeWeight(this.z * 0.5);
    pg.line(wrappedX, this.y, wrappedX, this.y + this.len);
    pg.noStroke();
  }
}
