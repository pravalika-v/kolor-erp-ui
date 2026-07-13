import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardService } from './dashboard.service';
import { DashboardResponse } from './dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  private dashboardService = inject(DashboardService);

  dashboard?: DashboardResponse;

  loading = true;

  ngOnInit(): void {

    this.dashboardService.getDashboard()
      .subscribe({

        next: response => {

          this.dashboard = response.data;

          this.loading = false;

        },

        error: () => {

          this.loading = false;

        }

      });

  }

}