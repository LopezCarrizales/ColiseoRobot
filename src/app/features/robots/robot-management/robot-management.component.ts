import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { UiButtonComponent } from '../../../shared/components/ui-button/ui-button.component';

@Component({
  selector: 'app-robot-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, UiButtonComponent],
  templateUrl: './robot-management.component.html',
})
export class RobotManagementComponent {
  robotForm = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(3)]),
    categoria: new FormControl('Mini Sumo', [Validators.required]),
    microcontrolador: new FormControl('', [Validators.required]),
    material: new FormControl('', [Validators.required]),
    peso: new FormControl(0, [Validators.required, Validators.max(500), Validators.min(50)]),
    largo: new FormControl(0, [Validators.required, Validators.max(10)]),
    ancho: new FormControl(0, [Validators.required, Validators.max(10)]),
    alto: new FormControl(0, [Validators.required]),
  });

  guardarRobot() {
    if (this.robotForm.valid) {
      console.log('Registrando unidad en ColiseoRobot:', this.robotForm.value);
      this.robotForm.reset({ categoria: 'Mini Sumo' });
    }
  }
}
