import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AcountRegistration } from './acount-registration';

describe('AcountRegistration', () => {
  let component: AcountRegistration;
  let fixture: ComponentFixture<AcountRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcountRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(AcountRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
