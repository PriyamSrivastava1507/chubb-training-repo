import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee';
import { Calculator } from './calculator/calculator';

@Component({
  imports: [RouterOutlet, Calculator],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  employeeService = inject(Employee);

  employees = this.employeeService.getEmployees();
  capitalizedEmployees = this.employeeService.capitalizeAllEmployeesName();
}
