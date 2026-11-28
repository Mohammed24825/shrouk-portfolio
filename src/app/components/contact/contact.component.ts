import { Component, signal } from '@angular/core';
import { PROFILE } from '../../data/portfolio.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  profile = PROFILE;
  telHref = 'tel:' + PROFILE.phone.replace(/\s/g, '');

  name = signal('');
  email = signal('');
  message = signal('');
  error = signal('');
  sent = signal(false);

  send() {
    const name = this.name().trim();
    const email = this.email().trim();
    const message = this.message().trim();

    if (!name || !email || !message) {
      this.error.set('Please fill in all the fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.error.set('Please enter a valid email address.');
      return;
    }

    this.error.set('');
    this.sent.set(true);

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);

    // let the envelope animation play, then open the email app
    setTimeout(() => {
      window.location.href = `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
    }, 1400);

    setTimeout(() => {
      this.sent.set(false);
      this.name.set('');
      this.email.set('');
      this.message.set('');
    }, 4200);
  }
}