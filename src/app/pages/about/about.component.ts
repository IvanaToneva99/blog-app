import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  template: `
    <div class="page">
      <h1>About</h1>
      <p>
        One More Chapter is for people who mean it when they say “just one more”—then read five. Romantasy deep dives, ship wars,
        and the kind of spoilers you only trade with friends who’ve earned them.
      </p>
      <a routerLink="/" class="back">← Back home</a>
    </div>
  `,
  styles: `
    .page {
      max-width: 40rem;
      margin: 0 auto;
      padding: 3rem clamp(1rem, 4vw, 2.5rem) 4rem;
    }
    h1 {
      font-family: var(--font-display);
      font-size: 2rem;
      margin: 0 0 0.75rem;
      color: var(--ink);
    }
    p {
      color: var(--ink-muted);
      line-height: 1.6;
      margin: 0 0 1.5rem;
    }
    .back {
      color: var(--accent-deep);
      font-weight: 600;
      text-decoration: none;
    }
    .back:hover {
      text-decoration: underline;
    }
  `,
})
export class AboutComponent {}
