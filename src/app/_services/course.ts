import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Course } from '../_models/course';

const STORAGE_KEY = 'app_courses_v1';

function readFromStorage(): Course[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Course[];
  } catch (e) {
    console.warn('Failed to read courses from storage', e);
    return null;
  }
}

function writeToStorage(items: Course[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (e) {
    console.warn('Failed to write courses to storage', e);
  }
}

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private _courses: Course[] = [
    { id: 1, name: 'JS' },
    { id: 2, name: 'Angular' },
    { id: 3, name: 'React' },
  ];

  private coursesSubject = new BehaviorSubject<Course[]>(readFromStorage() ?? [...this._courses]);
  courses$: Observable<Course[]> = this.coursesSubject.asObservable();

  getAll(): Course[] {
    return [...this.coursesSubject.getValue()];
  }

  getCoursesCount(): number {
    return this.coursesSubject.getValue().length;
  }

  getById(id: number): Course | undefined {
    return this.coursesSubject.getValue().find((x) => x.id === id);
  }

  add(course: Course): Course {
    const items = this.coursesSubject.getValue();
    const maxId = items.length ? Math.max(...items.map((c) => c.id)) : 0;
    const id = course && (course as any).id ? course.id : maxId + 1;
    const toAdd: Course = { id, name: course.name };
    const next = [...items, toAdd];
    writeToStorage(next);
    this.coursesSubject.next(next);
    return toAdd;
  }

  update(course: Course) {
    const items = this.coursesSubject.getValue();
    const index = items.findIndex((c) => c.id === course.id);
    if (index !== -1) {
      const next = [...items];
      next[index] = course;
      writeToStorage(next);
      this.coursesSubject.next(next);
    }
  }

  delete(id: number) {
    const next = this.coursesSubject.getValue().filter((c) => c.id !== id);
    writeToStorage(next);
    this.coursesSubject.next(next);
  }
}
