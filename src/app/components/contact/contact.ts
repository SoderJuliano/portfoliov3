import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LanguageService } from '../../core/language.service';
import { CONTACT_ENDPOINT, LINKS } from '../../data/profile';
import { RevealDirective } from '../../shared/reveal.directive';

type SendState = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-contact',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly lang = inject(LanguageService);
  protected readonly links = LINKS;
  protected readonly state = signal<SendState>('idle');

  protected name = '';
  protected email = '';
  protected message = '';
  /** Honeypot: campo oculto que só bots preenchem. Humano deixa vazio. */
  protected website = '';

  /**
   * Dispara o email pelo backend Oracle (abra-api.top).
   * Monta POST {endpoint}/{destinatario}/{mensagem}/{assunto}, com cada
   * segmento codificado para não quebrar o path (espaço -> %20, @ -> %40 etc).
   */
  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    if (this.state() === 'sending') return;

    // Honeypot preenchido = bot. Finge sucesso e não chama a API.
    if (this.website.trim() !== '') {
      this.state.set('success');
      this.name = this.email = this.message = '';
      return;
    }

    this.state.set('sending');

    const subject = `Contato do portfolio - ${this.name} (${this.email})`;
    const message = `${this.message}\n\n- ${this.name} <${this.email}>`;

    const url =
      `${CONTACT_ENDPOINT}/` +
      `${encodeURIComponent(LINKS.email)}/` +
      `${encodeURIComponent(message)}/` +
      `${encodeURIComponent(subject)}`;

    try {
      // POST simples (sem headers custom nem body) para evitar preflight CORS
      const res = await fetch(url, { method: 'POST' });
      if (!res.ok) throw new Error(`${res.status}`);
      this.state.set('success');
      this.name = this.email = this.message = '';
    } catch {
      this.state.set('error');
    }
  }
}
