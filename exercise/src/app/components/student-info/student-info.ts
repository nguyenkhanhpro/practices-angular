import { Component } from '@angular/core';

@Component({
  selector: 'app-student-info',
  imports: [],
  templateUrl: './student-info.html',
  styleUrl: './student-info.css',
})
export class StudentInfo {
  studentName : string | null = null ;
  constructor() {
    console.log('component đã được khởi tạo');
  }
  ngOnInit() {
    this.studentName = 'Khánh';
    console.log(this.studentName);
  }

}
