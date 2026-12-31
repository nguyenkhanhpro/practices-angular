import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-employee-demo',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-demo.html',
  styleUrl: './employee-demo.css',
})
export class EmployeeDemo {
  // employeeForm = new FormGroup({
  //   name: new FormControl('', [
  //     Validators.required,
  //     Validators.maxLength(60),
  //     Validators.minLength(3),
  //   ]),
  //   age: new FormControl('', [
  //     Validators.required,
  //     Validators.min(18),
  //     Validators.maxLength(30)
  //   ]),
  //   email: new FormControl('', [Validators.required, Validators.email]),
  //   phone: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]),
  //   department: new FormControl(''),
  //   gender: new FormControl(''),
  // });
  // employee: any[] = [];
  // employeeFormSubmit() {
  //   if (this.employeeForm.invalid) {
  //     this.employeeForm.markAllAsTouched();
  //     return;
  //   }
  //   this.employee.push(this.employeeForm.value);
  //   this.employeeForm.reset();
  // }
  employeeForm = new FormGroup({
    name: new FormControl(''),
    phoneNumbers: new FormArray([new FormControl('')]),
  });
  get phoneNumbers() {
    return this.employeeForm.controls.phoneNumbers;
  }
  addPhone() {
    this.phoneNumbers.push(new FormControl(''));
  }
  removePhone(index: number) {
    this.phoneNumbers.removeAt(index);
  }
  submitForm() {
    console.log(this.employeeForm.value);
  }

  searchControl = new FormControl('');
  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(debounceTime(500),
        distinctUntilChanged())
      .subscribe((keyword) => {
        console.log('Từ khóa tìm kiếm', keyword);
      });
  }
}
