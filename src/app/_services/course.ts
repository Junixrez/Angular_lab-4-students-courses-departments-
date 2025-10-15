import { Injectable } from '@angular/core';
import { Course } from '../_models/task';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
    courses: Course[] = [
      {
        id: 1,
        name: "JS"
      },
      {
        id: 2,
        name: "Angular"
      },
      {
        id: 3,
        name: "React"
      },
    ];



    getAll() {
      return this.courses;
    }

    getCoursesCount(){
      return this.courses.length;
    }

    getById(id: number){
      return this.courses.filter(x => x.id === id)[0] ;
    }

    add(course: Course) {
      this.courses.push(course);
    }
}
