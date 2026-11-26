import { ConfigColumns } from 'datatables.net';

/** The three columns most demos on this site show. Returns a new array for each table. */
export const personColumns = (): ConfigColumns[] => [
  { title: 'ID', data: 'id' },
  { title: 'First name', data: 'firstName' },
  { title: 'Last name', data: 'lastName' }
];
