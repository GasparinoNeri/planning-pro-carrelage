import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.css'
})
export class StatCard {
  titre = input.required<string>();
  valeur = input.required<number>();

  clicked = output<void>();

  onClick(): void {
    this.clicked.emit();
  }
}