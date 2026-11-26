import { Component, computed, ElementRef, inject, input, linkedSignal, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MarkdownComponent } from 'ngx-markdown';

import { DtVersionService } from '../dt-version.service';
import { DemoDocs } from './demo-docs';

type TabId = 'preview' | 'install' | 'html' | 'ts';

interface Tab {
  id: TabId;
  label: string;
  /** Markdown file for the tab. The preview tab has none. */
  src?: string;
}

/**
 * Layout shared by the example pages: title, description and tabs for the live
 * preview and its source. Put the preview between the opening and closing tags.
 */
@Component({
  selector: 'app-base-demo',
  templateUrl: './base-demo.component.html',
  styleUrl: './base-demo.component.css',
  imports: [MarkdownComponent, RouterLink],
  host: {
    '(window:scroll)': 'onScroll()'
  }
})
export class BaseDemoComponent {
  readonly pageTitle = input.required<string>();
  readonly docs = input.required<DemoDocs>();
  readonly deprecated = input(false);

  protected readonly dtVersion = inject(DtVersionService).version;

  protected readonly tabs = computed<Tab[]>(() => {
    const docs = this.docs();
    const v2 = this.dtVersion() === 'v2';
    const install = v2 ? docs.install : (docs.installV1 ?? docs.install);
    const ts = v2 ? (docs.ts ?? docs.tsV1) : (docs.tsV1 ?? docs.ts);

    return [
      { id: 'preview', label: 'Preview' },
      ...(install ? [{ id: 'install', label: 'Installation', src: install } as const] : []),
      { id: 'html', label: 'HTML', src: docs.html },
      { id: 'ts', label: 'TypeScript', src: ts }
    ];
  });

  /** Stays on the chosen tab when the tab list changes, if that tab still exists. */
  protected readonly activeId = linkedSignal<Tab[], TabId>({
    source: this.tabs,
    computation: (tabs, previous) =>
      tabs.some(tab => tab.id === previous?.value) ? previous!.value : 'preview'
  });

  protected readonly source = computed(() => this.tabs().find(tab => tab.id === this.activeId())?.src);

  protected readonly scrolled = signal(false);
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  /** Arrow, Home and End keys move between tabs. */
  protected onTabKeydown(event: KeyboardEvent): void {
    const tabs = this.tabs();
    const current = tabs.findIndex(tab => tab.id === this.activeId());
    const next = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];

    if (next === undefined) {
      return;
    }
    event.preventDefault();
    this.activeId.set(tabs[next].id);
    this.tabButtons()[next].nativeElement.focus();
  }

  protected onScroll(): void {
    this.scrolled.set(window.scrollY > 300);
  }

  protected scrollToTop(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }
}
