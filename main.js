knightMoves([0, 0], [3, 3]);

function knightMoves(start, target) {
  const tar = traverseBoard(start, target);
  const path = getPath(tar);

  printPathInfo(tar, path);
}

function printPathInfo(tar, path) {
  let string = `You made it in ${tar.distance} moves! Here's your path: \n`;

  for (let index = path.length - 1; index >= 0; index--) {
    string += `[${path[index].toString()}]\n`;
  }

  console.log(string);
}

function getPath(node) {
  let current = node;
  const path = [];

  while (current) {
    path.push(current.position);
    current = current.previous;
  }

  return path;
}

function traverseBoard(start, target) {
  // TODO: Handle invalid inputs
  // TODO: Handle start === end

  // Initialize Queue and HashSet to track visited positions
  const queue = [{ position: start, previous: null, distance: 0 }];
  const set = new Set();
  set.add(start.toString());

  // Traverse board
  while (queue.length !== 0) {
    const currPosition = queue.shift();
    const neighbors = getNeighbors(currPosition.position);

    for (let i = 0; i < neighbors.length; i++) {
      const neighbor = neighbors[i];

      if (!set.has(neighbor.position.toString())) {
        neighbor.previous = currPosition;
        neighbor.distance = currPosition.distance + 1;

        if (
          target[0] === neighbor.position[0] &&
          target[1] === neighbor.position[1]
        ) {
          return neighbor;
        } else {
          queue.push(neighbor);
          set.add(neighbor.position.toString());
        }
      }
    }
  }
}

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
  const [x, y] = square;

  moves.forEach((move) => {
    const [xOffset, yOffset] = move;
    const position = [x + xOffset, y + yOffset];
    const [neighborX, neighborY] = position;

    if (neighborX >= 0 && neighborX <= 7 && neighborY >= 0 && neighborY <= 7) {
      neighbors.push({ position, previous: null, distance: 0 });
    }
  });

  return neighbors;
}
