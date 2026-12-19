import { Service } from '@angular/core';

@Service()
export class CourseService {
    courses = [
        {
            id: 101,
            name: 'Angular Fundamentals',
            category: 'Development',
            duration: '40 hours',
            fee: 5000
        },
        {
            id: 102,
            name: 'Azure Fundamentals',
            category: 'Cloud',
            duration: '24 hours',
            fee: 4000
        },
        {
            id: 103,
            name: 'Python Programming',
            category: 'Development',
            duration: '30 hours',
            fee: 3500
        },
        {
            id: 104,
            name: 'AWS Fundamentals',
            category: 'Cloud',
            duration: '25 hours',
            fee: 4500
        },
        {
            id: 105,
            name: 'SQL Fundamentals',
            category: 'Database',
            duration: '20 hours',
            fee: 3000
        },
        {
            id: 106,
            name: 'MongoDB',
            category: 'Database',
            duration: '15 hours',
            fee: 2500
        }
    ];

    getCourses() {
        return this.courses;
    }

    getCourseById(id: string | null) {
        if (!id) {
            return undefined;
        }

        const idNum = Number(id);

        if (isNaN(idNum)) {
            return undefined;
        }

        return this.courses.find(course => course.id === idNum);
    }

    getCoursesByCategory(category: string) {
        if (category === 'all') {
            return this.courses;
        }
        return this.courses.filter(course => course.category.toLowerCase() === category);
    }
}
