import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-demo',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-demo.html',
  styleUrl: './employee-demo.css',
})
export class EmployeeDemo {
  employeeForm = new FormGroup({
    name: new FormControl(''),
    age: new FormControl(''),
    email: new FormControl(''),
    phone: new FormControl(''),
    department: new FormControl(''),
    gender: new FormControl(''),
  });
  employee : any[] = [];
  employeeFormSubmit() {
    this.employee.push(this.employeeForm.value);
    this.employeeForm.reset();
  }
}
