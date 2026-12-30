import { Component } from '@angular/core';
import { StudentInfo } from '../student-info/student-info';
import { count } from 'rxjs';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-student-demo',
  // imports: [StudentInfo],
  standalone: true,
  imports : [ReactiveFormsModule],
  templateUrl: './student-demo.html',
  styleUrl: './student-demo.css',
})

export class StudentDemo {
  // studentName = 'Khánh';
  // changeName() {
  //   this.studentName = 'Khanh';
  // }
  // count = 0;
  // stopCountDown = true;
  // toggleStudent() {
  //   this.stopCountDown = !this.stopCountDown;
  // }
  // updateCount(value: number) {
  //   this.count = value;
  // }
  studentFrom = new FormGroup({
    name : new FormControl(''),
    age : new FormControl(''),
    email : new FormControl(''),
  })

  submitForm() {
    console.log(this.studentFrom.value);
  }
}
