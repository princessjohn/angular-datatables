import { Component } from '@angular/core';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  selector: 'app-f-a-q',
  templateUrl: './f-a-q.component.html',
  imports: [MarkdownComponent]
})
export class FAQComponent {
  protected readonly faqMd = 'assets/docs/faq.md';
}
