import { Injectable, signal } from '@angular/core';
import { Employe, EmployeFormData } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class EmployeService {
  employes = signal<Employe[]>([]);

  constructor(private electron: ElectronService) {}

  async loadEmployes(): Promise<void> {
    const employes = await this.electron.getApi().getEmployes();
    this.employes.set(employes);
  }

  async createEmploye(data: EmployeFormData): Promise<void> {
    await this.electron.getApi().createEmploye(data);
    await this.loadEmployes();
  }

  async deleteEmploye(id: number): Promise<void> {
    await this.electron.getApi().deleteEmploye(id);
    await this.loadEmployes();
  }
}