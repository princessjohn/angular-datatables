import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DtVersionService } from '../dt-version.service';
import { demoTestProviders } from '../testing/demo-test-providers';
import { BaseDemoComponent } from './base-demo.component';

describe('BaseDemoComponent', () => {
  let fixture: ComponentFixture<BaseDemoComponent>;
  let element: HTMLElement;

  const tabs = () => Array.from(element.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const selected = () => element.querySelector('[role="tab"][aria-selected="true"]')!.textContent!.trim();

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: demoTestProviders });
    fixture = TestBed.createComponent(BaseDemoComponent);
    fixture.componentRef.setInput('pageTitle', 'Title');
    fixture.componentRef.setInput('docs', { intro: 'i.md', html: 'h.md', ts: 't.md', install: 'n.md' });
    element = fixture.nativeElement;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should list a tab for each source file', () => {
    expect(tabs().map(tab => tab.textContent!.trim())).toEqual(['Preview', 'Installation', 'HTML', 'TypeScript']);
  });

  it('should show the preview first', () => {
    expect(selected()).toBe('Preview');
    expect(element.querySelector<HTMLElement>('#panel-source')!.hidden).toBeTrue();
  });

  it('should move between tabs with the arrow keys', async () => {
    const list = element.querySelector('[role="tablist"]')!;

    list.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft' }));
    await fixture.whenStable();

    expect(selected()).toBe('TypeScript');
  });

  it('should keep the chosen tab when the version changes', async () => {
    tabs()[2].click();

    TestBed.inject(DtVersionService).version.set('v1');
    await fixture.whenStable();

    expect(selected()).toBe('HTML');
  });
});
