import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, FormArray } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-customer-form',
  styleUrl: './customer-form.css',
  templateUrl: './customer-form.html',
})
export class CustomerForm {
  customerForm = new FormGroup ({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    mobile: new FormControl('', [
      Validators.required,
      Validators.pattern('^[0-9]{10}$')
    ]),

    addresses: new FormArray([
      new FormControl('', Validators.required)
    ])

  });

  get addresses() {
    return this.customerForm.controls.addresses;
  }

  addAddress = () => {
    this.customerForm.controls.addresses.push(
      new FormControl('', Validators.required)
    );
  };

  removeAddress = (index: number) => {
    this.customerForm.controls.addresses.removeAt(index);
  };

  clearAllAddresses = () => {
    this.customerForm.controls.addresses.clear();
  };

  submitForm = () => {
    if (this.customerForm.valid) {
      console.log(this.customerForm.value);
    }
  }

}
