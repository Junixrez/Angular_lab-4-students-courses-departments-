import { Component, Input, OnInit } from '@angular/core';
import { StudentService } from '../../_services/student';
import { Student } from '../../_models/student';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class StudentComponent implements OnInit {
  @Input() id!: number;
  student?: Student;
  isEditMode = false;

  constructor(
    public studentService: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.id || +this.route.snapshot.paramMap.get('id')!;
    this.student = this.studentService.getById(id);
  }

  save() {
    if (this.student) {
      if (this.isEditMode) {
        this.studentService.update(this.student);
        this.router.navigate(['/students']);
      }
    }
  }

  cancel() {
    this.router.navigate(['/students']);
  }
}
