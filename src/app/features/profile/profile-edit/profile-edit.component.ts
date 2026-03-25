import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { UiInputComponent } from '../../../shared/components/ui-input/ui-input.component';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-profile-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UiInputComponent, UiButtonComponent],
  templateUrl: './profile-edit.component.html',
})
export class ProfileEditComponent {
  profileForm = new FormGroup({
    nombre: new FormControl('Benjamin'),
    apellido: new FormControl('López'),
    telefono: new FormControl('', [Validators.pattern('^[0-9]{10}$')]),
    correoContacto: new FormControl('', [Validators.email]),
    nivelEstudios: new FormControl(''),
    reconocimientos: new FormControl(''),
  });

  historialTorneos = [
    {
      nombre: 'Mini Sumo UASLP 2025',
      categoria: 'Mini Sumo',
      posicion: '1er Lugar',
      rol: 'Participante',
    },
    {
      nombre: 'Torneo Local Primavera',
      categoria: 'Seguidor de Línea',
      posicion: '4to Lugar',
      rol: 'Organizador',
    },
  ];

  guardarPerfil() {
    if (this.profileForm.valid) {
      console.log('Perfil actualizado:', this.profileForm.value);
    }
  }
}
