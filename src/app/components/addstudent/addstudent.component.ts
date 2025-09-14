import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Student, Subject, Address } from '../../models/student';

@Component({
  standalone: true,
  selector: 'app-addstudent',
  templateUrl: './addstudent.component.html',
  styleUrls: ['./addstudent.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule
  ]
})
export class AddStudentComponent {
  @Output() studentAdded = new EventEmitter<Student>();
  @Output() cancel = new EventEmitter<void>();

  student: Student = {
    studentId: 0, // Will be set by the backend
    name: '',
    age: 0,
    gender: '',
    address: {
      street: '',
      city: '',
      state: '',
      pincode: ''
    },
    subjects: []
  };

  newSubject: Subject = {
    subject_name: '',
    subject_code: '',
    marks_obtained: 0
  };

  genders: string[] = ['Male', 'Female', 'Other'];

  addSubject(): void {
    if (this.newSubject.subject_name && this.newSubject.subject_code && this.newSubject.marks_obtained >= 0) {
      this.student.subjects.push({ ...this.newSubject });
      this.newSubject = { subject_name: '', subject_code: '', marks_obtained: 0 }; // Reset form
    }
  }

  removeSubject(index: number): void {
    this.student.subjects.splice(index, 1);
  }

  onCancel(): void {
    this.cancel.emit();
    this.resetForm();
  }

  onSubmit(): void {
    this.studentAdded.emit(this.student);
    this.resetForm();
  }

  private resetForm(): void {
    this.student = {
      studentId: 0,
      name: '',
      age: 0,
      gender: '',
      address: {
        street: '',
        city: '',
        state: '',
        pincode: ''
      },
      subjects: []
    };
    this.newSubject = { subject_name: '', subject_code: '', marks_obtained: 0 };
  }
}