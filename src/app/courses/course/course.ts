import { Component, Input, OnInit } from '@angular/core';
import { CourseService } from '../../_services/course';
import { Course } from '../../_models/course';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course',
  imports: [FormsModule],
  templateUrl: './course.html',
  styleUrl: './course.css',
})
export class CourseComponent implements OnInit {
  @Input() id!: number;
  course?: Course;
  isEditMode = false;

  constructor(
    public courseService: CourseService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.id || +this.route.snapshot.paramMap.get('id')!;
    this.course = this.courseService.getById(id);
  }

  save() {
    if (this.course) {
      if (this.isEditMode) {
        this.courseService.update(this.course);
        this.router.navigate(['/courses']);
      }
    }
  }

  cancel() {
    this.router.navigate(['/courses']);
  }
}
