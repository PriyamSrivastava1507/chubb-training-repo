import { Component, inject } from '@angular/core';
import { Auth } from '../auth'; 
import { UserCourseService } from '../user-course-service';
import { CourseService } from '../course-service';

@Component({
  imports: [],
  selector: 'app-progress',
  styleUrl: './progress.css',
  templateUrl: './progress.html',
})
export class Progress {
  auth = inject(Auth);
  currentUser = this.auth.user;
  userCourseService = inject(UserCourseService);
  userCoursesInfo = this.currentUser() ? this.userCourseService.getUserCourses(this.currentUser()!.id) : [];
  courseService = inject(CourseService);
  userCourses = this.userCoursesInfo.map(uc => {
    const course = this.courseService.getCourseById(`${uc.courseId}`);
    return {
      ...uc,
      courseName: course?.name
    };
  });
}
