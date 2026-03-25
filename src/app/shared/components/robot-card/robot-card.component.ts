import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Robot } from '../../interfaces/robot.interface';

@Component({
  selector: 'app-robot-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './robot-card.component.html',
})
export class RobotCardComponent {
  @Input({ required: true }) robot!: Robot;
}
