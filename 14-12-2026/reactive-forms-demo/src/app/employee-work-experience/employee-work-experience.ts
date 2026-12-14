import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-employee-work-experience',
  styleUrl: './employee-work-experience.css',
  templateUrl: './employee-work-experience.html',
})
export class EmployeeWorkExperience {
  createWorkExperience = () => new FormGroup({
    companyName: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    designation: new FormControl('', [
      Validators.required
    ]),

    yearsOfExperience: new FormControl('', [
      Validators.required,
      Validators.min(0)
    ]),

    previousSalary: new FormControl('', [
      Validators.required,
      Validators.min(0)
    ])
  });

  workExperienceForm  = new FormGroup({
    name: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    workExperience: new FormArray([
      this.createWorkExperience()
    ])

  });

  get workExperience() {
    return this.workExperienceForm.controls.workExperience;
  }

  addWorkExperience = () => {
    this.workExperience.push(this.createWorkExperience());
  }

  removeWorkExperience = (index: number) => {
    this.workExperience.removeAt(index);
  }

  get totalCompanies() {
    return this.workExperience.controls.length;
  }

  get totalWorkExperience() {
    return this.workExperience.controls.reduce((total, group) => {
      return total + (Number(group.get('yearsOfExperience')?.value) || 0);
    }, 0);
  }

  submitOrder = () => {
    if (this.workExperienceForm.valid && this.totalCompanies > 0) {
      console.log(this.workExperienceForm.value);
      console.log('Total Work Experience:', this.totalWorkExperience);
    }
  }
}
