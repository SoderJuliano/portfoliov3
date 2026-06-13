import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { LINKS } from '../../data/profile';

const PHRASES = ['Software Engineer', 'Full Stack Developer', 'Java & Spring Boot', 'Angular & React'];

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit, OnDestroy {
  protected readonly lang = inject(LanguageService);
  protected readonly links = LINKS;

  protected readonly typed = signal('');
  private timer: ReturnType<typeof setTimeout> | undefined;

  ngOnInit(): void {
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.typed.set(PHRASES[0]);
      return;
    }
    this.typewriter();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
  }

  /** efeito de digitação: escreve, pausa, apaga, próxima frase */
  private typewriter(phrase = 0, char = 0, deleting = false): void {
    const current = PHRASES[phrase];

    if (!deleting && char <= current.length) {
      this.typed.set(current.slice(0, char));
      this.timer = setTimeout(() => this.typewriter(phrase, char + 1, false), 65);
    } else if (!deleting) {
      this.timer = setTimeout(() => this.typewriter(phrase, current.length, true), 2200);
    } else if (char >= 0) {
      this.typed.set(current.slice(0, char));
      this.timer = setTimeout(() => this.typewriter(phrase, char - 1, true), 30);
    } else {
      this.timer = setTimeout(() => this.typewriter((phrase + 1) % PHRASES.length, 0, false), 350);
    }
  }
}
