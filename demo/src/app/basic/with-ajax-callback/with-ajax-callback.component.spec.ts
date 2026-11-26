import { ComponentFixture, TestBed} from '@angular/core/testing';

import { WithAjaxCallbackComponent } from './with-ajax-callback.component';
import { demoTestProviders } from '../../testing/demo-test-providers';

describe('WithAjaxCallbackComponent', () => {
  let component: WithAjaxCallbackComponent;
  let fixture: ComponentFixture<WithAjaxCallbackComponent>;

  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      imports: [WithAjaxCallbackComponent],
      providers: demoTestProviders
    }).createComponent(WithAjaxCallbackComponent);

    component = fixture.componentInstance;

    fixture.detectChanges(); // initial binding
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "AJAX with callback"', () => {
    const app = fixture.debugElement.componentInstance as WithAjaxCallbackComponent;
    expect(app.pageTitle).toBe('AJAX with callback');
  });

});
