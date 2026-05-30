import { Component, OnInit, computed, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TacheService } from '../../services/tache.service';
import { EmployeService } from '../../services/employe.service';
import { ChantierService } from '../../services/chantier.service';

@Component({
  selector: 'app-taches',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './taches.html',
  styleUrl: './taches.css'
})
export class Taches implements OnInit {
  private tacheService = inject(TacheService);
  private employeService = inject(EmployeService);
  private chantierService = inject(ChantierService);
  private fb = inject(FormBuilder);

  taches = this.tacheService.taches;
  employes = this.employeService.employes;
  chantiers = this.chantierService.chantiers;

  totalTaches = computed(() => this.taches().length);
  tachesTerminees = computed(() =>
    this.taches().filter(t => t.terminee).length
  );

  form = this.fb.group({
    titre: ['', Validators.required],
    employeId: [0, Validators.required],
    chantierId: [0, Validators.required]
  });

  async ngOnInit(): Promise<void> {
    await this.employeService.loadEmployes();
    await this.chantierService.loadChantiers();
    await this.tacheService.loadTaches();
  }

  async ajouterTache(): Promise<void> {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    await this.tacheService.createTache({
      titre: value.titre ?? '',
      terminee: false,
      employeId: Number(value.employeId),
      chantierId: Number(value.chantierId)
    });

    this.form.reset({
      titre: '',
      employeId: 0,
      chantierId: 0
    });
  }

  async supprimerTache(id: number): Promise<void> {
    await this.tacheService.deleteTache(id);
  }
}