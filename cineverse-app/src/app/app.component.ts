import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div class="max-w-screen-xl">
      <h1 class="text-8xl uppercase font-bold">NAVBAR</h1>
      <router-outlet></router-outlet>
      <h1 class="text-8xl uppercase font-bold">FOOTER</h1>
    </div>
  `,
  styles: ``,
})
export class AppComponent {
  title = 'cineverse-app';
}
