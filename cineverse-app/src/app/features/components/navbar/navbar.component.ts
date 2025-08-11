import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  template: `
    <div class="w-full">
      <!-- Navbar -->
      <nav class="shadow-sm bg-[var(--color-red)]">
        <div class="px-5 py-5">
          <div class="flex justify-end">
            <!-- Links della Navbar -->
            <div class="flex space-x-6 text-white text-2xl p-3">
              <a
                href="#"
                class="tracking-wide hover:underline underline-offset-4 transition duration-200"
                >About</a
              >
              <a
                href="#"
                class="tracking-wide hover:underline underline-offset-4 transition duration-200"
                >Reviews</a
              >
              <a
                href="#"
                class="tracking-wide hover:underline underline-offset-4 transition duration-200"
                >Articles</a
              >
              <a
                href="#"
                class="tracking-wide hover:underline underline-offset-4 transition duration-200"
                >Writers</a
              >
              <a
                href="#"
                class="tracking-wide hover:underline underline-offset-4 transition duration-200"
                >Newsletter</a
              >
              <a
                href="#"
                class="tracking-wide hover:underline underline-offset-4 transition duration-200"
                >Join us</a
              >
              <a
                href="#"
                class="tracking-wide hover:underline underline-offset-4 transition duration-200"
                >Contact</a
              >
            </div>
          </div>
        </div>
      </nav>
      <!-- Immagine hero -->
      <div class="w-[1200px] h-[550px]">
        <div class="bg-hero-img"></div>
      </div>
    </div>
  `,
  styles: `
  .bg-hero-img{
    background-image: url('/assets/logo-homepage.png'); 
    background-size: cover;
    background-position: center;
    width: 100%;
    height: 100%;
    display: block;
  }`,
})
export class NavbarComponent {}
