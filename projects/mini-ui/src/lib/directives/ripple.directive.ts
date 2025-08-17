import { Directive, ElementRef, HostListener, Renderer2, inject } from '@angular/core';

@Directive({
  selector: '[miniRipple]',
  standalone: true
})
export class RippleDirective {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    this.createRipple(event);
  }

  private createRipple(event: MouseEvent) {
    const element = this.elementRef.nativeElement;
    const rect = element.getBoundingClientRect();

    // Calcula posição do clique relativa ao elemento
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Cria elemento do ripple
    const ripple = this.renderer.createElement('span');
    this.renderer.addClass(ripple, 'mini-ripple');
    this.renderer.setStyle(ripple, 'left', `${x}px`);
    this.renderer.setStyle(ripple, 'top', `${y}px`);

    // Adiciona ao elemento
    this.renderer.appendChild(element, ripple);

    // Remove após animação
    setTimeout(() => {
      if (ripple.parentNode) {
        this.renderer.removeChild(element, ripple);
      }
    }, 600);

    // Adiciona position relative se necessário
    const position = window.getComputedStyle(element).position;
    if (position === 'static') {
      this.renderer.setStyle(element, 'position', 'relative');
    }

    // Adiciona overflow hidden para conter o ripple
    this.renderer.setStyle(element, 'overflow', 'hidden');
  }
}
