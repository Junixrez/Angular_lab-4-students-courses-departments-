import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

import { StudentService } from '../../_services/student';
import { Student } from '../../_models/student';

@Component({
  selector: 'app-create-student',
  imports: [FormsModule, ButtonModule, InputTextModule],
  templateUrl: './create-student.html',
  styleUrl: './create-student.css'
})
export class CreateStudent {
  student: Student = {id: 0, name: ""};
    
      constructor(private studentService: StudentService){}
    
      onSubmit() {
        if(this.student.name !== ""){
          this.studentService.add({
            id: this.studentService.getStudentsCounts() + 1,
            name: this.student.name
          }); 
    
          this.student.name = "";
        }
      }
}
