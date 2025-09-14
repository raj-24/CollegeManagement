import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { StudentService } from '../../services/student.service';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { FacultyService } from '../../services/faculty.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, BaseChartDirective, MatCardModule, MatListModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  public barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [{ data: [], label: 'Total Marks' }]
  };
  public barChartType: ChartType = 'bar';
  public barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 1.5,
    plugins: {
      legend: { display: true, position: 'top' },
      title: { display: true, text: 'Student Marks', font: { size: 16 } }
    },
    scales: {
      x: {
        type: 'category',
        title: { display: true, text: 'Students' }
      },
      y: {
        type: 'linear',
        beginAtZero: true,
        suggestedMin: 200,
        suggestedMax: 300,
        title: { display: true, text: 'Marks' }
      }
    }
  };

  public pieChartData: ChartData<'pie'> = {
    labels: [],
    datasets: [{ data: [] }]
  };
  public pieChartType: ChartType = 'pie';
  public pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 1.5,
    plugins: {
      legend: { display: true, position: 'bottom' },
      title: { display: true, text: 'Faculty Distribution by Department', font: { size: 16 } },
      tooltip: {
        callbacks: {
          label: (context) => `${context.label}: ${context.raw} faculty`
        }
      }
    }
  };
  public isBrowser: boolean;

  constructor(
    private studentService: StudentService,
    private facultyService: FacultyService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.studentService.getStudentMarksSummary().subscribe({
        next: (data) => {
          console.log('Marks summary data:', data);
          // Define colors for bars (one per student)
          const colors = [
            'rgba(255, 99, 132, 0.5)',  // Red
            'rgba(54, 162, 235, 0.5)',  // Blue
            'rgba(255, 206, 86, 0.5)',  // Yellow
            'rgba(75, 192, 192, 0.5)',  // Teal
            'rgba(153, 102, 255, 0.5)', // Purple
            'rgba(255, 159, 64, 0.5)',  // Orange
            'rgba(199, 199, 199, 0.5)', // Gray
            'rgba(83, 102, 255, 0.5)',  // Indigo
            'rgba(255, 99, 255, 0.5)',  // Pink
            'rgba(99, 255, 132, 0.5)'   // Green
          ];
          const borderColors = colors.map(color => color.replace('0.5', '1'));

          this.barChartData = {
            labels: data.map((d) => d.name),
            datasets: [
              {
                data: data.map((d) => d.totalMarks),
                label: 'Total Marks',
                backgroundColor: data.map((_, index) => colors[index % colors.length]),
                borderColor: data.map((_, index) => borderColors[index % borderColors.length]),
                borderWidth: 1
              }
            ]
          };
        },
        error: (err) => console.error('Error fetching marks summary:', err)
      });

      // Faculty pie chart
      this.facultyService.getallfaculty()
        .pipe(
          map((facultyList) => {
            const departmentCounts = facultyList.reduce((acc, faculty) => {
              acc[faculty.department] = (acc[faculty.department] || 0) + 1;
              return acc;
            }, {} as { [key: string]: number });
            return {
              labels: Object.keys(departmentCounts),
              data: Object.values(departmentCounts)
            };
          })
        )
        .subscribe({
          next: ({ labels, data }) => {
            // Define colors for pie slices (one per department)
            const colors = [
              'rgba(255, 99, 132, 0.5)',  // Red
              'rgba(54, 162, 235, 0.5)',  // Blue
              'rgba(255, 206, 86, 0.5)',  // Yellow
              'rgba(75, 192, 192, 0.5)',  // Teal
              'rgba(153, 102, 255, 0.5)', // Purple
              'rgba(255, 159, 64, 0.5)',  // Orange
              'rgba(199, 199, 199, 0.5)', // Gray
              'rgba(83, 102, 255, 0.5)',  // Indigo
              'rgba(255, 99, 255, 0.5)',  // Pink
              'rgba(99, 255, 132, 0.5)'   // Green
            ];
            const borderColors = colors.map(color => color.replace('0.5', '1'));

            this.pieChartData = {
              labels,
              datasets: [
                {
                  data,
                  backgroundColor: labels.map((_, index) => colors[index % colors.length]),
                  borderColor: labels.map((_, index) => borderColors[index % borderColors.length]),
                  borderWidth: 1
                }
              ]
            };
          },
          error: (err) => console.error('Error fetching faculty data:', err)
        });
    }
  }
}