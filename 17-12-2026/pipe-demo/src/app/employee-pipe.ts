import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'employee',
})
export class EmployeePipe implements PipeTransform {
  transform(marks: number): string {
    if (marks >= 90) {
      return 'Excellent';
    } else if (marks >= 75) {
      return 'Very Good';
    } else if (marks >= 60) {
      return 'Good';
    } else if (marks >= 50) {
      return 'Average';
    } else if (marks < 50 && marks >= 0) {
      return 'Poor';
    } else {
      return 'Invalid Marks';
    }
  }
}
