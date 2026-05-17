import { Component, HostListener } from '@angular/core';
import { infections } from './infections';
import { NocosmeticsPipe } from './nocosmetics.pipe';
import { InfectionDirective } from './infection.directive';

@Component({
  selector: 'app-root',
  imports: [NocosmeticsPipe, InfectionDirective],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'covid';
  infections = infections;
  iWantTheTruth = false;
  @HostListener('window:keydown', ['$event'])
  onKeyDown(e: KeyboardEvent) {
    if (e.code === 'KeyT' && e.altKey === true) {
      this.iWantTheTruth = !this.iWantTheTruth;
    }
  }
}
