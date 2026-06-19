import { Gameboard } from './gameboard.js';

export class Player {
  constructor(name = 'Player') {
    this.name = name;
    this.gameboard = new Gameboard();
    this.isComputer = false;
  }

  static createComputer() {
    const computer = new Player('Computer');
    computer.isComputer = true;
    return computer;
  }
}