import { Component, inject, signal } from '@angular/core';
import { EmployeeService } from '../employee-service';
import type { Employee as EmployeeType } from '../employee-service';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {
  private employeeService = inject(EmployeeService);
  employees = signal<EmployeeType[]>([]);
  message = signal<string>('');

  constructor() {
    this.employeeService.getEmployees().subscribe((data) => {
      this.employees.set(data);
    });
  }

  deleteEmployee(id: number) {
    if (!id) {
      this.message.set('Invalid employee ID.');
      return;
    }

    const observable$ = this.employeeService.deleteEmployee(id);
    
    if (!observable$) {
      this.message.set('Failed to delete employee.');
      return;
    }

    observable$.subscribe(() => {
      this.employees.set(this.employees().filter(emp => emp.id !== Number(id)));
      this.message.set('Employee deleted successfully.');
    });
  }


}
