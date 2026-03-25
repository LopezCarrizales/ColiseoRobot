import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button
      [type]="type"
      [disabled]="disabled || loading"
      (click)="onClick.emit($event)"
      class="w-full py-3.5 px-6 rounded-xl font-bold text-sm transition-all duration-200 shadow-md active:scale-95 disabled:opacity-50 disabled:active:scale-100 disabled:cursor-not-allowed"
      [ngClass]="{
        'bg-gray-900 text-white hover:bg-black shadow-gray-200': variant === 'primary',
        'bg-white text-gray-900 border-2 border-gray-200 hover:bg-gray-50': variant === 'secondary',
      }"
    >
      <span *ngIf="!loading">{{ label }}</span>
      <span *ngIf="loading" class="flex items-center justify-center gap-2">
        <svg class="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
          <circle
            class="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        Cargando...
      </span>
    </button>
  `,
})
export class UiButtonComponent {
  @Input({ required: true }) label!: string;
  @Input() type: 'button' | 'submit' = 'button';
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() disabled: boolean = false;
  @Input() loading: boolean = false;
  @Output() onClick = new EventEmitter<MouseEvent>();
}
