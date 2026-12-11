import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrls: ['./employee.css'],
  templateUrl: './employee.html',
})
export class Employee {
  employeeId: number = 1;
  employeeName: string = 'John Doe';
  employeeDepartment: string = 'HR';
  employeeSalary: number = 50000;
  employeeEmail: string = 'john.doe@example.com'; 
  
  counter = signal<number>(0);

  incrementCounter() {
    this.counter.update(value => value + 1);
  }

  decrementCounter() {
    if (this.counter() === 0)
      return;

    this.counter.update(value => value - 1);
  }

  submitHandler() {
    console.log(`Employee ID: ${this.employeeId}, Employee Name: ${this.employeeName}, Employee Department: ${this.employeeDepartment}, Employee Salary: ${this.employeeSalary}, Employee Email: ${this.employeeEmail}`)
  }
}
