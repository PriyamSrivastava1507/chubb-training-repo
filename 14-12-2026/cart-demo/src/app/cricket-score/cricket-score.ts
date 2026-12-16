import { Component, inject, signal } from '@angular/core';
import { CricketScoreService } from '../cricket-score-service';
import { Subscription } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [AsyncPipe],
  selector: 'app-cricket-score',
  styleUrl: './cricket-score.css',
  templateUrl: './cricket-score.html',
})
export class CricketScore {
  cricketScoreService = inject(CricketScoreService);

  cricketScore$ = this.cricketScoreService.cricketScore$;

  user1?: Subscription; 
  user2?: Subscription; 

  isSubscribedUser1 = signal<boolean>(false);
  isSubscribedUser2 = signal<boolean>(false);

  increaseScore(run: number) {
    this.cricketScoreService.increaseScore(run);
  }

  resetScore() {
    this.cricketScoreService.resetScore();
  }

  subscribeUser1(){
    this.user1 = this.cricketScore$.subscribe(score => {
      console.log('User 1 Score:', score);
    });
    this.isSubscribedUser1.set(true);
  }

  subscribeUser2(){
    this.user2 = this.cricketScore$.subscribe(score => {
      console.log('User 2 Score:', score);
    });
    this.isSubscribedUser2.set(true);
  }
  
  unsubscribeUser1() {
    this.user1?.unsubscribe();
    this.isSubscribedUser1.set(false);
  }

  unsubscribeUser2() {
    this.user2?.unsubscribe();
    this.isSubscribedUser2.set(false);
  }
}
