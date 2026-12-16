import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DestroyHook } from './destroy-hook';

describe('DestroyHook', () => {
  let component: DestroyHook;
  let fixture: ComponentFixture<DestroyHook>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DestroyHook],
    }).compileComponents();

    fixture = TestBed.createComponent(DestroyHook);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
