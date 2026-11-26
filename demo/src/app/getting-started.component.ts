import { Component, computed, inject } from '@angular/core';
import { MarkdownComponent } from 'ngx-markdown';

import { DtVersionService } from './dt-version.service';

@Component({
  selector: 'app-getting-started',
  templateUrl: './getting-started.component.html',
  imports: [MarkdownComponent]
})
export class GettingStartedComponent {
  private readonly dtVersion = inject(DtVersionService).version;

  protected readonly guide = computed(() =>
    this.dtVersion() === 'v2' ? 'assets/docs/get-started.md' : 'assets/docs/get-started-dtv1.md'
  );
}
