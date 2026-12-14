 import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-acount-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './acount-registration.html',
  styleUrl: './acount-registration.css'
})
export class AcountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    mobileNumber: new FormControl('', [
      Validators.required,
      this.validateMobileNumber
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  }, {
    validators: this.passwordMatch
  });


  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }

  validateMobileNumber(control: AbstractControl): ValidationErrors | null {
    const number = control.value;

    if (!/^[0-9]{10}$/.test(number) || number.startsWith('0')) {
      return { invalidMobileNumber: true };
    }

    return null;
  }

  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}         