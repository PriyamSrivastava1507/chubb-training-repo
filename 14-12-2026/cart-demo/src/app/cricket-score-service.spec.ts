import { TestBed } from '@angular/core/testing';
import { CricketScoreService } from './cricket-score-service';

describe('CricketScoreService', () => {
  let service: CricketScoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CricketScoreService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
