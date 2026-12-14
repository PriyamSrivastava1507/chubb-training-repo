import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductEditDetails } from './product-edit-details';

describe('ProductEditDetails', () => {
  let component: ProductEditDetails;
  let fixture: ComponentFixture<ProductEditDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductEditDetails],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductEditDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
