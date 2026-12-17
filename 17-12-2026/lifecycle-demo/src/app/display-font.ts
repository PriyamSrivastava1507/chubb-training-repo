import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appDisplayFont]',
  host:{
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.fontFamily]': 'isHovered() ? appDisplayFont() : "serif"'
  }
})
export class DisplayFont {
  appDisplayFont = input('sans-serif');

  isHovered = signal<boolean>(false);
}
