import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section style="padding: 40px;">

      <h1>PPW Angular 21</h1>

      <p>
        Proyecto incremental listo para crecer.
      </p>

      <a routerLink="/profile">
        Ir al perfil
      </a>

    </section>
  `,
})
export class HomePage {}
