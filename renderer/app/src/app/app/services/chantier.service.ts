import { Injectable, signal } from '@angular/core';
import { Chantier, ChantierFormData } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class ChantierService {
  chantiers = signal<Chantier[]>([]);

  constructor(private electron: ElectronService) {}

  async loadChantiers(): Promise<void> {
    const data = await this.electron.getApi().getChantiers();
    this.chantiers.set(data);
  }

  async createChantier(data: ChantierFormData): Promise<void> {
    await this.electron.getApi().createChantier(data);
    await this.loadChantiers();
  }

  async deleteChantier(id: number): Promise<void> {
    await this.electron.getApi().deleteChantier(id);
    await this.loadChantiers();
  }
}