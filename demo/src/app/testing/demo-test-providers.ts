import { HttpClient, provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { provideMarkdown } from 'ngx-markdown';

/** What the example pages need from the application. */
export const demoTestProviders = [
  provideRouter([]),
  provideHttpClient(),
  provideMarkdown({ loader: HttpClient })
];
