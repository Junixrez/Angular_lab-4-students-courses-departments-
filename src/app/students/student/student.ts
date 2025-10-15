import { Component, Input } from '@angular/core';
import { CardModule } from 'primeng/card';
import { StudentService } from '../../_services/student';
import { Student } from '../../_models/student';
@Component({
  selector: 'app-student',
  imports: [CardModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class StudentComponent {
  @Input() id!: number;
  student?: Student;
  constructor(public studentService: StudentService){}

  ngOnInit() {
    this.student = this.studentService.getById(this.id);
    
  }
}
