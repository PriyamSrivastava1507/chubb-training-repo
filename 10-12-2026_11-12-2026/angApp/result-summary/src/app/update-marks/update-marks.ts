import { Component, computed, input, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-update-marks',
  styleUrl: './update-marks.css',
  templateUrl: './update-marks.html',
})
export class UpdateMarks {
  updateMarks = input.required<(newMarks: number) => void>();

  mathMarks = signal<number>(50);
  scienceMarks = signal<number>(50);
  englishMarks = signal<number>(50);

  totalScored = computed(() => this.mathMarks() + this.scienceMarks() + this.englishMarks());

  increaseMathMarks() {
    this.mathMarks.update((prev) => prev + 1);
    this.updateMarks()(this.totalScored());
  }

  decreaseMathMarks() {
    this.mathMarks.update((prev) => prev - 1);
    this.updateMarks()(this.totalScored());
  }

  increaseScienceMarks() {
    this.scienceMarks.update((prev) => prev + 1);
    this.updateMarks()(this.totalScored());
  }

  decreaseScienceMarks() {
    this.scienceMarks.update((prev) => prev - 1);
    this.updateMarks()(this.totalScored());
  }

  increaseEnglishMarks() {
    this.englishMarks.update((prev) => prev + 1);
    this.updateMarks()(this.totalScored());
  }
  
  decreaseEnglishMarks() {
    this.englishMarks.update((prev) => prev - 1);
    this.updateMarks()(this.totalScored());
  }
}
