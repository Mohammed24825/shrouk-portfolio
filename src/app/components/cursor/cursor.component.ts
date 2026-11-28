import { Component, ElementRef, OnDestroy, ViewEncapsulation, afterNextRender, inject } from '@angular/core';

@Component({
  selector: 'app-cursor',
  templateUrl: './cursor.component.html',
  styleUrl: './cursor.component.scss',
  encapsulation: ViewEncapsulation.None, // the trail hearts are created by code, so styles must be global
})
export class CursorComponent implements OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  private heart!: HTMLElement;
  private ring!: HTMLElement;
  private x = 0;
  private y = 0;
  private rx = 0;
  private ry = 0;
  private lastTrail = 0;
  private raf = 0;
  private enabled = false;

  constructor() {
    afterNextRender(() => this.init());
  }

  private init() {
    // only on devices with a real mouse
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    this.enabled = true;
    this.heart = this.host.querySelector('.cur-heart') as HTMLElement;
    this.ring = this.host.querySelector('.cur-ring') as HTMLElement;

    document.body.classList.add('has-cursor');
    document.addEventListener('mousemove', this.onMove);
    document.addEventListener('mouseover', this.onOver);
    document.addEventListener('mousedown', this.onDown);
    document.addEventListener('mouseup', this.onUp);
    document.documentElement.addEventListener('mouseleave', this.onLeave);

    this.loop();
  }

  private onMove = (e: MouseEvent) => {
    this.x = e.clientX;
    this.y = e.clientY;
    this.host.classList.add('visible');
    this.heart.style.transform = `translate3d(${this.x}px, ${this.y}px, 0) translate(-50%, -50%)`;

    const now = performance.now();
    if (now - this.lastTrail > 70) {
      this.lastTrail = now;
      this.spawn(this.x, this.y, false);
    }
  };

  private onOver = (e: MouseEvent) => {
    const t = e.target as Element | null;
    const hovering = !!t?.closest('a, button, input, textarea, select, label, [role="button"], .pull');
    this.host.classList.toggle('hover', hovering);
  };

  private onDown = () => {
    this.host.classList.add('down');
    for (let i = 0; i < 8; i++) this.spawn(this.x, this.y, true);
  };

  private onUp = () => this.host.classList.remove('down');
  private onLeave = () => this.host.classList.remove('visible');

  private loop = () => {
    this.rx += (this.x - this.rx) * 0.16;
    this.ry += (this.y - this.ry) * 0.16;
    this.ring.style.transform = `translate3d(${this.rx}px, ${this.ry}px, 0) translate(-50%, -50%)`;
    this.raf = requestAnimationFrame(this.loop);
  };

  private spawn(x: number, y: number, burst: boolean) {
    const el = document.createElement('i');
    const icons = ['bi-heart-fill', 'bi-stars', 'bi-heart-fill'];
    el.className = `cur-spark bi ${icons[Math.floor(Math.random() * icons.length)]}`;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.color = Math.random() > 0.5 ? 'var(--primary)' : 'var(--accent)';

    if (burst) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 30 + Math.random() * 40;
      el.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      el.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      el.style.fontSize = 10 + Math.random() * 8 + 'px';
    } else {
      el.style.setProperty('--dx', (Math.random() - 0.5) * 24 + 'px');
      el.style.setProperty('--dy', 16 + Math.random() * 16 + 'px');
    }

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 850);
  }

  ngOnDestroy() {
    if (!this.enabled) return;
    cancelAnimationFrame(this.raf);
    document.body.classList.remove('has-cursor');
    document.removeEventListener('mousemove', this.onMove);
    document.removeEventListener('mouseover', this.onOver);
    document.removeEventListener('mousedown', this.onDown);
    document.removeEventListener('mouseup', this.onUp);
    document.documentElement.removeEventListener('mouseleave', this.onLeave);
  }
}