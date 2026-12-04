let items = [];
let held = null;

function setup() {
  createCanvas(400, 400).parent("game");
  textAlign(CENTER, CENTER);

  items.push(new Item(60, 60, 50, "camera"));
  items.push(new Item(60, 140, 40, "monchichi"));
  items.push(new Item(60, 220, 60, "blanket"));
}

function draw() {
  background('white');

  fill(180, 120, 80);
  rect(150, 100, 220, 200);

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
}

function mouseDragged() {
  if (held) {
    held.x = mouseX;
    held.y = mouseY;
  }
}

function mouseReleased() {
  held = null;
}

class Item {
  constructor(x, y, size, name) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.name = name;
  }

  show() {
    if (this.isInSuitcase()) {
      fill("rgb(102 156 53)");
    }else{
    fill(255);
    }
    circle(this.x, this.y, this.size);
    fill('rgb(255 218 216)');
    text(this.name, this.x, this.y);
  }

  isTouching(px, py) {
    return dist(px, py, this.x, this.y) < this.size / 2;
  }
  isInSuitcase() {
    if (150 < this.x && this.x < 370 && 100 < this.y && this.y < 300) {
      return true;
    }
  }
}
