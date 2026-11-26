import { Service, signal } from '@angular/core';

export type DtVersion = 'v2' | 'v1';

/** The datatables.net major version whose documentation the reader is viewing. */
@Service()
export class DtVersionService {
  readonly version = signal<DtVersion>('v2');
}
