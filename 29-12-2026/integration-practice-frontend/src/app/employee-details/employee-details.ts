import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Employee, EmployeeService } from '../employee-service';

@Component({
  imports: [],
  selector: 'app-employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {
  activatedRoute = inject(ActivatedRoute);
  router = inject(Router);

  employeeId = this.activatedRoute.snapshot.paramMap.get('id');
  employeeService = inject(EmployeeService);
  employee = signal<Employee | null>(null);

  constructor() {
    if (this.employeeId) {
      const observable$ = this.employeeService.getEmployeeById(this.employeeId);
      if (!observable$) {
        return;
      }
      observable$.subscribe((data) => {
        this.employee.set(data);
      });
    }
  }
}
