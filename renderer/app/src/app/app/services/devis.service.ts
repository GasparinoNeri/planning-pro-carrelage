import { Injectable, signal } from '@angular/core';
import { Devis, DevisFormData } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class DevisService {
  devis = signal<Devis[]>([]);

  constructor(private electron: ElectronService) {}

  async loadDevis(): Promise<void> {
    const data = await this.electron.getApi().getDevis();
    this.devis.set(data);
  }

  async createDevis(data: DevisFormData): Promise<void> {
    await this.electron.getApi().createDevis(data);
    await this.loadDevis();
  }

  async deleteDevis(id: number): Promise<void> {
    await this.electron.getApi().deleteDevis(id);
    await this.loadDevis();
  }
}