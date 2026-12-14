import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-student-list',
  styleUrl: './student-list.css',
  templateUrl: './student-list.html',
})
export class StudentList {
  students = [
    {name: 'Rahul', marks: 85},
    {name: 'Anjali', marks: 72},
    {name: 'Vikram', marks: 45},
    {name: 'Sonia', marks: 30},
    {name: 'Rohit', marks: 95}
  ]
}
