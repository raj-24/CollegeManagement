import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { StudentService } from '../../services/student.service';
import { Student } from '../../models/student';
import { AddStudentComponent } from '../addstudent/addstudent.component';

@Component({
  standalone: true,
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatInputModule,
    MatButtonModule,
    MatSortModule,
    MatProgressSpinnerModule,
    AddStudentComponent
  ]
})
export class StudentComponent implements OnInit {
  students: MatTableDataSource<Student> = new MatTableDataSource<Student>([]);
  displayedColumns: string[] = ['id', 'name', 'gender', 'subjects'];
  searchQuery: string = '';
  isLoading: boolean = false;
  originalStudents: Student[] = [];
  showAddForm: boolean = false;
  private tempStudentIdCounter = -1; 
  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.fetchStudents();
    this.students.sort = this.sort;
  }

  fetchStudents(): void {
    this.isLoading = true;
    this.studentService.getStudents().subscribe({
      next: (data) => {
        console.log('Fetched students:', data);
        this.originalStudents = data;
        this.students.data = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error fetching students:', err);
        this.isLoading = false;
      }
    });
  }

  searchStudents(): void {
    if (!this.searchQuery.trim()) {
      this.resetSearch();
      return;
    }
    this.isLoading = true;
    this.studentService.searchStudents(this.searchQuery).subscribe({
      next: (data) => {
        this.students.data = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error searching students:', err);
        this.isLoading = false;
      }
    });
  }

  resetSearch(): void {
    this.searchQuery = '';
    this.isLoading = true;
    this.students.data = [...this.originalStudents];
    this.isLoading = false;
  }

  toggleAddForm(): void {
    this.showAddForm = !this.showAddForm;
  }

onStudentAdded(student: Partial<Student>): void {
    this.isLoading = true;
    // Create a temporary student with a unique negative studentId
    const tempStudent: Student = {
      studentId: this.tempStudentIdCounter--,
      name: student.name!,
      age: student.age!,
      gender: student.gender!,
      address: student.address!,
      subjects: student.subjects!
    };
    this.originalStudents.push(tempStudent);
    this.students.data = [...this.originalStudents];

    console.log('Student to add:', student);
    this.studentService.addStudent(student).subscribe({
      next: (newStudent) => {
        console.log('New student from API:', newStudent);
        // Remove the temporary student
        this.originalStudents = this.originalStudents.filter(s => s.studentId !== tempStudent.studentId);
        // Add the new student with the proper studentId
        this.originalStudents.push(newStudent);
        this.students.data = [...this.originalStudents];
        this.isLoading = false;
        this.showAddForm = false; // Hide form after successful submission
      },
      error: (err) => {
        console.error('Error adding student:', err);
        // Remove the temporary student on error
        this.originalStudents = this.originalStudents.filter(s => s.studentId !== tempStudent.studentId);
        this.students.data = [...this.originalStudents];
        this.isLoading = false;
      }
    });
  }


  onCancel(): void {
    this.showAddForm = false;
  }
}