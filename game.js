let items = [];
let held = null;
let suitcaseImg;
let scene = "packing";
let btnX = 40;
let btnY = 430;
let btnW = 190;
let btnH = 45;

let levels = [
  { from: "Guatemala", to: "North Carolina", scale: 1.0 },
  { from: "North Carolina", to: "Wisconsin", scale: 0.85 },
  { from: "Wisconsin", to: "North Carolina", scale: 0.75 },
  { from: "North Carolina", to: "California", scale: 0.65 }
];
let level = 0;

let stories = {
  blanket: "my mother gave me a backyardigans blanket when I was little and it never left my side, it was one of the last memories I had of her",
  camera: "my mother loved taking pictures of me, sadly I had to leave a lot of them behind",
  clothes: "I never liked sharing my dresses when I was little because I really liked them since my mom loved to dress me up, sadly I had to donate a lot of them",
  doll: "Guatemalan doll that my grandma gave me when we went to visit Tikal temple. Not sure what happened to it",
  friends: "Had to leave lots of friends who felt like family",
  gameboy: "I loved playing video games with my brother, but sadly we left it behind and my brother had to get a job",
  kakik: "Guatemlan food, I haven't tried authentic Guatemalan food since school started. I am so happy it will all be over soon.",
  tamales: "I haven't had authentic Guatemalan tamales in a while and they taste way better back in the motherland"
};

let reflection = "the end";

let suitX, suitY, suitW, suitH;
let packLeft, packRight, packTop, packBottom;

async function setup() {
  createCanvas(760, 500).parent("game");
  textAlign(CENTER, CENTER);

  suitcaseImg = await loadImage("suitcase.png");

  let blanketImg = await loadImage("blanket.png");
  let cameraImg = await loadImage("camera.png");
  let clothesImg = await loadImage("clothes.png");
  let dollImg = await loadImage("doll.png");
  let friendsImg = await loadImage("friends.png");
  let gameboyImg = await loadImage("gameboy.png");
  let kakikImg = await loadImage("kakik.png");
  let tamalesImg = await loadImage("tamales.png");

  items.push(new Item(60, 70, 110, "blanket", blanketImg));
  items.push(new Item(180, 70, 90, "camera", cameraImg));
  items.push(new Item(300, 70, 110, "clothes", clothesImg));
  items.push(new Item(60, 200, 100, "doll", dollImg));
  items.push(new Item(180, 200, 100, "friends", friendsImg));
  items.push(new Item(300, 200, 90, "gameboy", gameboyImg));
  items.push(new Item(90, 340, 110, "kakik", kakikImg));
  items.push(new Item(240, 340, 100, "tamales", tamalesImg));

  startLevel();
}

function startLevel() {
  let s = levels[level].scale;

  suitW = 360 * s;
  suitH = 420 * s;
  suitX = 560 - suitW / 2;
  suitY = 230 - suitH / 2;

  packLeft = suitX + 5 * s;
  packRight = suitX + 360 * s;
  packTop = suitY + 180 * s;
  packBottom = suitY + 415 * s;

  for (let it of items) {
    it.x = it.homeX;
    it.y = it.homeY;
  }

  resizeCanvas(760, 500);
  btnY = 430;
  scene = "packing";
}

function draw() {
  if (scene === "packing") {
    background("pink");
    image(suitcaseImg, suitX, suitY, suitW, suitH);

    push();
    fill(120, 50, 40);
    textSize(16);
    textAlign(CENTER, CENTER);
    text("leaving " + levels[level].from + " → " + levels[level].to, 560, 475);
    pop();

    for (let it of items) {
      if (!it.gone) {
        it.show();
      }
    }
    drawButton("let's go →");
  } else if (scene === "leftBehind") {
    drawLeftBehind();
  } else {
    drawEnding();
  }
}

function drawEnding() {
  resizeCanvas(760, 500);
  background(250, 235, 215);

  let carried = [];
  for (let it of items) {
    if (!it.gone && it.isInSuitcase()) {
      carried.push(it);
    }
  }

  push();
  fill(120, 50, 40);
  textAlign(CENTER, TOP);
  textSize(28);
  text("you made it to " + levels[levels.length - 1].to + ".", width / 2, 40);

  textSize(16);
  if (carried.length > 0) {
    text("this is everything you carried the whole way:", width / 2, 95);
    let x = width / 2 - (carried.length - 1) * 50;
    for (let it of carried) {
      imageMode(CENTER);
      image(it.img, x, 170, 80, 80);
      x += 100;
    }
  } else {
    text("you arrived with nothing but yourself.", width / 2, 95);
  }

  textSize(18);
  textStyle(ITALIC);
  textLeading(26);
  text(reflection, 80, 240, width - 160, 150);
  pop();

  btnY = 420;
  drawButton("start over");
}

