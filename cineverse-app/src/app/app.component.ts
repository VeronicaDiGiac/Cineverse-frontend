import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="w-full">
      <router-outlet></router-outlet>
      <h1 class="text-8xl uppercase font-bold">FOOTER</h1>
    </div>
  `,
  styles: ``,
})
export class AppComponent {
  title = 'cineverse-app';
}
