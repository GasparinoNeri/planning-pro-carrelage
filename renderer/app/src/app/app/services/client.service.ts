import { Injectable, signal } from '@angular/core';
import { Client, ClientFormData } from '../../../types/electron';
import { ElectronService } from './electron.service';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  clients = signal<Client[]>([]);

  constructor(private electron: ElectronService) {}

  async loadClients(): Promise<void> {
    const clients = await this.electron.getApi().getClients();
    this.clients.set(clients);
  }

  async createClient(data: ClientFormData): Promise<void> {
    await this.electron.getApi().createClient(data);
    await this.loadClients();
  }

  async deleteClient(id: number): Promise<void> {
    await this.electron.getApi().deleteClient(id);
    await this.loadClients();
  }

  async updateClient(id: number, data: ClientFormData): Promise<void> {
  await this.electron.getApi().updateClient(id, data);
  await this.loadClients();
}
}