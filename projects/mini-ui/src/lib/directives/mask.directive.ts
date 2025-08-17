import { Directive, ElementRef, HostListener, Renderer2, inject, input } from '@angular/core';

@Directive({
  selector: '[miniMask]',
  standalone: true
})
export class MaskDirective {
  private elementRef = inject(ElementRef);
  private renderer = inject(Renderer2);

  // Input para definir a máscara
  mask = input<string>('');

  @HostListener('input', ['$event'])
  onInput(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    const maskedValue = this.applyMask(value, this.mask());

    if (maskedValue !== value) {
      this.renderer.setProperty(input, 'value', maskedValue);
    }
  }

  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    // Permite teclas de controle
    const allowedKeys = [
      'Backspace', 'Delete', 'Tab', 'Escape', 'Enter',
      'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'
    ];

    if (allowedKeys.includes(event.key)) {
      return;
    }

    // Permite Ctrl+A, Ctrl+C, Ctrl+V, etc.
    if (event.ctrlKey || event.metaKey) {
      return;
    }
  }

  private applyMask(value: string, mask: string): string {
    if (!mask) return value;

    // Remove caracteres não numéricos do valor
    const cleanValue = value.replace(/\D/g, '');
    let maskedValue = '';
    let valueIndex = 0;

    for (let i = 0; i < mask.length && valueIndex < cleanValue.length; i++) {
      const maskChar = mask[i];

      if (maskChar === '9') {
        // 9 representa um dígito
        maskedValue += cleanValue[valueIndex];
        valueIndex++;
      } else {
        // Caractere fixo da máscara
        maskedValue += maskChar;
      }
    }

    return maskedValue;
  }
}
