### npm

```bash
# JSZip is only needed for Excel export
npm install jszip datatables.net-buttons@^3 datatables.net-buttons-dt@^3
```

### angular.json

Add these entries after the ones for DataTables, in `projects > your-app > architect > build > options`.

```json
"styles": [
  "node_modules/datatables.net-buttons-dt/css/buttons.dataTables.min.css"
],
"scripts": [
  "node_modules/jszip/dist/jszip.js",
  "node_modules/datatables.net-buttons/js/dataTables.buttons.min.js",
  "node_modules/datatables.net-buttons/js/buttons.colVis.min.js",
  "node_modules/datatables.net-buttons/js/buttons.html5.min.js",
  "node_modules/datatables.net-buttons/js/buttons.print.min.js"
]
```

> For Excel export, `jszip.js` must come before `buttons.html5.min.js`.
