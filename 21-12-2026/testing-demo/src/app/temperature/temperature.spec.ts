import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Temperature } from './temperature';

describe('Temperature', () => {
  let component: Temperature;
  let fixture: ComponentFixture<Temperature>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Temperature],
    }).compileComponents();

    fixture = TestBed.createComponent(Temperature);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have initial temperature set to default', () => {
    const defaultTemperature = component['defaultTemperature'];
    expect(component.currentTemperature()).toBe(defaultTemperature);
  });

  it('should increase temperature', () => {
    const initialTemperature = component.currentTemperature();
    component.increaseTemperature();
    expect(component.currentTemperature()).toBe(initialTemperature + 1);
  });
  
  it('should decrease temperature', () => {
    const initialTemperature = component.currentTemperature();
    component.decreaseTemperature();
    expect(component.currentTemperature()).toBe(initialTemperature - 1);
  });
  
  it('should reset temperature', () => {
    const defaultTemperature = component['defaultTemperature'];
    component.increaseTemperature();
    component.resetTemperature();
    expect(component.currentTemperature()).toBe(defaultTemperature);
  });

  it('should not increase temperature beyond max', () => {
    const maxTemperature = component['maxTemperature'];
    component.setTemperature(maxTemperature);
    component.increaseTemperature();
    expect(component.currentTemperature()).toBe(maxTemperature);
  });
  
  it('should not decrease temperature below min', () => {
    const minTemperature = component['minTemperature'];
    component.setTemperature(minTemperature);
    component.decreaseTemperature();
    expect(component.currentTemperature()).toBe(minTemperature);
  });

  it('should increment when button is clicked', ()=> {
    const initialTemperature = component.currentTemperature();
    const increaseButton = fixture.nativeElement.querySelector('#increase-temperature') as HTMLButtonElement;;
    increaseButton.click();
    fixture.detectChanges();
    const temperatureDisplay = fixture.nativeElement.querySelector('#current-temperature') as HTMLElement;
    expect(temperatureDisplay.textContent.trim()).toBe(`Current Temperature: ${initialTemperature + 1}°C`);
  })

  it('should decrement when button is clicked', ()=> {
    const initialTemperature = component.currentTemperature();
    const decreaseButton = fixture.nativeElement.querySelector('#decrease-temperature') as HTMLButtonElement;
    decreaseButton.click();
    fixture.detectChanges();
    const temperatureDisplay = fixture.nativeElement.querySelector('#current-temperature') as HTMLElement;
    expect(temperatureDisplay.textContent.trim()).toBe(`Current Temperature: ${initialTemperature - 1}°C`);
  });
});
