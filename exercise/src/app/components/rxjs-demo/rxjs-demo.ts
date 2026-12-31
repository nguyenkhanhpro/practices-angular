import { Component } from '@angular/core';
import { of, map, switchMap } from 'rxjs';
@Component({
  selector: 'app-rxjs-demo',
  imports: [],
  templateUrl: './rxjs-demo.html',
  styleUrl: './rxjs-demo.css',
})
export class RxjsDemo {
  employees = [
    { id: 1, name: 'An', salary: 12000 },
    { id: 2, name: 'Bình', salary: 22000 },
    { id: 3, name: 'Cường', salary: 32000 },
  ];

  getEmployee() {
    of(this.employees)
      .pipe(map((data) => data.map((item) => item)))
      .subscribe((result) => {
        console.log(result);
      });
  }
  increasedEmployee() {
    of(this.employees)
      .pipe(
        map((data) =>
          data.map((item) => ({
            name: item.name,
            salary: item.salary * 1.1,
          })),
        ),
      )
      .subscribe((result) => {
        console.log(result);
      });
  }

  filterEmployee() {
    of(this.employees)
      .pipe(map((data) => data.filter((item) => item.salary <= 30000)))
      .subscribe((result) => {
        console.log(result);
      });
  }
  searchEmployee() {
    of('An')
      .pipe(
        switchMap((name) => {
          console.log('Đang tìm nhân viên:', name);

          return of({
            id: 1,
            name: name,
            salary: 12000,
          });
        }),
      )
      .subscribe((result) => {
        console.log('Kết quả:', result);
      });
  }
  searchSalary() {
    of(this.employees)
      .pipe(switchMap((data) => of(data.filter((item) => item.salary <= 30000))))
      .subscribe((result) => {
        console.log(result);
      });
  }
  ngOnInit() {
    // this.getEmployee();
    // this.increasedEmployee();
    // this.filterEmployee();
    // this.searchEmployee();
    this.searchSalary();


  }
}
