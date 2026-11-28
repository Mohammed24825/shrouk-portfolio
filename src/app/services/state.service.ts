import { Injectable, computed, effect, signal } from '@angular/core';
import { ROLES, RoleId } from '../data/portfolio.data';

export type Phase = 'off' | 'banner' | 'turningOn' | 'on' | 'turningOff';

/* timings in milliseconds */
const BANNER_MS = 5200; // name flickers on, then keeps glowing
const ON_MS = 2800;     // heart transition + home page building in
const OFF_MS = 1700;    // home page fades out, room flickers dark

@Injectable({ providedIn: 'root' })
export class StateService {
  phase = signal<Phase>('off');
  role = signal<RoleId>('creator');

  lightOn = computed(() => ['banner', 'turningOn', 'on'].includes(this.phase()));
  currentRole = computed(() => ROLES.find((r) => r.id === this.role())!);

  private leaving = false;

  constructor() {
    // Lock scrolling until the home page is fully shown
    effect(() => {
      document.body.classList.toggle('locked', this.phase() !== 'on');
    });
  }

  toggleLight() {
    const p = this.phase();

    if (p === 'off') {
      this.phase.set('banner');
      setTimeout(() => {
        this.phase.set('turningOn');
        setTimeout(() => this.phase.set('on'), ON_MS);
      }, BANNER_MS);
    } else if (p === 'on') {
      this.turnOff();
    }
    // pulls during an animation are ignored
  }

  private turnOff() {
    if (this.leaving) return;
    this.leaving = true;

    const go = () => {
      this.phase.set('turningOff');
      setTimeout(() => {
        this.phase.set('off');
        this.leaving = false;
      }, OFF_MS);
    };

    // glide back to the top first, then start the lights-off animation
    if (window.scrollY > 8) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      this.waitForTop(go);
    } else {
      go();
    }
  }

  private waitForTop(done: () => void, tries = 0) {
    if (window.scrollY <= 2 || tries > 30) done();
    else setTimeout(() => this.waitForTop(done, tries + 1), 50);
  }

  setRole(id: RoleId) {
    this.role.set(id);
  }
}