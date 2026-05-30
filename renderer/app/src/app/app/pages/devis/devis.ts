import { Component, OnInit, computed, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { DevisService } from '../../services/devis.service';
import { ClientService } from '../../services/client.service';
import { ChantierService } from '../../services/chantier.service';

@Component({
  selector: 'app-devis',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './devis.html',
  styleUrl: './devis.css'
})
export class Devis implements OnInit {
  private devisService = inject(DevisService);
  private clientService = inject(ClientService);
  private chantierService = inject(ChantierService);
  private fb = inject(FormBuilder);

  devis = this.devisService.devis;
  clients = this.clientService.clients;
  chantiers = this.chantierService.chantiers;

  totalDevis = computed(() => this.devis().length);
  totalMontant = computed(() =>
    this.devis().reduce((total, item) => total + item.montant, 0)
  );

  form = this.fb.group({
    montant: [0, [Validators.required, Validators.min(0)]],
    statut: ['Brouillon', Validators.required],
    clientId: [0, Validators.required],
    chantierId: [0]
  });

  async ngOnInit(): Promise<void> {
    await this.clientService.loadClients();
    await this.chantierService.loadChantiers();
    await this.devisService.loadDevis();
  }

  async ajouterDevis(): Promise<void> {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    await this.devisService.createDevis({
      montant: Number(value.montant ?? 0),
      statut: value.statut ?? 'Brouillon',
      clientId: Number(value.clientId),
      chantierId: Number(value.chantierId) || null
    });

    this.form.reset({
      montant: 0,
      statut: 'Brouillon',
      clientId: 0,
      chantierId: 0
    });
  }

  async supprimerDevis(id: number): Promise<void> {
    await this.devisService.deleteDevis(id);
  }
}