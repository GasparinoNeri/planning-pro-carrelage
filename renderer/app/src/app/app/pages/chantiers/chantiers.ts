import { Component, OnInit, computed, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ChantierService } from '../../services/chantier.service';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-chantiers',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './chantiers.html',
  styleUrl: './chantiers.css'
})
export class Chantiers implements OnInit {
  private chantierService = inject(ChantierService);
  private clientService = inject(ClientService);
  private fb = inject(FormBuilder);

  chantiers = this.chantierService.chantiers;
  clients = this.clientService.clients;

  totalChantiers = computed(() => this.chantiers().length);

  form = this.fb.group({
    nom: ['', Validators.required],
    adresse: ['', Validators.required],
    statut: ['En attente', Validators.required],
    clientId: [0, Validators.required]
  });

  async ngOnInit(): Promise<void> {
    await this.clientService.loadClients();
    await this.chantierService.loadChantiers();
  }

  async ajouterChantier(): Promise<void> {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    await this.chantierService.createChantier({
      nom: value.nom ?? '',
      adresse: value.adresse ?? '',
      statut: value.statut ?? '',
      clientId: Number(value.clientId)
    });

    this.form.reset({
      nom: '',
      adresse: '',
      statut: 'En attente',
      clientId: 0
    });
  }

  async supprimerChantier(id: number): Promise<void> {
    await this.chantierService.deleteChantier(id);
  }
}