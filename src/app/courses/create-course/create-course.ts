import { Component, OnInit } from '@angular/core';
import { Course } from '../../_models/course';
import { CourseService } from '../../_services/course';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-create-course',
  imports: [FormsModule, InputTextModule, ButtonModule],
  templateUrl: './create-course.html',
  styleUrl: './create-course.css',
})
export class CreateCourse {
  course: Course = { id: 0, name: '' };

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {}

  onSubmit() {
    if (this.course.name !== '') {
      this.courseService.add({
        id: this.courseService.getCoursesCount() + 1,
        name: this.course.name,
      });

      this.course.name = '';
    }
  }
}
