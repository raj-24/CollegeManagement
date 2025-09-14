import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Faculty } from '../models/faculty';

@Injectable({
  providedIn: 'root'
})
export class FacultyService {
  private apiUrl = 'http://localhost:8080/getallfaculty';
  constructor(private http: HttpClient) {}

  getallfaculty(): Observable<Faculty[]> {
    return this.http.get<Faculty[]>(this.apiUrl);
  }

  searchFaculty(query:String):Observable<Faculty[]> {
    return this.http.get<Faculty[]>(`http://localhost:8080/facultysearch?query=${query}`);
  }
  
}
