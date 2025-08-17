import { Directive, ElementRef, HostListener, Renderer2, inject, input, output, effect } from '@angular/core';

@Directive({
  selector: '[miniToggle]',
  standalone: true
})
export class ToggleDirective {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  // Inputs
  active = input<boolean>(false);
  activeClass = input<string>('mini-toggle--active');

  // Outputs
  toggle = output<boolean>();

  constructor() {
    // Effect para observar mudanças no estado active
    effect(() => {
      this.updateActiveState(this.active());
    });
  }

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    event.preventDefault();
    const newState = !this.active();
    this.toggle.emit(newState);
  }

  private updateActiveState(isActive: boolean) {
    const element = this.elementRef.nativeElement;

    if (isActive) {
      this.renderer.addClass(element, this.activeClass());
      this.renderer.setAttribute(element, 'aria-pressed', 'true');
    } else {
      this.renderer.removeClass(element, this.activeClass());
      this.renderer.setAttribute(element, 'aria-pressed', 'false');
    }
  }
}
