import { Player } from './player.js';
import { Ship } from './ship.js';

let player;
let computer;
let currentPlayer;
let gameOver = false;

const SHIP_LENGTHS = [5, 4, 3, 3, 2]; // Carrier, Battleship, Cruiser, Submarine, Destroyer

function createBoards() {
  player = new Player('Player');
  computer = Player.createComputer();
  currentPlayer = player;
  gameOver = false;

  // Place ships for player and computer randomly for now
  placeShipsRandomly(player.gameboard);
  placeShipsRandomly(computer.gameboard);

  renderBoard(player.gameboard, 'player-board', true); // Show ships on player board
  renderBoard(computer.gameboard, 'enemy-board', false); // Hide ships on enemy
}

function placeShipsRandomly(gameboard) {
  SHIP_LENGTHS.forEach(length => {
    let placed = false;
    while (!placed) {
      const x = Math.floor(Math.random() * 10);
      const y = Math.floor(Math.random() * 10);
      const isVertical = Math.random() > 0.5;
      const ship = new Ship(length);
      placed = gameboard.placeShip(ship, x, y, isVertical);
    }
  });
}

function renderBoard(gameboard, boardId, showShips = false) {
  const boardElement = document.getElementById(boardId);
  boardElement.innerHTML = '';
  
  for (let x = 0; x < 10; x++) {
    for (let y = 0; y < 10; y++) {
      const cell = document.createElement('div');
      cell.classList.add('cell');
      cell.dataset.x = x;
      cell.dataset.y = y;

      const cellContent = gameboard.board[x][y];
      
      // Show ship if on player's board
      if (showShips && cellContent && typeof cellContent === 'object') {
        cell.classList.add('ship');
      }

      // Check for hits and misses using attacked positions
      const isAttacked = gameboard.attackedPositions && gameboard.attackedPositions.has(`${x},${y}`);
      if (isAttacked) {
        if (cellContent && typeof cellContent === 'object') {
          cell.classList.add('hit');
        } else {
          cell.classList.add('miss');
        }
      }

      // Add click handler only for enemy board, but handled separately

      boardElement.appendChild(cell);
    }
  }
}

function updateRender() {
  renderBoard(player.gameboard, 'player-board', true);
  renderBoard(computer.gameboard, 'enemy-board', false);
}

document.getElementById('new-game').addEventListener('click', () => {
  createBoards();
  document.getElementById('message').textContent = 'Game started! Click on enemy board to attack.';
});

document.getElementById('random-place').addEventListener('click', () => {
  if (player && computer) {
    // Recreate boards with new random placements
    createBoards();
    document.getElementById('message').textContent = 'Ships randomly placed. Click on enemy board to attack.';
  }
});

// Enemy board click handler
document.getElementById('enemy-board').addEventListener('click', (e) => {
  if (gameOver || currentPlayer !== player) return;
  
  const cell = e.target.closest('.cell');
  if (!cell) return;
  
  const x = parseInt(cell.dataset.x);
  const y = parseInt(cell.dataset.y);
  
  const result = computer.gameboard.receiveAttack(x, y);
  
  if (result !== null) {
    updateRender();
    
    if (computer.gameboard.allShipsSunk()) {
      gameOver = true;
      document.getElementById('message').textContent = 'You win!';
      return;
    }
    
    // Computer's turn
    currentPlayer = computer;
    setTimeout(computerTurn, 500);
  }
});

function computerTurn() {
  if (gameOver) return;
  
  let x, y;
  let attempts = 0;
  do {
    x = Math.floor(Math.random() * 10);
    y = Math.floor(Math.random() * 10);
    attempts++;
    if (attempts > 100) break; // prevent infinite loop
  } while (player.gameboard.isCellAttacked(x, y));
  
  const result = player.gameboard.receiveAttack(x, y);
  updateRender();
  
  if (player.gameboard.allShipsSunk()) {
    gameOver = true;
    document.getElementById('message').textContent = 'Computer wins!';
    return;
  }
  
  currentPlayer = player;
}

createBoards(); // Initial setup
updateRender();