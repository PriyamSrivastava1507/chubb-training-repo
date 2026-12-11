import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ResultSummary } from './result-summary/result-summary';
import { EmployeeList } from './employee-list/employee-list';

@Component({
  imports: [RouterOutlet, ResultSummary, EmployeeList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  
}
