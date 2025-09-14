import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StudentComponent } from './student.component';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { StudentService } from '../../services/student.service';
import { of } from 'rxjs';

describe('StudentComponent', () => {
  let component: StudentComponent;
  let fixture: ComponentFixture<StudentComponent>;
  let studentService: StudentService;

  beforeEach(async () => {
    const studentServiceMock = {
      getStudents: () => of([
        { name: 'Alice Smith', gender: 'Female', subjects: [{ subject_name: 'Math', marks_obtained: 85 }, { subject_name: 'Science', marks_obtained: 90 }] },
        { name: 'Bob Johnson', gender: 'Male', subjects: [{ subject_name: 'Math', marks_obtained: 78 }, { subject_name: 'History', marks_obtained: 88 }] }
      ]),
      searchStudents: (query: string) => of([
        { name: 'Alice Smith', gender: 'Female', subjects: [{ subject_name: 'Math', marks_obtained: 85 }, { subject_name: 'Science', marks_obtained: 90 }] }
      ])
    };

    await TestBed.configureTestingModule({
      imports: [
        StudentComponent,
        MatTableModule,
        MatSortModule,
        MatChipsModule, // Add this
        MatInputModule,
        MatButtonModule,
        MatProgressSpinnerModule,
        FormsModule,
        NoopAnimationsModule
      ],
      providers: [
        { provide: StudentService, useValue: studentServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentComponent);
    component = fixture.componentInstance;
    studentService = TestBed.inject(StudentService);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch students on init', () => {
    spyOn(studentService, 'getStudents').and.callThrough();
    component.ngOnInit();
    expect(studentService.getStudents).toHaveBeenCalled();
    expect(component.students.data.length).toBe(2);
  });

  it('should search students by query', () => {
    spyOn(studentService, 'searchStudents').and.callThrough();
    component.searchQuery = 'Alice';
    component.searchStudents();
    expect(studentService.searchStudents).toHaveBeenCalledWith('Alice');
    expect(component.students.data.length).toBe(1);
    expect(component.students.data[0].name).toBe('Alice Smith');
  });

  it('should reset search', () => {
    component.searchQuery = 'Alice';
    component.searchStudents();
    expect(component.students.data.length).toBe(1);

    component.resetSearch();
    expect(component.searchQuery).toBe('');
    expect(component.students.data.length).toBe(2);
  });
});