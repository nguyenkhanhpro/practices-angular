import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-student-info',
  imports: [],
  templateUrl: './student-info.html',
  styleUrl: './student-info.css',
})
// export class StudentInfo {
//   studentName : string | null = null ;
//   constructor() {
//     console.log('component đã được khởi tạo');
//   }
//   ngOnInit() {
//     this.studentName = 'Khánh';
//     console.log(this.studentName);
//   }
//
// }
export class StudentInfo implements OnChanges {
  @Input() name = '';
  ngOnChanges(changes: SimpleChanges) {
    if (changes['name']) {
      console.log('giá trị cũ: ', changes['name'].previousValue);
      console.log('giá trị mới: ',changes['name'].currentValue);
      console.log('giá trị ban đầu: ' , changes['name'].firstChange);
    }
  }
}
