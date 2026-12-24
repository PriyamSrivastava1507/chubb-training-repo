import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SummaryAdmin } from './summary-admin';

describe('SummaryAdmin', () => {
  let component: SummaryAdmin;
  let fixture: ComponentFixture<SummaryAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(SummaryAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
