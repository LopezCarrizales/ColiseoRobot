import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { UiInputComponent } from '../../../shared/components/ui-input/ui-input.component';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-organize-tournament',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UiInputComponent, UiButtonComponent],
  templateUrl: './organize-tournament.component.html',
})
export class OrganizeTournamentComponent {
  tournamentForm = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
    categoria: new FormControl('Mini Sumo', [Validators.required]),
    maxParticipantes: new FormControl(16, [Validators.required, Validators.min(2)]),
    modalidad: new FormControl('Individual', [Validators.required]),
    fechaInicio: new FormControl('', [Validators.required]),
    duracion: new FormControl('', [Validators.required]),
    requisitos: new FormControl('', [Validators.required]),
    lineamientos: new FormControl('', [Validators.required]),
    municipio: new FormControl('San Luis Potosí', [Validators.required]),
    estado: new FormControl('San Luis Potosí', [Validators.required]),
    instalaciones: new FormControl('', [Validators.required]),
    premiacion: new FormControl('', [Validators.required]),
  });

  isLoading = false;

  crearTorneo() {
    if (this.tournamentForm.invalid) {
      this.tournamentForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    console.log('Datos del torneo a registrar:', this.tournamentForm.value);

    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }
}
