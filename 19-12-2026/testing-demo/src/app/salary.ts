import { Service } from '@angular/core';

@Service()
export class Salary {

  calculateAnnualSalary(monthlySalary: number): number {
    return monthlySalary * 12;
  }

  calculateBonus(salary: number): number {
    return salary * 0.10;
  }

}