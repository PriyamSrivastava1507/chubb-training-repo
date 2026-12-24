import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CourseService } from '../course-service';

@Component({
  imports: [RouterLink],
  selector: 'app-course-details',
  styleUrl: './course-details.css',
  templateUrl: './course-details.html',
})
export class CourseDetails {
  activatedRoute = inject(ActivatedRoute);
  courseService = inject(CourseService);
  courseId = this.activatedRoute.snapshot.paramMap.get('id');

  course = this.courseService.getCourseById(this.courseId);
}
