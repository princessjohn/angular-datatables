import { ComponentFixture, TestBed} from '@angular/core/testing';

import { NewServerSideComponent } from './new-server-side.component';
import { demoTestProviders } from '../../testing/demo-test-providers';

describe('NewServerSideComponent', () => {
  let component: NewServerSideComponent;
  let fixture: ComponentFixture<NewServerSideComponent>;

  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      imports: [NewServerSideComponent],
      providers: demoTestProviders
    }).createComponent(NewServerSideComponent);

    component = fixture.componentInstance;

    fixture.detectChanges(); // initial binding
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Server-side processing"', () => {
    const app = fixture.debugElement.componentInstance as NewServerSideComponent;
    expect(app.pageTitle).toBe('Server-side processing');
  });
});
