let items = [];
let held = null;
let suitcaseImg;
let scene = "packing";
let btnX = 40;
let btnY = 430;
let btnW = 190;
let btnH = 45;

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

let packLeft = 385;
let packRight = 740;
let packTop = 200;
let packBottom = 435;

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
}

function draw() {
  if (scene === "packing") {
    background("pink");
    image(suitcaseImg, 380, 20, 360, 420);
    for (let it of items) {
      it.show();
    }
    drawButton("let's go");
  } else {
    drawLeftBehind();
  }
}

function drawButton(label) {
  push();
  if (isOverButton()) {
    fill(255, 230, 240);
  } else {
    fill(255);
  }
  stroke(180, 70, 60);
  strokeWeight(3);
  rect(btnX, btnY, btnW, btnH, 12);
  noStroke();
  fill(180, 70, 60);
  textSize(18);
  textAlign(CENTER, CENTER);
  text(label, btnX + btnW / 2, btnY + btnH / 2);
  pop();
}

function isOverButton() {
  return mouseX > btnX && mouseX < btnX + btnW &&
    mouseY > btnY && mouseY < btnY + btnH;
}

// replace your whole drawLeftBehind() function with this one

function drawLeftBehind() {
  background(250, 235, 215);

  push();
  fill(120, 50, 40);
  textAlign(LEFT, TOP);
  textSize(26);
  text("what you left behind...", 40, 20);

  textSize(14);
  textLeading(18);
  let y = 65;
  let leftCount = 0;

  for (let it of items) {
    if (!it.isInSuitcase()) {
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

  if (leftCount === 0) {
    text("you somehow fit everything... must be nice lol", 40, 80);
  }
  pop();

  if (height < y + 80) {
    resizeCanvas(width, y + 80);
  }
  btnY = height - 65;
  drawButton("pack again");
}

function mousePressed() {

  if (isOverButton()) {
    if (scene === "packing") {
      scene = "leftBehind";
    } else {
      window.location.reload();
    }
    return;
  }
  if (scene !== "packing") {
    return;
  }

  for (let it of items) {
    if (it.isTouching(mouseX, mouseY)) {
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
    // dropped on top of another item? send it back where it was hit the road dude hit the road
    for (let it of items) {
      if (held.x > packLeft && held.x < packRight && held.y < packTop) {
        held.x = held.startX;
        held.y = held.startY;
      }
      if (it !== held && held.overlaps(it)) {
        held.x = held.startX;
        held.y = held.startY;
        break;
      }
    }
  }
  held = null;
}

class Item {
  constructor(x, y, size, name, img) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.name = name;
    this.img = img;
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
