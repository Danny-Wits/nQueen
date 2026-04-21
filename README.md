# N-Queens Problem Visualizer

[![GitHub Repo](https://img.shields.io/badge/GitHub-Repository-181717.svg?style=flat&logo=github)](https://github.com/Danny-Wits/nQueen)
[![GitHub Profile](https://img.shields.io/badge/Profile-Danny--Wits-blue.svg?style=flat&logo=github)](https://github.com/Danny-Wits)

A clean, interactive visualizer for the classic N-Queens problem, built using JavaScript and p5.js. It features a modern, Mantine-inspired light UI.

🔗 **[Play with the Live Visualizer!](https://danny-wits.github.io/nQueen/)** 

## Features
* **Interactive Controls:** Adjust the board size ($N \times N$) from 2 to 16 and control the visualization speed/delay in real-time.
* **Algorithm Visualization:** Watch as the backtracking algorithm intelligently places queens, identifies conflicts, and backtracks to find the correct configuration.
* **Modern UI:** Clean, responsive design modeled after Mantine's light theme.

## Attribution

Created by **[Danny](https://github.com/Danny-Wits)**.  
My GitHub contribution towards visualizing algorithms beautifully via HTML/JS!

## How It Works

The N-Queens puzzle is the problem of placing *N* chess queens on an *N×N* chessboard so that no two queens threaten each other. Thus, a solution requires that no two queens share the same row, column, or diagonal.

This project visualizes the algorithm as it thinks—placing, testing, and backtracking through possibilities.

### Core Backtracking Logic

Below is the underlying JavaScript logic used to recursively solve the board:

```javascript
async function Place(row, col) {
  if (!complete) {
    board.place(row, col);
    await sleep();
  }
  
  // Check for conflicts with already placed queens
  for (let row_no = 0; row_no < row; row_no++) {
    if (
      column_at_row[row_no] == col ||                        // Same column
      abs(column_at_row[row_no] - col) == abs(row - row_no)  // Same diagonal
    ) {
      if (!complete) board.remove(row, col);
      return false; // Conflict found
    }
  }
  return true; // Safe to place
}

async function NQueen(row, limit) {
  if (complete) return;
  
  // Try placing the queen in all columns one by one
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
  // Backtrack
  board.clearRow(row);
  board.clearRow(max(row - 1, 0));
}
```