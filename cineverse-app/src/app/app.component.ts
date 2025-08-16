import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './features/components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="w-full">
      <!-- <app-navbar></app-navbar> -->
      <router-outlet></router-outlet>
      <h1 class="text-8xl uppercase font-bold">FOOTER</h1>
    </div>
  `,
  styles: ``,
})
export class AppComponent {
  title = 'cineverse-app';
}
