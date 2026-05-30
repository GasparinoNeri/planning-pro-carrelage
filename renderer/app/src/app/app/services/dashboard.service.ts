import { Injectable, signal } from '@angular/core';
import { DashboardStats } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  stats = signal<DashboardStats>({
    clients: 0,
    rendezVous: 0,
    chantiers: 0,
    devis: 0,
    taches: 0
  });

  constructor(private electron: ElectronService) {}

  async loadStats(): Promise<void> {
    const data = await this.electron.getApi().getDashboardStats();
    this.stats.set(data);
  }
}