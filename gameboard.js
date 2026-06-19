import { Ship } from './ship.js';

export class Gameboard {
  constructor() {
    this.board = Array(10).fill(null).map(() => Array(10).fill(null));
    this.ships = [];
    this.missedAttacks = [];
    this.attackedPositions = new Set();
  }

  placeShip(ship, x, y, isVertical = false) {
    const positions = [];
    for (let i = 0; i < ship.length; i++) {
      const posX = isVertical ? x + i : x;
      const posY = isVertical ? y : y + i;
      if (posX >= 10 || posY >= 10 || this.board[posX][posY] !== null) {
        return false; // Invalid placement
      }
      positions.push([posX, posY]);
    }
    positions.forEach(([px, py]) => {
      this.board[px][py] = ship;
    });
    this.ships.push(ship);
    return true;
  }

  receiveAttack(x, y) {
    if (x < 0 || x >= 10 || y < 0 || y >= 10) return null;
    const key = `${x},${y}`;
    if (this.attackedPositions.has(key)) return null; // Already attacked

    this.attackedPositions.add(key);

    const cell = this.board[x][y];
    if (cell === null) {
      this.missedAttacks.push([x, y]);
      return 'miss';
    } else if (typeof cell === 'object') { // ship
      cell.hit();
      return 'hit';
    }
    return null;
  }

  isCellAttacked(x, y) {
    const key = `${x},${y}`;
    return this.attackedPositions.has(key);
  }

  allShipsSunk() {
    return this.ships.every(ship => ship.isSunk());
  }

  getMissedAttacks() {
    return this.missedAttacks;
  }
}