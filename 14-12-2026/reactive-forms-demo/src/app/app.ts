import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveEmployee } from './reactive-employee/reactive-employee';
import { EmployeeSkills } from './employee-skills/employee-skills';
import { CustomerForm } from './customer-form/customer-form';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { EmployeeWorkExperience } from './employee-work-experience/employee-work-experience';
import { AcountRegistration } from './acount-registration/acount-registration';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';

@Component({
  imports: [RouterOutlet, ReactiveEmployee, EmployeeSkills, CustomerForm, PurchaseOrder, EmployeeWorkExperience, AcountRegistration, RxjsDemo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive-forms-demo');
}
