import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Service()
export class CricketScoreService {
    private score = new BehaviorSubject<number>(0);

    cricketScore$ = this.score.asObservable();

    increaseScore(run: number) {
        const currentScore = this.score.getValue();
        this.score.next(currentScore + run);
    }

    resetScore() {
        this.score.next(0);
    }
}
