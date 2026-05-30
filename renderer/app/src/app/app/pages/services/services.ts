import { Component, OnInit, computed, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ServiceService } from '../../services/service.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class Services implements OnInit {
  private serviceService = inject(ServiceService);
  private fb = inject(FormBuilder);

  services = this.serviceService.services;
  totalServices = computed(() => this.services().length);

  form = this.fb.group({
  nom: ['', Validators.required],
  prix: [0, [Validators.required, Validators.min(0)]],
  surface: [0]
  });

  async ngOnInit(): Promise<void> {
    await this.serviceService.loadServices();
  }

  async ajouterService(): Promise<void> {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    await this.serviceService.createService({
      nom: value.nom ?? '',
      prix: Number(value.prix ?? 0),
      surface: Number(value.surface ?? 0)
    });

    this.form.reset({
      nom: '',
      prix: 0
    });
    
  }

  async supprimerService(id: number): Promise<void> {
    await this.serviceService.deleteService(id);
  }
}