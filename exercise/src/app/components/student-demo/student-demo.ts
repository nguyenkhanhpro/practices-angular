import { Component } from '@angular/core';
import { StudentInfo } from '../student-info/student-info';

@Component({
  selector: 'app-student-demo',
  imports: [StudentInfo],
  templateUrl: './student-demo.html',
  styleUrl: './student-demo.css',
})
export class StudentDemo {
  // studentName = 'Khánh';
  // changeName() {
  //   this.studentName = 'Khanh';
  // }

  stopCountDown = true;
  toggleStudent() {
    this.stopCountDown = !this.stopCountDown;
  }
}
