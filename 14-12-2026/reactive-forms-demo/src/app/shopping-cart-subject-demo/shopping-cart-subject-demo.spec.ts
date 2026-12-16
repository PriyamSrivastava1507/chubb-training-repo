import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShoppingCartSubjectDemo } from './shopping-cart-subject-demo';

describe('ShoppingCartSubjectDemo', () => {
  let component: ShoppingCartSubjectDemo;
  let fixture: ComponentFixture<ShoppingCartSubjectDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShoppingCartSubjectDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(ShoppingCartSubjectDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
