import { Injectable, computed, effect, signal } from '@angular/core';
import { ROLES, RoleId } from '../data/portfolio.data';

export type Phase = 'off' | 'banner' | 'turningOn' | 'on' | 'turningOff';

/* timings in milliseconds, change these if you want it faster or slower */
const BANNER_MS = 3800; // neon banner plays
const ON_MS = 1600;     // room flickers on
const OFF_MS = 900;     // room flickers off

@Injectable({ providedIn: 'root' })
export class StateService {
  phase = signal<Phase>('off');
  role = signal<RoleId>('creator');

  lightOn = computed(() => ['banner', 'turningOn', 'on'].includes(this.phase()));
  currentRole = computed(() => ROLES.find((r) => r.id === this.role())!);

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
      window.scrollTo({ top: 0 });
      this.phase.set('turningOff');
      setTimeout(() => this.phase.set('off'), OFF_MS);
    }
    // pulls during an animation are ignored
  }

  setRole(id: RoleId) {
    this.role.set(id);
  }
}