import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app.component';
import { DtVersionService } from './dt-version.service';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(AppComponent);
    element = fixture.nativeElement;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have angular logo on navbar', () => {
    expect(element.querySelector('img[src="assets/angular.png"]')).toBeTruthy();
  });

  it('should have datatables logo on navbar', () => {
    expect(element.querySelector('img[src="assets/datatables.png"]')).toBeTruthy();
  });

  it('should open and close the menu', async () => {
    const button = element.querySelector<HTMLButtonElement>('.menu-button')!;

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
  });

  it('should share the selected DataTables version', () => {
    const select = element.querySelector('select')!;

    select.value = 'v1';
    select.dispatchEvent(new Event('change'));

    expect(TestBed.inject(DtVersionService).version()).toBe('v1');
  });
});
