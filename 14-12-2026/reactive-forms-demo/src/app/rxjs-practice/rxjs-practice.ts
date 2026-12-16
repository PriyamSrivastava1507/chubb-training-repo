import { Component } from '@angular/core';
import { of, interval } from 'rxjs';
import { map, filter, take } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-rxjs-practice',
  styleUrl: './rxjs-practice.css',
  templateUrl: './rxjs-practice.html',
})
export class RxjsPractice {
  question1() {
    of(1, 2, 3, 4, 5).pipe(
      map(v => v ** 2)
    ).subscribe(v => {
      console.log(v);
    })
  }

  question2() {
    let salaries = of(25000, 75000, 80000, 35000, 50003)
    
    salaries.pipe(
      filter(salary => salary > 50000)
    ).subscribe(v => {
      console.log(v);
    });
  }

  question3() {
    interval(1000).pipe(
      filter(v => v > 0),
      take(5)
    ).subscribe(v => {
      console.log(v);
    });
  }

  question4() {
    interval(1000).pipe(
      filter(v => v > 0),
      map(v => v*5),
      take(10)
    ).subscribe(v => {
      console.log(v);
    });
  }

  question5() {
    interval(1000).pipe(
      filter(v => v > 0),
      filter(v => v % 2 === 0),
      map(v => v ** 2),
      take(5)
    ).subscribe(v => {
      console.log(v);
    });
  }
}
