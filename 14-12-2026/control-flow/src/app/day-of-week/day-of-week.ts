import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-day-of-week',
  styleUrl: './day-of-week.css',
  templateUrl: './day-of-week.html',
})
export class DayOfWeek {
  day: number | null = null;
}
