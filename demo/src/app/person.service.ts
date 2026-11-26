import { Service } from '@angular/core';

import data from '../data/data.json';
import { Person } from './person';

@Service()
export class PersonService {
  getPerson(id: number): Person | undefined {
    return data.data.find(person => person.id === id);
  }
}
