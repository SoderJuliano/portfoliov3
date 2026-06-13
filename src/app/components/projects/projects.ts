import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/language.service';
import { LINKS, PROJECTS, type Project } from '../../data/profile';
import { RevealDirective } from '../../shared/reveal.directive';

/** cores oficiais aproximadas das linguagens no GitHub */
const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  Java: '#b07219',
  Vue: '#41b883',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572a5',
  Kotlin: '#a97bff',
};

@Component({
  selector: 'app-projects',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RevealDirective],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly lang = inject(LanguageService);
  protected readonly links = LINKS;

  protected readonly filter = signal<string | null>(null);

  protected readonly languages = computed(() => {
    const set = new Set(PROJECTS.map((p) => p.language));
    return [...set].sort();
  });

  protected readonly filtered = computed(() => {
    const f = this.filter();
    return f ? PROJECTS.filter((p) => p.language === f) : PROJECTS;
  });

  protected setFilter(language: string | null): void {
    this.filter.set(language);
  }

  protected colorOf(language: string): string {
    return LANGUAGE_COLORS[language] ?? 'var(--accent)';
  }

  protected descOf(project: Project): string {
    return project.description[this.lang.lang()];
  }
}
