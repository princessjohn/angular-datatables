```html
<table datatable [dtTrigger]="dtTrigger" class="row-border hover"></table>

<ng-template #demoNg let-data="adtData" let-send="captureEvents">
  <app-demo-ng-template-ref [data]="data" actionText="View" (action)="send($event)" />
</ng-template>
```
