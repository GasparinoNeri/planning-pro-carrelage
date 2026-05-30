import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { EmployeService } from '../../services/employe.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-employes',
  standalone: true,
  imports: [ReactiveFormsModule, DatePipe],
  templateUrl: './employes.html',
  styleUrl: './employes.css'
})
export class Employes implements OnInit {
  private employeService = inject(EmployeService);
  private fb = inject(FormBuilder);

  employes = this.employeService.employes;
  totalEmployes = computed(() => this.employes().length);

  form = this.fb.group({
    nom: ['', Validators.required],
    role: ['', Validators.required]
  });

  async ngOnInit(): Promise<void> {
    await this.employeService.loadEmployes();
  }

  async ajouterEmploye(): Promise<void> {
    if (this.form.invalid) return;

    const value = this.form.getRawValue();

    await this.employeService.createEmploye({
      nom: value.nom ?? '',
      role: value.role ?? ''
    });

    this.form.reset();
  }

  async supprimerEmploye(id: number): Promise<void> {
    await this.employeService.deleteEmploye(id);
  }

  employeSelectionneId = signal<number | null>(null);

  employeSelectionne = computed(() =>
    this.employes().find(emp => emp.id === this.employeSelectionneId()) ?? null
  );

  voirDetails(id: number): void {
    this.employeSelectionneId.set(id);
  }

  fermerDetails(): void {
    this.employeSelectionneId.set(null);
  }
}