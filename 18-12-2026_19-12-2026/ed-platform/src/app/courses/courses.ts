import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CourseService } from '../course-service';
import { TitleCasePipe } from '@angular/common';

@Component({
  imports: [TitleCasePipe, RouterLink],
  selector: 'app-courses',
  styleUrl: './courses.css',
  templateUrl: './courses.html',
})
export class Courses {
  activatedRoute = inject(ActivatedRoute);
  courseService = inject(CourseService);

  selectCategory = 'all';
  courses = this.courseService.getCourses();

  constructor() {
    this.activatedRoute.queryParamMap.subscribe(params => {
      this.selectCategory = params.get('category') || 'all';
      this.courses = this.courseService.getCoursesByCategory(this.selectCategory);
    });
  }
}
