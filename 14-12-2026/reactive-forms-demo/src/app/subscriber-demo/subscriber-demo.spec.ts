import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubscriberDemo } from './subscriber-demo';

describe('SubscriberDemo', () => {
  let component: SubscriberDemo;
  let fixture: ComponentFixture<SubscriberDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubscriberDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(SubscriberDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
