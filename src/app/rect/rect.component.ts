import { Component, EventEmitter, Input, model, Output } from '@angular/core';

@Component({
  selector: 'app-rect',
  standalone: true,
  imports: [],
  templateUrl: './rect.component.html',
  styleUrl: './rect.component.css',
})
export class RectComponent {
  // @Input({ required: true }) size!: { width: string; height: string };
  // @Output() sizeChange = new EventEmitter();
  size = model.required<{ width: string; height: string }>(); //new way only work on angular 17.2 above
  onReset() {
    this.size.set({
      width: '250',
      height: '100',
    });
  }
}
