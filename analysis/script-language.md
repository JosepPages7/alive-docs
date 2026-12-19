---
title: Script language overview
description: Structure of a workspace script, how the sandboxed AL language compares to compiled AL, and what the read-only sandbox allows.
---

# Script language overview

Workspace scripts use AL syntax and run directly inside Business Central, without compiling an extension. Use a script when a visual query isn't enough, such as for multi-pass aggregations, tree walks, aging buckets, or custom period comparisons.

Every script runs in a read-only sandbox with the Business Central permissions of the user who runs the workspace. It can read data the user has access to and cannot change database records.

## Structure of a script

A script has three parts:

1. An optional `requestpage` section at the top, to ask for filters or options before the script runs. See [Request pages and saved values](script-request-pages.md).
2. One or more `var` sections and `procedure` declarations, in any order, before `begin` or after `end;`.
3. The main `begin ... end;` block.

```al
requestpage
{
    SaveValues = true;
    layout
    {
        field(Period; DateFilter)
        {
            Caption = 'Period';
        }
    }
}

var
    DateFilter: Text;
    Customer: Record Customer;

procedure NetMargin(Sales: Decimal; Profit: Decimal): Decimal
begin
    if Sales = 0 then
        exit(0);
    exit(Round(Profit / Sales * 100, 0.1));
end;

begin
    Dataset.AddColumn('No', 'Customer No.', 'Text');
    Dataset.AddColumn('Name', 'Name', 'Text');
    Dataset.AddColumn('Sales', 'Sales (LCY)', 'Number', 'sum');
    Dataset.AddColumn('Margin', 'Margin %', 'Number', 'avg');

    if Dataset.IsPreview() then
        exit;

    if DateFilter <> '' then
        Customer.SetFilter("Date Filter", DateFilter);
    Customer.SetAutoCalcFields("Sales (LCY)", "Profit (LCY)");

    if Customer.FindSet() then
        repeat
            if Customer."Sales (LCY)" <> 0 then
                Dataset.AddRow(
                    Customer."No.",
                    Customer.Name,
                    Customer."Sales (LCY)",
                    NetMargin(Customer."Sales (LCY)", Customer."Profit (LCY)"));
        until Customer.Next() = 0;
end;
```

Short snippets with no `requestpage` or declarations can omit `begin ... end;`. The compiler wraps the snippet automatically.

## What works like AL

- Data types: `Integer`, `BigInteger`, `Decimal`, `Boolean`, `Char`, `Text`, `Code`, `Date`, `Time`, `DateTime`, `Duration`, `DateFormula`, `Guid`, `Option`, `Label`, `Record` (including `temporary` records), `array`, `List`, `Dictionary`, and `TextBuilder`.
- Control flow: `if ... then ... else`, `case ... of` (with comma lists and `..` ranges), `for ... to` and `downto` (on `Integer`, `Date`, and `Char`), `foreach ... in`, `while ... do`, `repeat ... until`, `break`, `continue`, and `exit`.
- Procedures with by-value or `var` parameters, unnamed or named return values, local variables, and recursion. Optional `local` and `internal` keywords are accepted.
- Reading Business Central records: `Get`, `FindSet`, `FindFirst`, `FindLast`, `Next`, `SetRange`, `SetFilter`, `SetCurrentKey`, `Ascending`, `SetAscending`, `CalcFields`, `CalcSums`, `SetLoadFields`, `AddLoadFields`, `SetAutoCalcFields`, `Mark`, `MarkedOnly`, `ChangeCompany`, and system fields (`SystemId`, `SystemCreatedAt`, `SystemModifiedAt`, and more).
- Statement-form vs. expression-form calls: `Customer.Get('10000');` raises an error if the record doesn't exist, whereas `if Customer.Get('10000') then` returns `true` or `false`.
- FlowFields need `CalcFields` or `SetAutoCalcFields` before you read them.
- `and` and `or` always evaluate both sides, as in AL. Guard zero divisors, list bounds, or missing dictionary keys in nested `if` statements.
- Text functions, Text methods (`IndexOf`, `Substring`, `Remove`, `Insert`), arrays, and `List` positions all start at `1`.

For the full list of types, methods, and built-in functions, see [Script language reference](script-reference.md).

## How scripts differ from compiled AL

- A script isn't an AL object. Leave out `codeunit`, `report`, `page`, `table`, `trigger OnRun()`, and events, and write `requestpage`, `var`, `procedure`, and `begin ... end;` directly.
- Rows go out through `Dataset.AddColumn` and `Dataset.AddRow` (or `Dataset.SetValue` and `Dataset.NextRow`). See [Code datasets (scripts)](workspace-script-dataset.md).
- Every procedure needs its own name; overloads aren't supported. Procedure attributes such as `[TryFunction]` aren't supported either, so check values beforehand instead (`Evaluate`, `Get`, and `Find` return `false` on failure).
- `Enum` variables aren't supported. Compare enum fields directly with `Rec.Field::Member` or `Enum::"Enum Name"::Member`, or store ordinals in an `Option` or `Integer` variable.
- `List` and `Dictionary` can't hold another `List` or `Dictionary`; use a combined dictionary key or a `temporary` record instead. `with ... do` isn't supported, so always qualify fields with the record variable name (`Customer.Name`).
- Platform types outside the [Script language reference](script-reference.md), such as `RecordRef`, `JsonObject`, `HttpClient`, `XmlDocument`, streams, and `Codeunit` variables, aren't supported.
- `SetCurrentKey` never fails. When no table key matches the fields you name, the engine sorts the records by those fields anyway.
- `requestpage` puts `record(...)` and `field(...)` directly inside `layout { ... }`, without `area(Content)` or `group(...)`. See [Request pages and saved values](script-request-pages.md).

## What the sandbox blocks

Workspace scripts run with the Business Central permissions of the user who runs the workspace and enforce these limits at compile time and at run time:

- No database writes. Scripts can't insert, modify, or delete database records, call `Validate`, lock tables, or commit transactions.
- `temporary` records are allowed in memory. Declare `Record "..." temporary` and use `Insert`, `Modify`, `Delete`, `DeleteAll`, and `ModifyAll` (without table triggers) to accumulate, sort, or group rows.
- No object runs. Scripts can't run codeunits, reports, or pages, and can't declare `Codeunit` variables.
- Hidden tables and fields. Tables marked `Access = Internal` and fields whose access isn't `Public` aren't available in ALive Analysis, even as `temporary` records.
- Protected tables. Reading ledger entries, posted documents, and other protected tables requires Business Central read permission for the running user.
- Statement limit. You can set **Script statement limit** in **Workspace settings** to stop runaway loops.

## Compile checks in the code editor

Choose **Compile** (Ctrl+Shift+B) in the code editor to check syntax, table and field names, variables, procedures, option and enum members, argument counts, `Dataset.AddColumn` names, types and aggregations, and sandbox rules before closing. Errors appear in the **OUTPUT** pane and as red underlines in the editor.

## Related information

- [Code datasets (scripts)](workspace-script-dataset.md)
- [Script language reference](script-reference.md)
- [Request pages and saved values](script-request-pages.md)
- [Troubleshoot scripts](script-troubleshooting.md)
