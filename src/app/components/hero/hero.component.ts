import { Component, computed, effect, inject, signal } from '@angular/core';
import { LampComponent } from '../lamp/lamp.component';
import { StateService } from '../../services/state.service';
import { PROFILE, ROLES } from '../../data/portfolio.data';

@Component({
  selector: 'app-hero',
  imports: [LampComponent],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  state = inject(StateService);
  profile = PROFILE;
  roles = ROLES;

  typed = signal('');
  typing = signal(false);
  activeKey = signal('');
  imgFailed = signal(false);
  intro = computed(() => ['banner', 'turningOn'].includes(this.state.phase()));

  /* splits the name into letters so each one can light up on its own */
  signWords = ['Shrouk', 'Ashraf'].map((w, wi, arr) => {
    const offset = arr.slice(0, wi).join('').length;
    return w.split('').map((c, i) => ({ c, i: offset + i }));
  });

  /* hearts and stars that float up while the name glows */
  sparks = Array.from({ length: 14 }, (_, i) => ({
    icon: ['bi-heart-fill', 'bi-stars', 'bi-heart-fill'][i % 3],
    x: 6 + ((i * 37) % 88) + '%',
    d: (i % 5) * 0.35 + 's',
    s: 0.7 + (i % 4) * 0.25,
  }));

  /* hearts and stars that burst out when the page opens and get sucked in when it closes */
  burst = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.2;
    const dist = 240 + (i % 5) * 80;
    return {
      icon: ['bi-heart-fill', 'bi-stars', 'bi-suit-heart-fill'][i % 3],
      dx: Math.round(Math.cos(angle) * dist),
      dy: Math.round(Math.sin(angle) * dist),
      r: (i % 2 ? 1 : -1) * (40 + (i % 4) * 30) + 'deg',
      d: (i % 6) * 0.05 + 's',
      s: 0.9 + (i % 4) * 0.35,
      c: ['#ffffff', '#ffd0e4', '#ff9ac6'][i % 3],
    };
  });

  keyRows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((r) => r.split(''));

  constructor() {
    // Types the job title like a keyboard whenever the light is fully on or the role changes
    effect((onCleanup) => {
      const phase = this.state.phase();
      const title = this.state.currentRole().title;

      this.typed.set('');
      if (phase !== 'on') {
        this.typing.set(false);
        return;
      }

      let i = 0;
      let timer: any;
      this.typing.set(true);

      const tick = () => {
        if (i < title.length) {
          const ch = title[i++];
          this.typed.set(title.slice(0, i));
          this.activeKey.set(ch.toLowerCase());
          setTimeout(() => this.activeKey.set(''), 90);
          timer = setTimeout(tick, 70 + Math.random() * 70);
        } else {
          this.typing.set(false);
        }
      };

      timer = setTimeout(tick, 500);
      onCleanup(() => clearTimeout(timer));
    });
  }
}