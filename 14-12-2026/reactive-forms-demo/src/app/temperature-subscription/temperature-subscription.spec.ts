import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemperatureSubscription } from './temperature-subscription';

describe('TemperatureSubscription', () => {
  let component: TemperatureSubscription;
  let fixture: ComponentFixture<TemperatureSubscription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemperatureSubscription],
    }).compileComponents();

    fixture = TestBed.createComponent(TemperatureSubscription);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
