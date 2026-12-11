import { Service } from '@angular/core';

@Service()
export class Employee {
    getEmployees() {
        return ['Rahul', 'Sneha', 'Ram', 'Amit', 'Anita']
    }

    capitalizeAllEmployeesName() {
        return this.getEmployees().map(name => name.toUpperCase());
    }
}
