## My table does not show a changed value

Angular 22 apps run without zone.js by default. DataTables calls `rowCallback`, `ajax` and button actions from outside Angular, so keep any value your template shows in a signal and call `set` or `update` on it. The [row click example](#/advanced/row-click-event) does this.

## My table does not change when I change `dtOptions`

DataTables reads the options once. Call `destroy()` on the instance, then emit new options on `dtTrigger`, as in the [rerender example](#/advanced/rerender).

## DataTables warning: Cannot reinitialise DataTable

This happens when a table that already exists is initialised again with other options. Destroy it first, or add `destroy: true` to `dtOptions`. See [DataTables tech note 3](https://datatables.net/manual/tech-notes/3).

## DataTables warning: Requested unknown parameter

A column in `dtOptions` names a property that the data does not have. Compare your response with the [quickstart example](#/basic/with-ajax) and read [DataTables tech note 4](https://datatables.net/manual/tech-notes/4).

## Why is the "Angular way" deprecated?

That approach renders the rows with `@for` and gives DataTables an empty `data` array, so DataTables does not know about the rows. Extensions that read the data, such as the PDF and CSV exports, then fail. Use [TemplateRef](#/advanced/using-template-ref) or [pipes](#/advanced/using-pipe) to control how cells look.

## Columns do not resize when I use ColReorder

Compare your project with [this example project](https://github.com/shanmukhateja/adt-resize-col-demo), and see issues [#1496](https://github.com/l-lin/angular-datatables/issues/1496) and [#1485](https://github.com/l-lin/angular-datatables/issues/1485).

## The column data does not move when I reorder the headers

This usually happens with the deprecated "Angular way". See [this explanation](https://github.com/l-lin/angular-datatables/issues/1496#issuecomment-764692564).

## The screen is blank when I use `visible: true` with TemplateRef or pipes

This was fixed in [version 15.0.1](https://github.com/l-lin/angular-datatables/releases/tag/v15.0.1). Upgrade to that version or later.
