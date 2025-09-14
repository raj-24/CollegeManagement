import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { FacultyService } from '../../services/faculty.service';
import { Faculty } from '../../models/faculty';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-faculty',
  templateUrl: './faculty.component.html',
  styleUrl: './faculty.component.scss',
  imports: [CommonModule, MatTableModule,FormsModule],
})
export class FacultyComponent {
  searchQuery: string = '';
facultyList: Faculty[] = [];
displayedColumns: string[] = ['id', 'name', 'department', 'email'];
  constructor(private facultyService: FacultyService) {}

  ngOnInit(): void {
    this.facultyService.getallfaculty().subscribe(data => {
      this.facultyList = data;
    });
  }
  searchFaculty(){
    this.facultyService.searchFaculty(this.searchQuery).subscribe(data => {
      this.facultyList = data;
    });
  }
}
