# Programación y Plataformas Web

# Frameworks Web: Angular 21

## Fundamentos de Angular - Práctica

---

## Autor

- Alexander Vizhnay   
- 📧 evizhnayp@ups.edu.ec  
- 💻 GitHub: Alekspaucar  

---

# Objetivo

Extender el proyecto `ppw-angular-21` para practicar:

- Componentes standalone
- Binding
- Signals
- Computed
- `@if`
- `@for`
- `@switch`

sobre una feature real utilizando Angular 21.

---

# Contexto de la práctica

En esta práctica se trabajó sobre el proyecto creado en el módulo 01.

Se creó una nueva feature llamada `profile`, la cual representa una página de perfil personal donde se aplican conceptos modernos de Angular 21 utilizando estado local reactivo y renderizado declarativo.

---

# Tecnologías utilizadas

- Angular 21
- TypeScript
- SCSS
- PNPM
- Signals
- Computed
- Angular Router

---

# Estructura del proyecto

```text
src/
└── app/
    ├── app.config.ts
    ├── app.routes.ts
    ├── app.ts
    └── features/
        ├── home/
        │   └── pages/
        │       └── home-page.ts
        └── profile/
            └── pages/
                ├── profile-page.ts
                └── profile-page.html
```

---

# Configuración de rutas

Archivo:

```text
src/app/app.routes.ts
```

Código implementado:

```ts
import { Routes } from '@angular/router';

import { HomePage } from './features/home/pages/home-page';
import { ProfilePage } from './features/profile/pages/profile-page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
  },
  {
    path: 'profile',
    component: ProfilePage,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
```

---

# Implementación de ProfilePage

Archivo:

```text
src/app/features/profile/pages/profile-page.ts
```

Código implementado:

```ts
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  templateUrl: './profile-page.html',
})
export class ProfilePage {
  readonly firstName = signal('Juan');
  readonly lastName = signal('Pérez');
  readonly age = signal(30);

  readonly skills = signal([
    'Angular',
    'TypeScript',
    'HTML',
  ]);

  readonly fullName = computed(
    () => `${this.firstName()} ${this.lastName()}`
  );

  readonly ageCategory = computed(() => {
    const value = this.age();

    if (value < 18) return 'minor';
    if (value < 30) return 'young';
    if (value < 60) return 'adult';

    return 'senior';
  });

  changeData() {
    this.firstName.set('Ana');
    this.lastName.set('González');
    this.age.set(22);
  }
}
```

---

# Implementación del HTML

Archivo:

```text
src/app/features/profile/pages/profile-page.html
```

Código implementado:

```html
<section style="padding: 40px;">

  <h1>{{ fullName() }}</h1>

  <p>Edad: {{ age() }}</p>

  <button type="button" (click)="changeData()">
    Cambiar datos
  </button>

  <h2>Habilidades</h2>

  @if (skills().length > 0) {

    <ul>
      @for (skill of skills(); track skill) {
        <li>{{ skill }}</li>
      }
    </ul>

  } @else {

    <p>No hay habilidades registradas.</p>

  }

  <h2>Categoría</h2>

  @switch (ageCategory()) {

    @case ('minor') {
      <p>Menor de edad</p>
    }

    @case ('young') {
      <p>Joven</p>
    }

    @case ('adult') {
      <p>Adulto</p>
    }

    @default {
      <p>Senior</p>
    }

  }

</section>
```

---

# Navegación desde HomePage

Archivo:

```text
src/app/features/home/pages/home-page.ts
```

Código implementado:

```ts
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
```

---

# Validaciones realizadas

- ✅ La ruta `/profile` funciona correctamente
- ✅ El botón actualiza nombre y edad
- ✅ La lista de habilidades se renderiza con `@for`
- ✅ La categoría cambia usando `@switch`
- ✅ Se utilizan `signals` y `computed`
- ✅ Se usan componentes standalone
- ✅ La navegación entre páginas funciona correctamente

---

# Captura de funcionamiento

## HomePage

![Home](assets/01-home-page.png)

## ProfilePage

![Profile](assets/02-profile-page.png)

---

# Ejecución del proyecto

Instalar dependencias:

```bash
pnpm install
```

Ejecutar servidor:

```bash
pnpm start
```

Abrir en navegador:

```text
http://localhost:4200
```

---

# Resultado final

La aplicación quedó configurada correctamente utilizando Angular 21 moderno con:

- Arquitectura por features
- Routing
- Signals
- Computed
- Control flow moderno
- Componentes standalone
