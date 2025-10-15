import { Component } from '@angular/core';
import { CreateStudent } from "../create-student/create-student";
import { StudentComponent } from "../student/student";
import { StudentService } from '../../_services/student';
import { Student } from '../../_models/student';

@Component({
  selector: 'app-students',
  imports: [CreateStudent, StudentComponent],
  templateUrl: './students.html',
  styleUrl: './students.css',
  providers: [StudentService]
})
export class Students {
  students: Student[] = []
      constructor(private studentService: StudentService){}
    
      ngOnInit(): void {
        this.students = this.studentService.getAll();
      }
}
