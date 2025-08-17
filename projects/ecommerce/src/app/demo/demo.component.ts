import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RippleDirective } from '../../../../mini-ui/src/lib/directives/ripple.directive';
import { ToggleDirective } from '../../../../mini-ui/src/lib/directives/toggle.directive';
import { LoadingDirective } from '../../../../mini-ui/src/lib/directives/loading.directive';
import { MaskDirective } from '../../../../mini-ui/src/lib/directives/mask.directive';
import { TooltipDirective } from '../../../../mini-ui/src/lib/directives/tooltip.directive';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RippleDirective,
    ToggleDirective,
    LoadingDirective,
    MaskDirective,
    TooltipDirective
  ],
  templateUrl: './demo.component.html',
})
export class DemoComponent {
  isToggled = false;
  isLoading = false;
  phone = '';

  constructor(private router: Router) {}

  onToggle(active: boolean) {
    this.isToggled = active;
  }

  simulateLoading() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
    }, 3000);
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