function drawButton(label) {
  push();
  textSize(20);
  textAlign(LEFT, CENTER);
  if (isOverButton()) {
    fill(240, 117, 174);
  } else {
    fill(120, 50, 40);
  }
  noStroke();
  text(label, btnX, btnY + btnH / 2);
  stroke(120, 50, 40);
  strokeWeight(1);
  line(btnX, btnY + btnH / 2 + 13, btnX + textWidth(label), btnY + btnH / 2 + 13);
  pop();
}

function isOverButton() {
  return mouseX > btnX && mouseX < btnX + btnW &&
    mouseY > btnY && mouseY < btnY + btnH;
}

function isLastLevel() {
  return level === levels.length - 1;
}

function drawLeftBehind() {
  background(250, 235, 215);

  push();
  fill(120, 50, 40);
  textAlign(LEFT, TOP);
  textSize(26);
  text("what you left behind in " + levels[level].from + "...", 40, 20);

  textSize(14);
  textLeading(18);
  let y = 65;
  let leftCount = 0;

  for (let it of items) {
    if (!it.gone && !it.isInSuitcase()) {
      if (it.img) {
        imageMode(CENTER);
        image(it.img, 70, y + 22, 45, 45);
      }
      textStyle(BOLD);
      text(it.name, 110, y);
      textStyle(NORMAL);

      let lines = ceil(textWidth(stories[it.name]) / 580) + 1;
      text(stories[it.name], 110, y + 18, 600, lines * 18);

      y += max(55, 26 + lines * 18);
      leftCount += 1;
    }
  }

  let carried = [];
  for (let it of items) {
    if (!it.gone && it.isInSuitcase()) {
      carried.push(it.name);
    }
  }

  if (leftCount === 0) {
    if (carried.length === 0) {
      text("there was nothing left to pack...", 40, 80);
    } else if (level > 0) {
      text("you didn't leave anything new behind this time...", 40, 80);
    } else {
      text("you somehow fit everything... must be nice lol", 40, 80);
    }
    y = 120;
  }

  pop();

  if (height < y + 80) {
    resizeCanvas(width, y + 80);
  }
  btnY = height - 65;

  if (isLastLevel()) {
    drawButton("arrive →");
  } else {
    drawButton("next move →");
  }
}

function mousePressed() {
  if (isOverButton()) {
    if (scene === "packing") {
      scene = "leftBehind";
    } else if (scene === "leftBehind" && isLastLevel()) {
      scene = "ending";
    } else if (scene === "ending") {
      for (let it of items) {
        it.gone = false;
      }
      level = 0;
      startLevel();
    } else {
      for (let it of items) {
        if (!it.isInSuitcase()) {
          it.gone = true;
        }
      }
      level += 1;
      startLevel();
    }
    return;
  }
  if (scene !== "packing") {
    return;
  }

  for (let it of items) {
    if (!it.gone && it.isTouching(mouseX, mouseY)) {
      held = it;
    }
  }
  if (held) {
    held.startX = held.x;
    held.startY = held.y;
  }
}

function mouseDragged() {
  if (held) {
    held.x = mouseX;
    held.y = mouseY;
  }
}

function mouseReleased() {
  if (held) {
    // dropped on the lid? hit the road dude hit the road
    let onLid = held.x > suitX && held.x < suitX + suitW && held.y < packTop;

    // dropped on top of another item? send it back where it was hit the road dude hit the road
    let onItem = false;
    for (let it of items) {
      if (it !== held && !it.gone && held.overlaps(it)) {
        onItem = true;
      }
    }

    if (onLid || onItem) {
      held.x = held.startX;
      held.y = held.startY;
    }
  }
  held = null;
}

class Item {
  constructor(x, y, size, name, img) {
    this.x = x;
    this.y = y;
    this.homeX = x;
    this.homeY = y;
    this.size = size;
    this.name = name;
    this.img = img;
    this.gone = false;
  }

  show() {
    if (this.img) {
      let w = this.size;
      let h = this.size;
      if (this.img.width > this.img.height) {
        h = this.size * this.img.height / this.img.width;
      } else {
        w = this.size * this.img.width / this.img.height;
      }
      push();
      imageMode(CENTER);
      image(this.img, this.x, this.y, w, h);
      pop();
    } else {
      fill(255);
      circle(this.x, this.y, this.size);
      fill(0);
      text(this.name, this.x, this.y);
    }
  }

  isTouching(px, py) {
    return dist(px, py, this.x, this.y) < this.size / 2;
  }

  overlaps(other) {
    let d = dist(this.x, this.y, other.x, other.y);
    return d < this.size / 2 + other.size / 2;
  }

  isInSuitcase() {
    return (
      this.x > packLeft &&
      this.x < packRight &&
      this.y > packTop &&
      this.y < packBottom
    );
  }
}
