import { Component, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { authSelector } from '../../../../store/selectors/auth.selectors';
import { AuthState } from '../../../../store/app.state';
import { Subscription } from 'rxjs';
import { ShortenPipe } from '../../../../core/pipes/shorten.pipe';
import { MatGridListModule } from '@angular/material/grid-list';
import {
  CardComponentValue,
  CardComponent,
} from '../../../../shared/components/card/card.component';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-home',
  imports: [
    ShortenPipe,
    MatGridListModule,
    CommonModule,
    CardComponent,
    BaseChartDirective,
    MatCardModule,
    MatListModule,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  subscriptions: Array<Subscription> = [];

  authStateString!: AuthState;

  cards: CardComponentValue[] = [];

  loginActivityData: ChartConfiguration<'line'>['data'] = {
    labels: [
      'Aug 24',
      'Aug 25',
      'Aug 26',
      'Aug 27',
      'Aug 28',
      'Aug 29',
      'Aug 30',
    ],
    datasets: [
      {
        label: 'Logins',
        data: [120, 98, 150, 80, 175, 200, 160],
        borderColor: '#4F46E5',
        backgroundColor: 'rgba(79,70,229,0.2)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  // Pie Chart Data
  userRoleData: ChartConfiguration<'pie'>['data'] = {
    labels: ['Admin', 'Editor', 'Viewer', 'Contributor'],
    datasets: [
      {
        data: [45, 80, 120, 30],
        backgroundColor: ['#EF4444', '#3B82F6', '#10B981', '#F59E0B'],
      },
    ],
  };

  // Bar Chart Data
  topApplicationsData: ChartConfiguration<'bar'>['data'] = {
    labels: [
      'BlogApp',
      'E-Commerce',
      'AdminDashboard',
      'LearningPortal',
      'HRSystem',
    ],
    datasets: [
      {
        label: 'Users',
        data: [150, 220, 90, 180, 60],
        backgroundColor: [
          '#3B82F6',
          '#10B981',
          '#F59E0B',
          '#8B5CF6',
          '#EF4444',
        ],
      },
    ],
  };
  recentActivities = [
    {
      timestamp: '2025-08-30T09:15:00Z',
      user: 'Alice',
      action: 'assigned',
      details: 'Alice was assigned the role Admin in BlogApp',
    },
    {
      timestamp: '2025-08-30T08:50:00Z',
      user: 'System',
      action: 'created',
      details: "New application 'LearningPortal' was registered",
    },
    {
      timestamp: '2025-08-29T19:20:00Z',
      user: 'Bob',
      action: 'removed',
      details: 'Bob was removed from E-Commerce application',
    },
    {
      timestamp: '2025-08-29T18:00:00Z',
      user: 'Charlie',
      action: 'added',
      details: "New role 'Contributor' created in HRSystem",
    },
    {
      timestamp: '2025-08-29T12:10:00Z',
      user: 'Alice',
      action: 'login',
      details: 'Successful login into AdminDashboard',
    },
    {
      timestamp: '2025-08-29T11:55:00Z',
      user: 'David',
      action: 'failed-login',
      details: '3 failed login attempts on BlogApp',
    },
  ];

  constructor(private store: Store) {
    this.cards.push({
      hideCardHeader: false,
      hideCardTitleGroup: false,
      hideCardTitle: false,
      cardTitleContent: 'Total Applications : 18',
      hideCardSubtitle: true,
      cardSubtitle: '',
      hideCardImage: true,
      cardImageSrc: '',
      cardImageAlt: '',
      hideCardContent: true,
      cardContent: '',
    });
    this.cards.push({
      hideCardHeader: false,
      hideCardTitleGroup: false,
      hideCardTitle: false,
      cardTitleContent: 'Total Users : 108',
      hideCardSubtitle: true,
      cardSubtitle: '',
      hideCardImage: true,
      cardImageSrc: '',
      cardImageAlt: '',
      hideCardContent: true,
      cardContent: 'Total Users: 108',
    });
    this.cards.push({
      hideCardHeader: false,
      hideCardTitleGroup: false,
      hideCardTitle: false,
      cardTitleContent: 'Total Roles : 108',
      hideCardSubtitle: true,
      cardSubtitle: '',
      hideCardImage: true,
      cardImageSrc: '',
      cardImageAlt: '',
      hideCardContent: true,
      cardContent: 'Total Roles: 108',
    });
    this.cards.push({
      hideCardHeader: false,
      hideCardTitleGroup: false,
      hideCardTitle: false,
      cardTitleContent: 'Active Sessions : 108',
      hideCardSubtitle: true,
      cardSubtitle: '',
      hideCardImage: true,
      cardImageSrc: '',
      cardImageAlt: '',
      hideCardContent: true,
      cardContent: 'Active Sessions: 108',
    });
  }
  ngOnDestroy(): void {
    this.subscriptions.forEach((x) => x.unsubscribe());
  }
  ngOnInit(): void {
    let authSub = this.store.select(authSelector).subscribe({
      next: (data) => {
        console.log(data);
        this.authStateString = data;
      },
      error: (err) => {
        alert(err);
      },
    });
    this.subscriptions.push(authSub);
  }
}
