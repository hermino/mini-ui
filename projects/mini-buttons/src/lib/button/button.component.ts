import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  Signal
} from '@angular/core';

type ButtonType = 'button' | 'submit' | 'reset';
type ButtonIconPosition = 'left' | 'right';

@Component({
  selector: 'mini-button',
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'btn' },
})
export class ButtonComponent {
  // API
  type = input<ButtonType>('button');
  disabled = input<boolean>(false);
  loading = input<boolean>(false);

  // Icons
  icon = input<string | undefined>(undefined);
  iconPosition = input<ButtonIconPosition>('left');

  clicked = output<MouseEvent>();

  // ripple state
  ripple: Signal<{ x: number; y: number; active: boolean } | null>;
  private _r = { x: 0, y: 0, active: false };

  constructor() {
    this.ripple = computed(() => this._r);
  }

  onClick(event: MouseEvent) {
    if (this.disabled() || this.loading()) return;

    const rect = (event.target as HTMLElement).getBoundingClientRect();
    this._r = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      active: true,
    };

    setTimeout(() => {
      this._r = { x: 0, y: 0, active: false };
    }, 300);

    this.clicked.emit(event);
  }

  readonly ariaDisabled = computed(() => this.disabled() || this.loading());
  readonly ariaBusy = computed(() => this.loading());
}
