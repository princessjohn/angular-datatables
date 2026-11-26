import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonComponent } from './person.component';

describe('PersonComponent', () => {
  let fixture: ComponentFixture<PersonComponent>;

  const textFor = async (id: string) => {
    fixture.componentRef.setInput('id', id);
    fixture.detectChanges();
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).textContent;
  };

  beforeEach(() => {
    fixture = TestBed.createComponent(PersonComponent);
  });

  it('should show the person for the route id', async () => {
    expect(await textFor('860')).toContain('Superman');
  });

  it('should say when no person matches', async () => {
    expect(await textFor('0')).toContain('No person has the ID 0');
  });
});
