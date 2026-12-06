import { Component } from '@angular/core';
import { Game } from './logic/Game';


@Component({
  selector: 'app-battleship',
  standalone: true,
  imports: [],
  templateUrl: './battleship.component.html',
  styleUrl: './battleship.component.css'
})
export class BattleshipComponent {
  game = new Game();
  userBoard = this.game.userBoard.getBoard();
}
