/*import { Routes } from '@angular/router';
import { StudentComponent } from './components/student/student.component';
import { FacultyComponent } from './components/faculty/faculty.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'students', component: StudentComponent },
  { path: 'faculty', component: FacultyComponent },
  { path: 'dashboard', component: DashboardComponent }
];
*/
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      )
  },
  {
    path: 'students',
    loadComponent: () =>
      import('./components/student/student.component').then(
        (m) => m.StudentComponent
      )
  },
  {
    path: 'faculty',
    loadComponent: () =>
      import('./components/faculty/faculty.component').then(
        (m) => m.FacultyComponent
      )
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' } // Fallback for unknown routes
];