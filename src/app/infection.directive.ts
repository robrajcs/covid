import { Directive, ElementRef, Input } from '@angular/core';
import { Infection } from './infections';

@Directive({
  selector: '[appInfection]',
})
export class InfectionDirective {
  private _iWantTheTruth = false;

  @Input('appInfection') set infection(infection: Infection) {
    this.element.nativeElement.style.padding = '2px';
    if (infection.infected / infection.tested > 2.5 / 100) {
      this.element.nativeElement.style.color = 'red';
    } else {
      this.element.nativeElement.style.color = 'green';
    }
  }

  @Input() set iWantTheTruth(iWantTheTruth: boolean) {
    if (iWantTheTruth) {
      this.element.nativeElement.style.backgroundColor = '#83adeb';
    } else {
      this.element.nativeElement.style.backgroundColor = 'white';
    }
  }

  constructor(private readonly element: ElementRef<HTMLLIElement>) {}
}
