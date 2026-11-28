import { Component, ElementRef, inject, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-lamp',
  templateUrl: './lamp.component.html',
  styleUrl: './lamp.component.scss',
})
export class LampComponent {
  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  on = input(false);
  flicker = input(false);
  pulled = output<void>();

  dy = signal(0);          // how far the heart is pulled down
  dragging = signal(false);
  snap = signal(false);

  private startY = 0;
  private scale = 1;
  private moved = 0;
  private fired = false;
  private readonly MAX = 64;      // longest pull
  private readonly TRIGGER = 28;  // pull this far and the light clicks

  down(e: PointerEvent) {
    e.preventDefault();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const svg = this.host.querySelector('svg') as SVGElement;
    this.scale = svg.getBoundingClientRect().width / 300 || 1;
    this.startY = e.clientY;
    this.moved = 0;
    this.fired = false;
    this.dragging.set(true);
  }

  move(e: PointerEvent) {
    if (!this.dragging()) return;
    const raw = (e.clientY - this.startY) / this.scale;
    this.moved = Math.max(this.moved, Math.abs(raw));
    const dy = Math.max(0, Math.min(this.MAX, raw));
    this.dy.set(dy);

    if (!this.fired && dy >= this.TRIGGER) {
      this.fired = true;
      this.pulled.emit();
    }
  }

  up() {
    if (!this.dragging()) return;
    this.dragging.set(false);
    // a quick click (no drag) also counts as a pull
    if (this.moved < 4 && !this.fired) this.tap();
    else this.dy.set(0);
  }

  keyPull(e: Event) {
    e.preventDefault();
    this.tap();
  }

  private tap() {
    this.snap.set(true);
    this.dy.set(this.MAX);
    this.pulled.emit();
    setTimeout(() => {
      this.snap.set(false);
      this.dy.set(0);
    }, 180);
  }
}