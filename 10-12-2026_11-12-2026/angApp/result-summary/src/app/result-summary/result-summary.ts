import { Component, computed, input, signal } from '@angular/core';
import { UpdateMarks } from '../update-marks/update-marks';

@Component({
  imports: [UpdateMarks],
  selector: 'app-result-summary',
  styleUrl: './result-summary.css',
  templateUrl: './result-summary.html',
})
export class ResultSummary {
  studentName = input.required<string>();
  marksObtained = signal<number>(0);
  readonly totalMarks = 300;
  percentage = computed(() => parseFloat((this.marksObtained()/this.totalMarks * 100).toFixed(2)));
  result = computed(() => this.percentage() >= 50 ? "Pass" : "Fail");

  updateMarksObtained = (newMarks: number) => {
    this.marksObtained.set(newMarks);
  }

}
