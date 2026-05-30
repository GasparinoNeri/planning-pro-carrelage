import { Injectable, signal } from '@angular/core';
import { Service, ServiceFormData } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class ServiceService {
  services = signal<Service[]>([]);

  constructor(private electron: ElectronService) {}

  async loadServices(): Promise<void> {
    const services = await this.electron.getApi().getServices();
    this.services.set(services);
  }

  async createService(data: ServiceFormData): Promise<void> {
    await this.electron.getApi().createService(data);
    await this.loadServices();
  }

  async deleteService(id: number): Promise<void> {
    await this.electron.getApi().deleteService(id);
    await this.loadServices();
  }
}