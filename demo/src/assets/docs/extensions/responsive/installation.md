### npm

```bash
npm install datatables.net-responsive@^3 datatables.net-responsive-dt@^3
```

### angular.json

Add these entries after the ones for DataTables, in `projects > your-app > architect > build > options`.

```json
"styles": [
  "node_modules/datatables.net-responsive-dt/css/responsive.dataTables.min.css"
],
"scripts": [
  "node_modules/datatables.net-responsive/js/dataTables.responsive.min.js"
]
```
