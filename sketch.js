let DEFAULT_TIME = 100;
class Board {
  darkColor = "#B58863";
  lightColor = "#F0D9B5";
  lightGreen = "#C8E6C9";
  constructor(size) {
    this.boxSize = width / size;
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
        rect(j * boxSize, i * boxSize, boxSize, boxSize, 4);
        fill(0);
        let dif = boxSize * 0.2;
        if (this.board[i][j] == 1) {
          fill(this.lightGreen);
          rect(j * boxSize, i * boxSize, boxSize, boxSize, 4);
          image(
            img,
            j * boxSize + dif / 2,
            i * boxSize + dif / 2,
            boxSize - dif,
            boxSize - dif,
          );
        }
      }
    }
  }
  place(i, j) {
    // console.log("Placing on : ", i, j);
    this.board[i][j] = 1;
    this.draw();
  }
  remove(i, j) {
    this.board[i][j] = 0;
    this.draw();
  }
  clearRow(i) {
    for (let j = 0; j < size; j++) {
      this.remove(i, j);
    }
  }
  clear() {
    for (let i = 0; i < size; i++) {
      this.clearRow(i);
    }
  }
  setup(solution) {
    console.log("Solution on : ", solution);
    for (let i = 0; i < size; i++) {
      board.place(i, solution[i]);
    }
  }
}

async function Place(row, col) {
  if (!complete) {
    board.place(row, col);
    await sleep();
  }
  for (let row_no = 0; row_no < row; row_no++) {
    if (
      column_at_row[row_no] == col ||
      abs(column_at_row[row_no] - col) == abs(row - row_no)
    ) {
      if (!complete) board.remove(row, col);
      return false;
    }
  }
  return true;
}
async function NQueen(row, limit) {
  if (complete) return;
  // console.log(`called : NQueen( row: ${row}, size:${limit} )`);
  for (let i = 0; i <= limit; i++) {
    if (await Place(row, i)) {
      column_at_row[row] = i;
      if (row == limit) {
        solution = [...column_at_row];
        complete = true;
        return;
      } else {
        await NQueen(row + 1, limit);
      }
    }
  }
  // console.log("Failed");
  board.clearRow(row);
  board.clearRow(max(row - 1, 0));
}
async function solve() {
  solution = [];
  board.clear();
  column_at_row = new Array(size).fill(0);
  complete = false;
  scrollTo(0, 1000);
  await sleep(500);
  await NQueen(0, size - 1);
  board.setup(solution);
}
let size = 4;
/**
 * @type {Board}
 */
let board;
let img;
let complete = false;
let solution;
let column_at_row = new Array(size).fill(0);
function preload() {
  img = loadImage("queen.png");
}
function setup() {
  let canvasSize =
    windowWidth < 768
      ? min(windowWidth - 40, windowHeight - 300)
      : min(windowWidth - 350, windowHeight - 150);
  let canvas = createCanvas(canvasSize, canvasSize);
  canvas.parent("canvas-container");
  board = new Board(size);
  board.draw();
  menu();
}
function menu() {
  let menu = select(".controls");
  let button = createButton("Solve");
  button.parent(menu);
  button.mousePressed(solve);

  let sizeGroup = createDiv();
  sizeGroup.class("control-group");
  sizeGroup.parent(menu);
  let sizeLabel = createSpan("Board Size: " + size);
  sizeLabel.parent(sizeGroup);

  // Size slider
  let slider = createSlider(4, 16, 4);
  slider.parent(sizeGroup);
  slider.input(() => {
    size = slider.value();
    sizeLabel.html("Board Size: " + size);
    board = new Board(size);
    board.draw();
  });

  let speedGroup = createDiv();
  speedGroup.class("control-group");
  speedGroup.parent(menu);
  let speedLabel = createSpan("Delay (ms): " + DEFAULT_TIME);
  speedLabel.parent(speedGroup);

  //Speed slider
  let slider2 = createSlider(0, 1000, 100);
  slider2.parent(speedGroup);
  slider2.input(() => {
    DEFAULT_TIME = slider2.value();
    speedLabel.html("Delay (ms): " + DEFAULT_TIME);
  });
}
function windowResized() {
  let canvasSize =
    windowWidth < 768
      ? min(windowWidth - 40, windowHeight - 300)
      : min(windowWidth - 350, windowHeight - 150);
  resizeCanvas(canvasSize, canvasSize);
  board = new Board(size);
  board.draw();
}
function draw() {}
function sleep(time = DEFAULT_TIME) {
  return new Promise((resolve) => setTimeout(resolve, time));
}
