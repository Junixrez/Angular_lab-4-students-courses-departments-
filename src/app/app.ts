import { Component, signal } from '@angular/core';
import { Courses } from "./courses/courses/courses";
import { Departments } from "./departments/departments/departments";
import { Students } from "./students/students/students";

@Component({
  selector: 'app-root',
  imports: [Courses, Departments, Students],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lab-4');
}
