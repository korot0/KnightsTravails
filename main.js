// Represent positions as coordinates: Each square can be written as [x, y], where both values range from 0 to 7.
// Use a queue: Like in tree BFS, you’ll use a queue to keep track of the next positions to explore.
// Track visited positions: Unlike trees, graphs can revisit the same position through different paths — so be sure to track visited positions to avoid loops or unnecessary repeats.

// General idea:
// Add source to queue
// Traverse graph
// Dequeue previous node and store it in v
// Get possible neighbors u from v
// For each neighbor not visited (in hash set)
// if neighbor == target do something (add to set? return)
// else add to set and enqueue
// *** Which dsa for searching shortest path? can we use the set?

// TODO: shows the shortest possible way to get from one square to another by outputting all squares the knight will stop on along the way.
function knightMoves() {}

function getNeighbors(square) {
  const moves = [
    [1, 2],
    [-1, -2],
    [1, -2],
    [-1, 2],
    [2, 1],
    [-2, -1],
    [2, -1],
    [-2, 1],
  ];

  const neighbors = [];

  let x = square[0];
  let y = square[1];

  moves.forEach((move) => {
    const xOffset = move[0];
    const yOffset = move[1];
    const neighbor = [x + xOffset, y + yOffset];

    if (
      neighbor[0] >= 0 &&
      neighbor[0] <= 7 &&
      neighbor[1] >= 0 &&
      neighbor[1] <= 7
    ) {
      neighbors.push(neighbor);
    }
  });

  return neighbors;
}

console.log(getNeighbors([2, 2]));
