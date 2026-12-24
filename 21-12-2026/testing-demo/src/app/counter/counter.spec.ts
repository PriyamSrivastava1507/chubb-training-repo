import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Counter } from './counter';

describe('Counter', () => {
  let component: Counter;
  let fixture: ComponentFixture<Counter>;

  //runs before every test (it block), so the component is re-initialized before every test 
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Counter],
    }).compileComponents();

    fixture = TestBed.createComponent(Counter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initially display zero', () => {

    expect(component.count()).toBe(0);

  });

  it('should increment the counter', () => {

    component.increment(); // Act

    expect(component.count()).toBe(1);

  });

  it('should decrement the counter', () => {

    component.decrement();

    expect(component.count()).toBe(-1);

  });

  // it('should increment when the button is clicked', () => {

  //   let button = fixture.nativeElement.querySelector('#increment');

  //   button.click();

  //   fixture.detectChanges();

  //   let heading = fixture.nativeElement.querySelector('#count');

  //   expect(heading.textContent.trim()).toBe('1');
  // });
});
