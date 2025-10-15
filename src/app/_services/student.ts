import { Injectable } from '@angular/core';
import { Student } from '../_models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  students: Student[] = [
        {
          id: 1,
          name: "Moaz"
        },
        {
          id: 2,
          name: "Sayed"
        },
        {
          id: 3,
          name: "Ali"
        },
      ];
  
      getAll() {
        return this.students;
      }

      getStudentsCounts(){
        return this.students.length;
      }
      
      getById(id: number): Student | undefined {
        return this.students.find(x => x.id === id);
      }

      add(student: Student) {
        this.students.push(student);
      }
}
