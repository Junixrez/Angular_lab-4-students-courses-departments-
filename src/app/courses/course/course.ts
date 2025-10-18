import { Component, Input, OnInit } from '@angular/core';
import { CourseService } from '../../_services/course';
import { Course } from '../../_models/course';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-course',
  imports: [CardModule],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class CourseComponent implements OnInit {
  @Input() id!: number;
  course?: Course;
  constructor(public courseService: CourseService) {}

  ngOnInit() {
    this.course = this.courseService.getById(this.id);
  }
}
