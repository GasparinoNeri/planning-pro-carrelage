import { Injectable, signal } from '@angular/core';
import { RendezVous, RendezVousFormData } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class RendezVousService {
  rendezVous = signal<RendezVous[]>([]);

  constructor(private electron: ElectronService) {}

  async loadRendezVous(): Promise<void> {
    const data = await this.electron.getApi().getRendezVous();
    this.rendezVous.set(data);
  }

  async createRendezVous(data: RendezVousFormData): Promise<void> {
    await this.electron.getApi().createRendezVous(data);
    await this.loadRendezVous();
  }

  async deleteRendezVous(id: number): Promise<void> {
    await this.electron.getApi().deleteRendezVous(id);
    await this.loadRendezVous();
  }
}