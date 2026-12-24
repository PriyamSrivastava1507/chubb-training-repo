import { Service } from '@angular/core';

@Service()
export class UserCourseService {
    userCourses = [
        { userId: 1, courseId: 101, progress: 50 },
        { userId: 1, courseId: 102, progress: 30 },

        { userId: 2, courseId: 103, progress: 70 },
        { userId: 2, courseId: 105, progress: 40 },

        { userId: 3, courseId: 106, progress: 60 },

        { userId: 4, courseId: 101, progress: 80 },
        { userId: 4, courseId: 104, progress: 50 },

        { userId: 5, courseId: 102, progress: 90 },
        { userId: 5, courseId: 105, progress: 20 },

        { userId: 6, courseId: 103, progress: 75 },
        { userId: 6, courseId: 106, progress: 55 }
    ];
    
    getUserCourses(userId: number) {
        return this.userCourses.filter(uc => uc.userId === userId);
    }
}
