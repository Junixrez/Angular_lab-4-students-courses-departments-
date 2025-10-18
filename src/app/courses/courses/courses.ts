import { Component, OnInit, OnDestroy } from '@angular/core';
import { CreateCourse } from '../create-course/create-course';
import { CourseService } from '../../_services/course';
import { Course } from '../../_models/course';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-courses',
  imports: [CreateCourse],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnInit, OnDestroy {
  courses: Course[] = [];
  private sub?: Subscription;

  constructor(private courseService: CourseService, private router: Router) {}

  ngOnInit(): void {
    this.sub = this.courseService.courses$.subscribe((list) => (this.courses = list));
  }

  deleteCourse(id: number) {
    if (confirm('Are you sure you want to delete this course?')) {
      this.courseService.delete(id);
    }
  }

  viewDetails(id: number) {
    this.router.navigate(['/courses/details', id]);
  }

  editCourse(id: number) {
    this.router.navigate(['/courses/edit', id]);
  }
  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
