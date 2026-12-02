# Tic-Tac-Toe with BFS and DFS

Extract the project folder and open `index.html` in a browser to play. The game files in `html-visualizer` must stay together. Press Start to begin, or Restart to clear the board and start a new round. The project uses plain JavaScript, HTML, and CSS.

## Part 1C features

1. Undo with a stack
2. Highlight the winning line
3. Outcome counter using DFS

## Part 1B answers

### Why do BFS and DFS visit the same number of states? What is different about the order?

BFS and DFS visit the same number of reachable board states because they both search the same game tree and keep a set of states already visited. BFS visits states level by level, while DFS follows one path as far as possible before returning to another path.

### Why does the code keep a visited Set, and what is stored in it?

The Set prevents the search from processing the same board more than once. It stores a JSON string made from the nine board cells, with `x`, `o`, and `null` values, as a key for each board state.

