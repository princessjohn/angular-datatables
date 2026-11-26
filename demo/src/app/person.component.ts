import { JsonPipe, Location } from '@angular/common';
import { Component, computed, inject, input, numberAttribute } from '@angular/core';

import { PersonService } from './person.service';

@Component({
  selector: 'app-person',
  templateUrl: './person.component.html',
  imports: [JsonPipe]
})
export class PersonComponent {
  private readonly location = inject(Location);
  private readonly personService = inject(PersonService);

  /** Bound from the `person/:id` route parameter. */
  readonly id = input.required({ transform: numberAttribute });
  protected readonly person = computed(() => this.personService.getPerson(this.id()));

  protected goBack(): void {
    this.location.back();
  }
}
