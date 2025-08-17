import { Directive, ElementRef, Renderer2, inject, input, effect } from '@angular/core';

@Directive({
  selector: '[miniLoading]',
  standalone: true
})
export class LoadingDirective {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);
  private originalContent: string = '';
  private spinnerElement: HTMLElement | null = null;

  // Inputs
  loading = input<boolean>(false);
  loadingText = input<string>('');

  constructor() {
    // Salva conteúdo original
    this.originalContent = this.elementRef.nativeElement.innerHTML;

    // Effect para observar mudanças no estado loading
    effect(() => {
      this.updateLoadingState(this.loading());
    });
  }

  private updateLoadingState(isLoading: boolean) {
    const element = this.elementRef.nativeElement;

    if (isLoading) {
      // Adiciona classe loading
      this.renderer.addClass(element, 'mini-loading');
      this.renderer.setAttribute(element, 'disabled', 'true');
      this.renderer.setAttribute(element, 'aria-busy', 'true');

      // Cria spinner
      this.createSpinner();

      // Atualiza texto se fornecido
      if (this.loadingText()) {
        this.renderer.setProperty(element, 'innerHTML', '');
        this.renderer.appendChild(element, this.spinnerElement!);

        const textNode = this.renderer.createText(this.loadingText());
        this.renderer.appendChild(element, textNode);
      }
    } else {
      // Remove classe loading
      this.renderer.removeClass(element, 'mini-loading');
      this.renderer.removeAttribute(element, 'disabled');
      this.renderer.removeAttribute(element, 'aria-busy');

      // Restaura conteúdo original
      this.renderer.setProperty(element, 'innerHTML', this.originalContent);
      this.spinnerElement = null;
    }
  }

  private createSpinner() {
    const element = this.elementRef.nativeElement;

    // Cria elemento spinner
    this.spinnerElement = this.renderer.createElement('span');
    this.renderer.addClass(this.spinnerElement, 'mini-spinner');
    this.renderer.setAttribute(this.spinnerElement, 'aria-hidden', 'true');

    // Se não há texto personalizado, apenas adiciona o spinner
    if (!this.loadingText()) {
      this.renderer.appendChild(element, this.spinnerElement);
    }
  }
}
