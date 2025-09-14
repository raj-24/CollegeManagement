import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private apiBaseUrl = 'http://localhost:8080'; // 👈 Base URL for consistency
  private getAllStudentsUrl = `${this.apiBaseUrl}/getallstudents`;
  private searchStudentsUrl = `${this.apiBaseUrl}/search`;
  private marksSummaryUrl = `${this.apiBaseUrl}/marks-summary`; // 👈 Adjust to match backend
  private addStudentrl = `${this.apiBaseUrl}/addstudent`;

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.getAllStudentsUrl);
  }

  searchStudents(query: string): Observable<Student[]> {
    return this.http.get<Student[]>(`${this.searchStudentsUrl}?query=${query}`);
  }

    getStudentMarksSummary(): Observable<{ name: string; totalMarks: number }[]> {
    return this.http.get<{ name: string; totalMarks: number }[]>(this.marksSummaryUrl);
  }
  //addStudent(student: Student): Observable<Student> {
   // return this.http.post<Student>(this.addStudentrl, student);
   addStudent(student: Partial<Student>): Observable<Student> {
    // Explicitly exclude studentId from the payload
    const { studentId, ...studentData } = student;
    return this.http.post<Student>(`${this.addStudentrl}/addstudent`, studentData);
  }
}