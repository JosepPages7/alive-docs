---
title: Request pages and saved values
description: How to add a requestpage section to a workspace script, save user answers with SaveValues, and connect script parameters to the workspace run dialog's Period and Dimension filters.
---

# Request pages and saved values

A workspace script can begin with a `requestpage` section so users can choose filters or options before the dataset runs. When the workspace runs, Business Central shows a filter dialog built from your `requestpage` definition, and applies the entered values before `begin` executes.

## Syntax

The `requestpage` section must be the first section in the script. Place `record(...)` sections and `field(...)` controls directly inside `layout { ... }`—do **not** wrap them in `area(Content)` or `group(...)`.

```al
requestpage
{
    SaveValues = true;
    Caption = 'Sales Report Options';

    layout
    {
        record(Customer; Cust)
        {
            Caption = 'Customer';
            filter("No.");
            filter("Country/Region Code");
        }
        field(Period; DateFilter)
        {
            Caption = 'Period';
        }
        field(MinSales; MinAmount)
        {
            Caption = 'Minimum Sales';
        }
    }
}

var
    Cust: Record Customer;
    DateFilter: Text;
    MinAmount: Decimal;

begin
    Dataset.AddColumn('No', 'Customer No.', 'Text');
    Dataset.AddColumn('Name', 'Name', 'Text');
    Dataset.AddColumn('Sales', 'Sales (LCY)', 'Number', 'sum');

    if Dataset.IsPreview() then
        exit;

    if DateFilter <> '' then
        Cust.SetFilter("Date Filter", DateFilter);
    Cust.SetAutoCalcFields("Sales (LCY)");

    if Cust.FindSet() then
        repeat
            if Cust."Sales (LCY)" >= MinAmount then
                Dataset.AddRow(Cust."No.", Cust.Name, Cust."Sales (LCY)");
        until Cust.Next() = 0;
end;
```

## Properties and controls

### Top-level properties

| Property | Required | Description |
| --- | --- | --- |
| `SaveValues` | No | `true` or `false` (default `false`). When `true`, Business Central remembers each user's last values per company and per workspace script dataset. |
| `Caption` | No | Dialog title text literal. |

### `record(TableName; RecVar)` sections

- Up to **4** `record(...)` sections per script. **All `record(...)` sections must appear before `field(...)` controls.**
- `TableName` must be the exact Business Central table name of the global record variable `RecVar`.
- No two sections may bind the same table or the same record variable.
- Use `filter(FieldName);` (bare, `"quoted"`, or `'literal'`) to pre-show specific fields, including FlowFilters. Users can still add other public fields from the table in the dialog.
- Hidden tables (`Access = Internal`) and non-public fields cannot be bound or filtered.
- Optional `Caption = '...';` overrides the section heading (defaults to the table caption).

### `field(ControlName; Var)` controls

- Up to **10** `field(...)` controls per script.
- `Var` must be a **global** variable of one of these types: `Text`, `Code`, `Date`, `Time`, `DateTime`, `Integer`, `Decimal`, `Boolean`, or `Option`.
- Optional `Caption = '...';` sets the label shown to the user (defaults to `ControlName`).
- Each field renders in Business Central's filter dialog as its own section with a single `Value` input (up to 2,048 characters).

### Naming rules

- Every `record` and `field` control name must be unique across the `requestpage`.
- Control names cannot contain `$` (reserved for internal storage keys).
- Cancelling the dialog stops the dataset run cleanly without an error.

## Connect to the workspace Run dialog (Period and Dimensions)

When a workspace asks for a **Period** or **Dimensions** in the shared Run dialog (see [Ask for filters at run](workspace-run-options.md)), ALive Analysis automatically binds those choices to `requestpage` fields whose **global variable name** and **type** match this table (matching is case-insensitive):

| Global variable name | Required type | What the Run dialog passes |
| --- | --- | --- |
| `DateFilter` | `Text` or `Code` | The selected Period as a Business Central date filter expression (for example `01/01/26..31/12/26`). |
| `StartDate` | `Date` | The first date of the selected Period (when the period is a single continuous range without `\|`). |
| `EndDate` | `Date` | The last date of the selected Period (when the period is a single continuous range without `\|`). |
| `GlobalDim1Filter` | `Text` or `Code` | Global Dimension 1 filter (when configured in General Ledger Setup). |
| `GlobalDim2Filter` | `Text` or `Code` | Global Dimension 2 filter (when configured in General Ledger Setup). |
| `ShortcutDim3Filter` … `ShortcutDim8Filter` | `Text` or `Code` | Shortcut Dimension 3 through 8 filters (when configured in General Ledger Setup). |

### How values are passed

- **Automatic injection (no second dialog):** When a workspace opens the Run dialog and a script's `requestpage` contains **only** recognized Period/Dimension fields (no extra custom fields and no `record(...)` sections) and every one of them receives a value, the Run dialog injects the values directly and skips showing a second dialog for that script.
- **Pre-fill:** When the script also has custom fields or `record(...)` sections, or when a parameter was left blank, the Run dialog pre-fills the matching fields in the script's own request page so the user can review or adjust them.
- **Always guard for blank values:** Users may leave a Period or Dimension blank, so check `if DateFilter <> '' then` or `if (StartDate <> 0D) and (EndDate <> 0D) then` before applying filters.

## How `SaveValues = true` works

- Saved values are stored per **user**, per **company**, and per **script dataset** inside Business Central.
- Values are saved whenever the user confirms the dialog and the script completes without error (if the script fails with an error, the previous saved values are kept).
- **Refresh** in the workspace viewer reuses the last answers without re-prompting; **Run with options…** prompts again.
- If a script feeds several datasets via `Dataset.SetOutput`, all of those datasets share the single `requestpage` and its saved values.
- If you later change a field's type or remove a table filter, stale saved values that no longer fit are ignored automatically.

## Related information

- [Code datasets (scripts)](workspace-script-dataset.md)
- [Ask for filters at run](workspace-run-options.md)
- [Script language overview](script-language.md)
- [Script language reference](script-reference.md)
