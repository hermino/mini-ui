import { Directive, ElementRef, HostListener, Renderer2, inject, input } from '@angular/core';

@Directive({
  selector: '[miniTooltip]',
  standalone: true
})
export class TooltipDirective {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);
  private tooltipElement: HTMLElement | null = null;

  // Inputs
  miniTooltip = input<string>('');
  tooltipPosition = input<'top' | 'bottom' | 'left' | 'right'>('top');
  tooltipDelay = input<number>(500);

  private showTimeout: any;

  @HostListener('mouseenter')
  onMouseEnter() {
    this.showTimeout = setTimeout(() => {
      this.showTooltip();
    }, this.tooltipDelay());
  }

  @HostListener('mouseleave')
  onMouseLeave() {
    if (this.showTimeout) {
      clearTimeout(this.showTimeout);
    }
    this.hideTooltip();
  }

  @HostListener('focus')
  onFocus() {
    this.showTooltip();
  }

  @HostListener('blur')
  onBlur() {
    this.hideTooltip();
  }

  private showTooltip() {
    if (!this.miniTooltip() || this.tooltipElement) return;

    // Cria elemento do tooltip
    this.tooltipElement = this.renderer.createElement('div');
    this.renderer.addClass(this.tooltipElement, 'mini-tooltip');
    this.renderer.addClass(this.tooltipElement, `mini-tooltip--${this.tooltipPosition()}`);
    this.renderer.setProperty(this.tooltipElement, 'textContent', this.miniTooltip());

    // Adiciona ao body
    this.renderer.appendChild(document.body, this.tooltipElement);

    // Posiciona o tooltip
    this.positionTooltip();
  }

  private hideTooltip() {
    if (this.tooltipElement) {
      this.renderer.removeChild(document.body, this.tooltipElement);
      this.tooltipElement = null;
    }
  }

  private positionTooltip() {
    if (!this.tooltipElement) return;

    const element = this.elementRef.nativeElement;
    const tooltip = this.tooltipElement;
    const elementRect = element.getBoundingClientRect();
    const tooltipRect = tooltip.getBoundingClientRect();
    const position = this.tooltipPosition();

    let top = 0;
    let left = 0;

    switch (position) {
      case 'top':
        top = elementRect.top - tooltipRect.height - 8;
        left = elementRect.left + (elementRect.width - tooltipRect.width) / 2;
        break;
      case 'bottom':
        top = elementRect.bottom + 8;
        left = elementRect.left + (elementRect.width - tooltipRect.width) / 2;
        break;
      case 'left':
        top = elementRect.top + (elementRect.height - tooltipRect.height) / 2;
        left = elementRect.left - tooltipRect.width - 8;
        break;
      case 'right':
        top = elementRect.top + (elementRect.height - tooltipRect.height) / 2;
        left = elementRect.right + 8;
        break;
    }

    // Adiciona scroll offset
    top += window.scrollY;
    left += window.scrollX;

    this.renderer.setStyle(tooltip, 'position', 'absolute');
    this.renderer.setStyle(tooltip, 'top', `${top}px`);
    this.renderer.setStyle(tooltip, 'left', `${left}px`);
    this.renderer.setStyle(tooltip, 'z-index', '1000');
  }
}
