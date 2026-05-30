import { Component, OnInit, computed, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RendezVousService } from '../../services/rendez-vous.service';
import { ClientService } from '../../services/client.service';
import { EmployeService } from '../../services/employe.service';
import { ServiceService } from '../../services/service.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-rendez-vous',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './rendez-vous.html',
  styleUrl: './rendez-vous.css'
})
export class RendezVous implements OnInit {
  private rendezVousService = inject(RendezVousService);
  private clientService = inject(ClientService);
  private employeService = inject(EmployeService);
  private serviceService = inject(ServiceService);
  private fb = inject(FormBuilder);

  rendezVous = this.rendezVousService.rendezVous;
  clients = this.clientService.clients;
  employes = this.employeService.employes;
  services = this.serviceService.services;

  totalRendezVous = computed(() => this.rendezVous().length);

  form = this.fb.group({
    clientId: [0, Validators.required],
    employeId: [0, Validators.required],
    date: ['', Validators.required],
    serviceIds: [[] as number[]]
  });

  async ngOnInit(): Promise<void> {
    await this.clientService.loadClients();
    await this.employeService.loadEmployes();
    await this.serviceService.loadServices();
    await this.rendezVousService.loadRendezVous();
  }

  toggleService(serviceId: number, checked: boolean): void {
    const current = this.form.value.serviceIds ?? [];

    if (checked) {
      this.form.patchValue({
        serviceIds: [...current, serviceId]
      });
    } else {
      this.form.patchValue({
        serviceIds: current.filter((id) => id !== serviceId)
      });
    }
  }

  async ajouterRendezVous(): Promise<void> {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    await this.rendezVousService.createRendezVous({
      clientId: Number(value.clientId),
      employeId: Number(value.employeId),
      date: value.date ?? '',
      serviceIds: value.serviceIds ?? []
    });

    this.form.reset({
      clientId: 0,
      employeId: 0,
      date: '',
      serviceIds: []
    });
  }

  async supprimerRendezVous(id: number): Promise<void> {
    await this.rendezVousService.deleteRendezVous(id);
  }
}