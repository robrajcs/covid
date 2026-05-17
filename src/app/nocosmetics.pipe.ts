import { Pipe, PipeTransform } from '@angular/core';
import { Infection } from './infections';

@Pipe({
  name: 'nocosmetics',
})
export class NocosmeticsPipe implements PipeTransform {
  transform(infection: Infection, iWantTheTruth: boolean): unknown {
    return `${infection.date.toLocaleDateString('hu-HU')} napon teszteltek száma ${infection.tested * (iWantTheTruth ? 1 : 2)}, újonnan fertőzöttek száma (mindannyian oltatlan idős krónikus betegek) ${infection.infected}, kórházban levő betegek száma ${(infection.hospitalized / (iWantTheTruth ? 1 : 3)).toFixed(0)}.`;
  }
}
