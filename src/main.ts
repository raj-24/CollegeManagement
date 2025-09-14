import { bootstrapApplication } from '@angular/platform-browser';
import {
  Chart,
  BarController,
  BarElement,
  PieController,
  ArcElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// Register Chart.js components
Chart.register(
  BarController,
  BarElement,
  PieController,
  ArcElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

// Bootstrap the application
bootstrapApplication(AppComponent, appConfig).catch((err) =>
  console.error(err)
);