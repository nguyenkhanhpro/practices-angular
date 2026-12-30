import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';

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
// export class StudentInfo implements OnChanges {
//   @Input() name = '';
//   ngOnChanges(changes: SimpleChanges) {
//     if (changes['name']) {
//       console.log('giá trị cũ: ', changes['name'].previousValue);
//       console.log('giá trị mới: ',changes['name'].currentValue);
//       console.log('giá trị ban đầu: ' , changes['name'].firstChange);
//     }
//   }
// }
// export class StudentInfo implements OnInit, OnDestroy {
//   constructor() {
//     console.log('Constructor : Component được tạo');
//   }
//   ngOnInit() {
//     console.log('ngOnInit : component được khởi tạo');
//   }
//
//   ngOnDestroy() {
//     console.log('ngOnDestroy : Component chuẩn bị bị hủy');
//   }
// }
export class StudentInfo implements OnInit, OnDestroy {
  count: number = 0;
  @Output() countChange = new EventEmitter<number>();
  private timer: ReturnType<typeof setInterval> | undefined;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.timer = setInterval(() => {
      this.count++;
      this.countChange.emit(this.count);
      console.log('Counter:', this.count);

      this.cdr.markForCheck();
    }, 1000);
  }

  ngOnDestroy() {
    if (this.timer !== undefined) {
      clearInterval(this.timer);
      console.log('Đã dừng bộ đếm');
    }
  }
}
