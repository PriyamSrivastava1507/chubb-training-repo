import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketsAdmin } from './tickets-admin';

describe('TicketsAdmin', () => {
  let component: TicketsAdmin;
  let fixture: ComponentFixture<TicketsAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketsAdmin],
    }).compileComponents();

    fixture = TestBed.createComponent(TicketsAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
