import { Component, signal } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-countdown-timer',
  styleUrl: './countdown-timer.css',
  templateUrl: './countdown-timer.html',
})
export class CountdownTimer {
  counter = signal<number>(30);

  subscription?: Subscription;

  startCountdown() {
    this.subscription?.unsubscribe();

    this.subscription = interval(1000).subscribe(value => {
      if (this.counter() <= 0){
        this.subscription?.unsubscribe();
      } else {
        this.counter.update(value => value - 1);
      }
    });
  }

  stopCountdown() {
    this.subscription?.unsubscribe();
  }

  resetCountdown() {
    this.stopCountdown();
    this.counter.set(30);
  }
}
