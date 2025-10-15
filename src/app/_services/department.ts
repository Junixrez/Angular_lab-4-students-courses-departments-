import { Injectable } from '@angular/core';
import { Department } from '../_models/department';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  departments: Department[] = [
        {
          id: 1,
          name: "IT"
        },
        {
          id: 2,
          name: "HR"
        },
        {
          id: 3,
          name: "M"
        },
      ];
  
      getAll() {
        return this.departments;
      }
      getDepartmentsCounts(){
        
        return this.departments.length;
      }
      getById(id: number): Department | undefined {
        return this.departments.find(x => x.id === id);
      }
      add(department: Department) {
        this.departments.push(department);
      }
}
