import { Component, inject, signal } from '@angular/core';
import { CalculatorService } from '../calculatorService';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-calculator',
  styleUrl: './calculator.css',
  templateUrl: './calculator.html',
})
export class Calculator {
  calculatorService = inject(CalculatorService);
  a = 0;
  b = 0;
  result = signal<number|null>(null)

  sum = () => {
    const res = this.calculatorService.add(this.a, this.b);
    this.result.set(res);
  }

  subtract = () => {
    const res = this.calculatorService.subtract(this.a, this.b);
    this.result.set(res);
  }

  mult = () => {
    const res = this.calculatorService.multiply(this.a, this.b);
    this.result.set(res);
  }

  div = () => {
    const res = this.calculatorService.divide(this.a, this.b);
    this.result.set(res);
  }

  reset = () => {
    this.a = 0;
    this.b = 0;
    this.result.set(null);
  }
}
