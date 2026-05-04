import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent {
  readonly auth = inject(AuthService);

  /**
   * Hero collage — served from /public/books (bundled with the app; no hotlinking).
   * Source: Unsplash (free to use). Replace files in public/books to customize.
   */
  readonly heroBookImages = [
    { src: '/books/hero-1.jpg', alt: 'Colorful books and reading flat lay' },
    { src: '/books/hero-2.jpg', alt: 'Open book pages' },
    { src: '/books/hero-3.jpg', alt: 'Tall stack of hardcover books' },
  ];

  /** Featured romantasy touchstones — mood quotes + cover mood imagery */
  readonly romantasyCards = [
    {
      id: 'acotar',
      series: 'A Court of Thorns and Roses',
      quote: 'To the stars who listen and the dreams that are answered.',
      perk:
        'Spoiler-safe threads, seasonal re-read schedules, and Prythian lore rabbit holes with people who get it.',
      attribution: 'Sarah J. Maas',
      coverSrc: '/books/cover-forest.jpg',
      coverAlt: 'Misty forest path at golden hour—evokes Prythian woods',
    },
    {
      id: 'fourth-wing',
      series: 'Fourth Wing',
      quote: 'When the mountain wants you, you learn to love the wind—and the fire it brings.',
      perk:
        'Dragon-rider reactions, theory boards, and chapter-by-chapter vent sessions after each twist.',
      attribution: 'Rebecca Yarros · Empyrean',
      coverSrc: '/books/cover-peaks.jpg',
      coverAlt: 'Dramatic sky over peaks—dragon-flight energy',
    },
    {
      id: 'iron-flame',
      series: 'Iron Flame',
      quote: 'Some bonds survive the flame; others are forged in it.',
      perk:
        'Sequel spoil ladders, ship discourse, and “how are we still breathing?” live reads.',
      attribution: 'Empyrean series',
      coverSrc: '/books/cover-sunset.jpg',
      coverAlt: 'Warm sunset over mountains—fire and forge mood',
    },
    {
      id: 'crescent-city',
      series: 'Crescent City',
      quote: 'Light it up—city noise, ancient bargains, and love that refuses to stay polite.',
      perk:
        'Found-family shout-outs, world-building side quests, and crossover speculation corners.',
      attribution: 'House of Earth and Blood onward',
      coverSrc: '/books/cover-city.jpg',
      coverAlt: 'City skyline at night—urban fantasy glow',
    },
  ];

  readonly highlights = [
    {
      title: 'Morning pages',
      excerpt: 'Short rituals that keep creativity flowing before the inbox takes over.',
      readTime: '6 min',
    },
    {
      title: 'Notes from the kitchen table',
      excerpt: 'Why the best ideas still arrive on paper napkins and sticky notes.',
      readTime: '4 min',
    },
    {
      title: 'Walking as editing',
      excerpt: 'A loop around the block can untangle a paragraph faster than staring at the cursor.',
      readTime: '8 min',
    },
  ];
}
