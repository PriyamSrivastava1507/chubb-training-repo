import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReactiveEmployee } from './reactive-employee/reactive-employee';
import { EmployeeSkills } from './employee-skills/employee-skills';
import { CustomerForm } from './customer-form/customer-form';
import { PurchaseOrder } from './purchase-order/purchase-order';
import { EmployeeWorkExperience } from './employee-work-experience/employee-work-experience';
import { AcountRegistration } from './acount-registration/acount-registration';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { StockMarket } from './stock-market/stock-market';
import { DestroyHook } from './destroy-hook/destroy-hook';
import { CountdownTimer } from './countdown-timer/countdown-timer';
import { RxjsPractice } from './rxjs-practice/rxjs-practice';
import { SubscriberDemo } from './subscriber-demo/subscriber-demo';
import { ShoppingCartSubjectDemo } from './shopping-cart-subject-demo/shopping-cart-subject-demo';

@Component({
  imports: [ShoppingCartSubjectDemo],
  selector: 'app-root',
  styleUrl: './app.css',  
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('reactive-forms-demo');
}
