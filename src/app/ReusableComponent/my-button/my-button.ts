import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-my-button',
  imports: [],
  templateUrl: './my-button.html',
  styleUrl: './my-button.css'
})
export class MyButton {

  @Input() btnText: string = "";
  @Input() btnClass: string = "";

  @Output() onBtnClick = new EventEmitter();

  clickMe() {
    this.onBtnClick.emit('Hello From Child');
  }
}
