import { Component } from '@angular/core';
import {count} from 'rxjs';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter : number = 0;

  increase() {
    this.counter++;
  }

  decrease() {
    this.counter--;
  }

  reset () {
    this.counter = 0;
  }

  protected readonly count = count;
}
