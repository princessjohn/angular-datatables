import { ComponentFixture, TestBed} from '@angular/core/testing';
import { RerenderComponent } from './rerender.component';
import { demoTestProviders } from '../testing/demo-test-providers';


let fixture: ComponentFixture<RerenderComponent>, component: null| RerenderComponent = null;

describe('RerenderComponent', () => {
  beforeEach(() => {
    fixture = TestBed.configureTestingModule({
      imports: [RerenderComponent],
      providers: demoTestProviders
    }).createComponent(RerenderComponent);

    component = fixture.componentInstance;

    fixture.detectChanges(); // initial binding
  });

  it('should create the app', () => {
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title "Rerender"', () => {
    const app = fixture.debugElement.componentInstance as RerenderComponent;
    expect(app.pageTitle).toBe('Rerender');
  });

  it('should recreate table when Rerender is clicked', async () => {
    const app = fixture.componentInstance as RerenderComponent;
    await fixture.whenStable();

    const rerenderSpy = spyOn(app, 'rerender' as any);

    const triggerBtns = Array.from(fixture.nativeElement.querySelectorAll('button')) as HTMLButtonElement[];
    const triggerBtn = triggerBtns.find(e => e.textContent?.includes('Rerender')) as HTMLButtonElement;

    triggerBtn.click();
    triggerBtn.dispatchEvent(new Event('click'));

    expect(rerenderSpy).toHaveBeenCalled();
  });

});
