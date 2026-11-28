import { Component, ElementRef, OnDestroy, inject, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-lamp',
  templateUrl: './lamp.component.html',
  styleUrl: './lamp.component.scss',
})
export class LampComponent implements OnDestroy {
  private host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  on = input(false);
  flicker = input(false);     // room turning on
  flickerOff = input(false);  // room turning off
  pulled = output<void>();

  readonly MAX = 70;      // longest the cord can stretch
  readonly TRIGGER = 40;  // pull this far and the light clicks

  dy = signal(0);
  dragging = signal(false);

  private downY = 0;
  private startY = 0;
  private scale = 1;
  private moved = 0;
  private fired = false;
  private raf = 0;

  down(e: PointerEvent) {
    e.preventDefault();
    cancelAnimationFrame(this.raf);

    const svg = this.host.querySelector('svg') as SVGElement;
    this.scale = svg.getBoundingClientRect().width / 300 || 1;
    this.downY = e.clientY;
    this.startY = e.clientY - this.dy() * this.scale;
    this.moved = 0;
    this.fired = false;
    this.dragging.set(true);

    window.addEventListener('pointermove', this.move);
    window.addEventListener('pointerup', this.up);
    window.addEventListener('pointercancel', this.up);
  }

  private move = (e: PointerEvent) => {
    this.moved = Math.max(this.moved, Math.abs(e.clientY - this.downY) / this.scale);

    const raw = Math.max(0, (e.clientY - this.startY) / this.scale);
    // the cord resists more and more the further you pull
    const eased = raw <= 30 ? raw : 30 + (raw - 30) * 0.45;
    const dy = Math.min(this.MAX, eased);
    this.dy.set(dy);

    if (!this.fired && dy >= this.TRIGGER) {
      this.fired = true;
      this.pulled.emit(); // the click
    }
  };

  private up = () => {
    window.removeEventListener('pointermove', this.move);
    window.removeEventListener('pointerup', this.up);
    window.removeEventListener('pointercancel', this.up);
    this.dragging.set(false);

    // a plain click is not a pull: it only gives the cord a small tug
    if (this.moved < 6 && !this.fired) this.dy.set(16);
    this.springBack();
  };

  keyPull(e: Event) {
    e.preventDefault();
    this.dy.set(this.TRIGGER + 6);
    this.pulled.emit();
    this.springBack();
  }

  /** the cord snaps back up with a little bounce */
  private springBack() {
    cancelAnimationFrame(this.raf);
    let x = this.dy();
    let v = 0;

    const step = () => {
      v += -x * 0.14;
      v *= 0.8;
      x += v;
      this.dy.set(Math.max(-12, x));

      if (Math.abs(x) < 0.3 && Math.abs(v) < 0.3) {
        this.dy.set(0);
        return;
      }
      this.raf = requestAnimationFrame(step);
    };
    step();
  }

  ngOnDestroy() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('pointermove', this.move);
    window.removeEventListener('pointerup', this.up);
    window.removeEventListener('pointercancel', this.up);
  }
}