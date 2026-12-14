import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentList } from './student-list/student-list';
import { ProductList } from './product-list/product-list';
import { DayOfWeek } from './day-of-week/day-of-week';
import { CityList } from './city-list/city-list';

@Component({
  imports: [RouterOutlet, StudentList, ProductList, DayOfWeek, CityList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('control-flow');
}
