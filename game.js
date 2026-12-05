let items = [];
let held = null;
let suitcaseImg;

// the bottom half of the suitcase (where things get packed)
// if you move or resize the suitcase picture, change these too
let packLeft = 390;
let packRight = 735;
let packTop = 210;
let packBottom = 385;

async function setup() {
  createCanvas(760, 500).parent("game");
  textAlign(CENTER, CENTER);

  suitcaseImg = await loadImage("suitcase.png");

  // load every picture
  let blanketImg = await loadImage("blanket.png");
  let cameraImg = await loadImage("camera.png");
  let clothesImg = await loadImage("clothes.png");
  let dollImg = await loadImage("doll.png");
  let friendsImg = await loadImage("friends.png");
  let gameboyImg = await loadImage("gameboy.png");
  let kakikImg = await loadImage("kakik.png");
  let tamalesImg = await loadImage("tamales.png");

  // new Item(x, y, size, name, picture)
  // they start on the left, in 3 columns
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
  background("pink");
  image(suitcaseImg, 380, 20, 360, 420);
  for (let it of items) {
    it.show();
  }
}

function mousePressed() {
  for (let it of items) {
    if (it.isTouching(mouseX, mouseY)) {
      held = it;
    }
  }
  if (held) {
    // remember where it was, in case we need to send it back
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
    // dropped on top of another item? send it back where it was
    for (let it of items) {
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
      // keep the drawing's shape: the longest side = size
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
      // no picture: plain circle with the name
      fill(255);
      circle(this.x, this.y, this.size);
      fill(0);
      text(this.name, this.x, this.y);
    }
  }

  isTouching(px, py) {
    return dist(px, py, this.x, this.y) < this.size / 2;
  }

  // are this item and another one too close together?
  overlaps(other) {
    let d = dist(this.x, this.y, other.x, other.y);
    return d < this.size / 2 + other.size / 2;
  }

  // the WHOLE item has to be inside the bottom of the suitcase
  isInSuitcase() {
    let r = this.size / 2;
    return (
      this.x - r > packLeft &&
      this.x + r < packRight &&
      this.y - r > packTop &&
      this.y + r < packBottom
    );
  }
}
