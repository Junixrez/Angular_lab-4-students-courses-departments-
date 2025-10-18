import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../_services/course';
import { Course } from '../../_models/course';
import { CourseComponent } from '../course/course';
import { CreateCourse } from '../create-course/create-course';

@Component({
  selector: 'app-courses',
  imports: [CourseComponent, CreateCourse],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
  providers: [CourseService],
})
export class Courses implements OnInit {
  courses: Course[] = [];
  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courses = this.courseService.getAll();
  }
}
