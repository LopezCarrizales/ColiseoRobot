import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Tournament } from '../../interfaces/tournament.model';

@Component({
  selector: 'app-tournament-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tournament-card.component.html',
})
export class TournamentCardComponent {
  @Input() tournament!: Tournament;
}
