import { Component, OnInit, computed, inject } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { StatCard } from '../../components/stat-card/stat-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [StatCard],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class Dashboard implements OnInit {
  private dashboardService = inject(DashboardService);

  stats = this.dashboardService.stats;

  totalActivite = computed(() =>
    this.stats().clients +
    this.stats().rendezVous +
    this.stats().chantiers +
    this.stats().devis +
    this.stats().taches
  );

  async ngOnInit(): Promise<void> {
    await this.dashboardService.loadStats();
  }

  onCardClick(): void {
    console.log('Carte cliquée');
  }

}