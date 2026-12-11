import { Service } from '@angular/core';

@Service()
export class CalculatorService{
    add = (a:number, b:number) => a + b;
    subtract = (a:number, b:number) => a - b;
    multiply = (a:number, b:number) => a * b;
    divide = (a:number, b:number) => a / b;
}
