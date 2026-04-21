class Board {
  darkColor = "#560000";
  lightColor = "#f3f3f3";
  constructor(size) {
    this.boxSize = (min(windowWidth, windowHeight) - 100) / size;
    this.size = size;
    this.board = new Array(size);
    for (let i = 0; i < size; i++) {
      this.board[i] = new Array(size);
      for (let j = 0; j < size; j++) {
        this.board[i][j] = 0;
      }
    }
  }
  draw() {
    let size = this.size;
    let boxSize = this.boxSize;
    for (let i = 0; i < size; i++) {
      for (let j = 0; j < size; j++) {
        if ((i + j) % 2 == 0) {
          fill(this.lightColor);
        } else {
          fill(this.darkColor);
        }
        rect(i * boxSize, j * boxSize, boxSize, boxSize);
        let dif = boxSize * 0.2;
        if (this.board[i][j] == 1) {
          image(
            img,
            i * boxSize + dif / 2,
            j * boxSize + dif / 2,
            boxSize - dif,
            boxSize - dif,
          );
        }
      }
    }
  }
  place(i, j) {
    this.board[i][j] = 1;
    this.draw();
  }
}

function Place(col, i) {
  console.log("called : Place(", col, i, ")");
  for (let j = 0; j < col - 1; j++) {
    if (x[j] == i || abs(x[j] - i) == abs(col - j)) {
      return false;
    }
  }
  return true;
}
function NQueen(col, n) {
  console.log("called : NQueen(", col, n, ")");
  for (let i = 0; i < n; i++) {
    if (Place(col, i)) {
      x[col] = i;
      if (col == n) {
        return true;
      } else {
        NQueen(col + 1, n);
      }
    }
  }
}
let size = 4;
let board;
let img;
let x = new Array(size).fill(0);
function preload() {
  img = loadImage("/queen.png");
}
function setup() {
  createCanvas(windowWidth, windowHeight);
  board = new Board(size);
  board.draw();
  NQueen(0, size - 1);
  console.log(x);
  for (let i = 0; i < size; i++) {
    board.place(x[i], i);
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  board = new Board(size);
  board.draw();
  NQueen(0, size - 1);
}
function draw() {}
