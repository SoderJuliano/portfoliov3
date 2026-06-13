import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  inject,
  viewChild,
} from '@angular/core';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number; // 1 -> 0
  size: number;
  hue: number; // alterna entre ciano e roxo
}

/**
 * Cursor personalizado: anel + ponto que seguem o mouse e
 * rastro de partículas ciano/roxo que some ao parar.
 * Só ativa em dispositivos com ponteiro fino e sem reduced-motion.
 */
@Component({
  selector: 'app-cursor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <canvas #canvas class="trail" aria-hidden="true"></canvas>
    <div #ring class="ring" aria-hidden="true"></div>
    <div #dot class="dot" aria-hidden="true"></div>
  `,
  styles: `
    :host {
      display: contents;
    }
    .trail,
    .ring,
    .dot {
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 9999;
    }
    .trail {
      width: 100vw;
      height: 100vh;
    }
    .ring {
      width: 34px;
      height: 34px;
      border: 1.5px solid var(--accent);
      border-radius: 50%;
      margin: -17px 0 0 -17px;
      opacity: 0.55;
      transition:
        width 0.25s ease,
        height 0.25s ease,
        margin 0.25s ease,
        opacity 0.25s ease,
        border-color 0.25s ease;
    }
    .dot {
      width: 6px;
      height: 6px;
      background: var(--accent);
      border-radius: 50%;
      margin: -3px 0 0 -3px;
      box-shadow: 0 0 10px var(--glow-cyan);
    }
    :host(.hovering) .ring {
      width: 52px;
      height: 52px;
      margin: -26px 0 0 -26px;
      opacity: 1;
      border-color: var(--accent-2);
    }
    :host(.hidden) .ring,
    :host(.hidden) .dot {
      opacity: 0;
    }
  `,
})
export class Cursor implements OnInit, OnDestroy {
  private readonly canvasRef = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly ringRef = viewChild.required<ElementRef<HTMLDivElement>>('ring');
  private readonly dotRef = viewChild.required<ElementRef<HTMLDivElement>>('dot');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  private particles: Particle[] = [];
  private mouse = { x: -100, y: -100 };
  private ring = { x: -100, y: -100 };
  private rafId = 0;
  private enabled = false;

  private readonly onMove = (e: MouseEvent) => {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    this.host.nativeElement.classList.remove('hidden');

    const target = e.target as HTMLElement;
    const interactive = !!target.closest('a, button, [role="button"], input, textarea, label');
    this.host.nativeElement.classList.toggle('hovering', interactive);

    // 2 partículas por movimento — sutil, some ao parar
    for (let i = 0; i < 2; i++) {
      this.particles.push({
        x: e.clientX + (Math.random() - 0.5) * 6,
        y: e.clientY + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2 - 0.3,
        life: 1,
        size: 1.5 + Math.random() * 2,
        hue: Math.random() > 0.25 ? 191 : 265, // ciano | roxo
      });
    }
    if (this.particles.length > 140) {
      this.particles.splice(0, this.particles.length - 140);
    }
  };

  private readonly onLeave = () => this.host.nativeElement.classList.add('hidden');
  private readonly onResize = () => this.fitCanvas();

  ngOnInit(): void {
    if (typeof matchMedia !== 'function') return;
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    this.enabled = true;
    document.body.classList.add('custom-cursor');
    this.host.nativeElement.classList.add('hidden');
    this.fitCanvas();

    window.addEventListener('mousemove', this.onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', this.onLeave);
    window.addEventListener('resize', this.onResize, { passive: true });
    this.loop();
  }

  ngOnDestroy(): void {
    if (!this.enabled) return;
    cancelAnimationFrame(this.rafId);
    window.removeEventListener('mousemove', this.onMove);
    document.documentElement.removeEventListener('mouseleave', this.onLeave);
    window.removeEventListener('resize', this.onResize);
    document.body.classList.remove('custom-cursor');
  }

  private fitCanvas(): void {
    const canvas = this.canvasRef().nativeElement;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    canvas.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  private loop = (): void => {
    const ctx = this.canvasRef().nativeElement.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.01;
      p.life -= 0.025;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = p.life * 0.8;
      ctx.fillStyle = `hsl(${p.hue} 100% 62%)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // anel segue com lerp (suavidade), ponto cola no mouse
    this.ring.x += (this.mouse.x - this.ring.x) * 0.18;
    this.ring.y += (this.mouse.y - this.ring.y) * 0.18;
    this.ringRef().nativeElement.style.transform = `translate3d(${this.ring.x}px, ${this.ring.y}px, 0)`;
    this.dotRef().nativeElement.style.transform = `translate3d(${this.mouse.x}px, ${this.mouse.y}px, 0)`;

    this.rafId = requestAnimationFrame(this.loop);
  };
}
