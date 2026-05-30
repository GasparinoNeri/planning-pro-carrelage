import { Injectable, signal } from '@angular/core';
import { Tache, TacheFormData } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class TacheService {
  taches = signal<Tache[]>([]);

  constructor(private electron: ElectronService) {}

  async loadTaches(): Promise<void> {
    const data = await this.electron.getApi().getTaches();
    this.taches.set(data);
  }

  async createTache(data: TacheFormData): Promise<void> {
    await this.electron.getApi().createTache(data);
    await this.loadTaches();
  }

  async deleteTache(id: number): Promise<void> {
    await this.electron.getApi().deleteTache(id);
    await this.loadTaches();
  }
}