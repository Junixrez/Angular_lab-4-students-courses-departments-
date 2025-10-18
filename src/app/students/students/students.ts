import { Component, OnInit, OnDestroy } from '@angular/core';
import { CreateStudent } from '../create-student/create-student';
import { StudentService } from '../../_services/student';
import { Student } from '../../_models/student';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-students',
  imports: [CreateStudent],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students implements OnInit, OnDestroy {
  students: Student[] = [];
  private sub?: Subscription;

  constructor(private studentService: StudentService, private router: Router) {}

  ngOnInit(): void {
    this.sub = this.studentService.students$.subscribe((list) => (this.students = list));
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.delete(id);
    }
  }

  viewDetails(id: number) {
    this.router.navigate(['/students/details', id]);
  }

  editStudent(id: number) {
    this.router.navigate(['/students/edit', id]);
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}
