# Tic-Tac-Toe with BFS and DFS

Open Live Link : https://shahraiyan042-creator.github.io/HW-05--TIC-TAC-TOE/

Or, to run locally on PC : Must download and extract source file . Open index.html to open Tic-Tac-Toe locally in the browser.

Press Start to play. Must restart after each match ends.

## Part 1B answers

### Why do BFS and DFS visit the same number of states? What is different about their order?

A) BFS checks the boards one move at a time. DFS follows one path, then goes back and tries another move. They check the same possible boards, so they visit the same number.

### Why does the code keep a visited Set, and what is stored in it?

B) I use a Set to remember boards that were already checked. Each board is saved as text so the search can tell if it has seen it before.

## Part 1C features

1. **Outcome counter using DFS:** DFS uses a stack to look through possible future moves. It counts the finished boards as X wins, O wins, or draws.
2. **Highlight the winning line:** After `checkWinner` finds three matching squares, the game draws a red line through them and shows the winner in red text.
3. **Polish the page:** I used CSS to give the page a light background, center the board, make X and O bigger and formatted the text.
