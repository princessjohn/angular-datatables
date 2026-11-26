```html
<!-- using-ng-template-ref.component.html -->
<p>You clicked on: <strong>{{ message() }}</strong></p>
<table datatable [dtTrigger]="dtTrigger" class="row-border hover"></table>

<ng-template #demoNg let-data="adtData" let-send="captureEvents">
  <app-demo-ng-template-ref [data]="data" (action)="send($event)" />
</ng-template>
```
