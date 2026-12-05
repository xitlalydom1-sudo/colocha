let squish;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(240, 117, 174);
  squish = new Audio("squish.mp3");
}

function mousePressed() {
  noStroke();

  fill(200, 80, 140);
  circle(mouseX, mouseY, 80);

  fill(220, 95, 155);
  circle(mouseX + 5, mouseY + 5, 60);

  squish.currentTime = 0;
  squish.play();
}

function keyPressed() {
  background(240, 117, 174);
}