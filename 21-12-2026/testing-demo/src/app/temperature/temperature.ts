import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-temperature',
  styleUrl: './temperature.css',
  templateUrl: './temperature.html',
})
export class Temperature {
  readonly maxTemperature = 30;
  readonly minTemperature = 16;
  readonly defaultTemperature = 24;

  currentTemperature = signal<number>(this.defaultTemperature);

  increaseTemperature() {
    if (this.currentTemperature() < this.maxTemperature) {
      this.currentTemperature.update(value => value + 1);
    }
  }

  decreaseTemperature() {
    if (this.currentTemperature() > this.minTemperature) {
      this.currentTemperature.update(value => value - 1);
    }
  }

  resetTemperature() {
    this.currentTemperature.set(this.defaultTemperature);
  }

  setTemperature(value: number) {
    if (value >= this.minTemperature && value <= this.maxTemperature) {
      this.currentTemperature.set(value);
    }
  }
}
