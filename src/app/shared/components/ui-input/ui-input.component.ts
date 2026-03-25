import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-ui-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ui-input.component.html',
})
export class UiInputComponent {
  @Input({ required: true }) label!: string;
  @Input({ required: true }) control!: FormControl;
  @Input() type: 'text' | 'email' | 'password' | 'date' | 'number' = 'text';
  @Input() placeholder: string = '';
  @Input() errorMessage: string = 'Este campo es requerido';
}
