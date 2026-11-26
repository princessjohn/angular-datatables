import { NgOptimizedImage } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { DtVersion, DtVersionService } from './dt-version.service';
import { NAVIGATION } from './navigation';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  imports: [NgOptimizedImage, RouterLink, RouterLinkActive, RouterOutlet],
  host: {
    '(document:keydown.escape)': 'menuOpen.set(false)'
  }
})
export class AppComponent {
  private readonly dtVersionService = inject(DtVersionService);

  protected readonly navigation = NAVIGATION;
  protected readonly dtVersion = this.dtVersionService.version;
  /** Only has an effect on narrow screens, where the navigation is a drawer. */
  protected readonly menuOpen = signal(false);

  protected selectVersion(version: string): void {
    this.dtVersionService.version.set(version as DtVersion);
  }
}
