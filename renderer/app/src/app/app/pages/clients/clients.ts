import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ClientService } from '../../services/client.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './clients.html',
  styleUrl: './clients.css'
})
export class Clients implements OnInit {
  private clientService = inject(ClientService);
  private fb = inject(FormBuilder);

  clients = this.clientService.clients;

  totalClients = computed(() => this.clients().length);

  form = this.fb.group({
    nom: ['', Validators.required],
    telephone: [''],
    email: [''],
    adresse: ['']
  });

  async ngOnInit(): Promise<void> {
    await this.clientService.loadClients();
  }

  async ajouterClient(): Promise<void> {
  if (this.form.invalid) {
    return;
  }

  const value = this.form.getRawValue();

  const data = {
    nom: value.nom ?? '',
    telephone: value.telephone ?? '',
    email: value.email ?? '',
    adresse: value.adresse ?? ''
  };

  if (this.clientEnEditionId()) {
    await this.clientService.updateClient(
      this.clientEnEditionId()!,
      data
    );

    this.clientEnEditionId.set(null);
  } else {
    await this.clientService.createClient(data);
  }

  this.form.reset();
}

  async supprimerClient(id: number): Promise<void> {
    await this.clientService.deleteClient(id);
  }

  clientSelectionneId = signal<number | null>(null);

  clientSelectionne = computed(() =>
    this.clients().find(client => client.id === this.clientSelectionneId()) ?? null
  );

  voirDetails(id: number): void {
    this.clientSelectionneId.set(id);
  }

  fermerDetails(): void {
    this.clientSelectionneId.set(null);
  }

  clientEnEditionId = signal<number | null>(null);

  modifierClient(client: any): void {
  this.clientEnEditionId.set(client.id);

  this.form.patchValue({
    nom: client.nom,
    telephone: client.telephone ?? '',
    email: client.email ?? '',
    adresse: client.adresse ?? ''
  });
  }

  annulerEdition(): void {
  this.clientEnEditionId.set(null);
  this.form.reset();
}
}