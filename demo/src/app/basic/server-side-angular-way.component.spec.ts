import { ComponentFixture, TestBed} from '@angular/core/testing';
import { ServerSideAngularWayComponent } from './server-side-angular-way.component';
import { demoTestProviders } from '../testing/demo-test-providers';


let fixture: ComponentFixture<ServerSideAngularWayComponent>, component: null| ServerSideAngularWayComponent = null;

describe('ServerSideAngularWayComponent', () => {
  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      imports: [ServerSideAngularWayComponent],
      providers: demoTestProviders
    }).createComponent(ServerSideAngularWayComponent);

    component = fixture.componentInstance;

    fixture.detectChanges(); // initial binding
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Server side the Angular way"', () => {
    const app = fixture.debugElement.componentInstance as ServerSideAngularWayComponent;
    expect(app.pageTitle).toBe('Server side the Angular way');
  });
});
