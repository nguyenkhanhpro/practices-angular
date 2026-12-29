import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-caculate',
  imports: [FormsModule],
  templateUrl: './caculate.html',
  styleUrl: './caculate.css',
})
export class Caculate {
  number1: number = 0;
  number2: number = 0;
  result: number = 0;

  add() {
    this.result = this.number1 + this.number2;
  }

  subtract() {
    this.result = this.number1 - this.number2;
  }

  multiply() {
    this.result = this.number1 * this.number2;
  }

  divide() {
    if (this.number2 !== 0) {
      this.result = this.number1 / this.number2;
    } else {
      alert("Không thể chia cho 0");
      return;
    }
  }
}
