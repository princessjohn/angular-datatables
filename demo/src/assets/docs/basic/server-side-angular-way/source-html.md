```html
<table datatable [dtOptions]="dtOptions" class="row-border hover">
  <thead>
    <tr>
      <th>ID</th>
      <th>First name</th>
      <th>Last name</th>
    </tr>
  </thead>
  <tbody>
    @for (person of persons(); track $index) {
      <tr>
        <td>{{ person.id }}</td>
        <td>{{ person.firstName }}</td>
        <td>{{ person.lastName }}</td>
      </tr>
    } @empty {
      <tr>
        <td colspan="3">No data</td>
      </tr>
    }
  </tbody>
</table>
```
