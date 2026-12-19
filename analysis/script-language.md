---
title: Script language overview
description: Structure of a workspace script, how ALive's sandboxed AL language compares to compiled AL, and what the read-only sandbox allows.
---

# Script language overview

Workspace scripts are written in **ALive's sandboxed AL script language**. It follows Business Central AL syntax so AL developers and partners can build complex datasets—such as multi-pass aggregations, tree walks, aging buckets, or custom period comparisons—directly inside Business Central without publishing an extension.

Workspace scripts are **read-only by design**. Every script runs inside a sandbox with the Business Central permissions of the user who runs the workspace, and it cannot modify business data.

## Structure of a script

A script is a single interpreted unit, not a compiled AL object. Its parts are:

1. An optional `requestpage` section at the very top, to ask the user for filters or options before the script runs. See [Request pages and saved values](script-request-pages.md).
2. One or more `var` sections and `procedure` declarations (in any order, before `begin` or after `end;`).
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

You can also omit `begin ... end;` for very short snippets that have no `requestpage` or declarations—the compiler wraps the snippet automatically.

## What works like AL

- **Common data types:** `Integer`, `BigInteger`, `Decimal`, `Boolean`, `Char`, `Text`, `Code`, `Date`, `Time`, `DateTime`, `Duration`, `DateFormula`, `Guid`, `Option`, `Label`, `Record` (and `temporary` records), `array`, `List`, `Dictionary`, and `TextBuilder`.
- **Control flow:** `if ... then ... else`, `case ... of` (with comma lists and `..` ranges), `for ... to` / `downto` (on `Integer`, `Date`, and `Char`), `foreach ... in`, `while ... do`, `repeat ... until`, `break`, `continue`, and `exit`.
- **Procedures:** Parameters by value or `var` (by reference), unnamed or named return values, local variables, and recursion. Optional `local` or `internal` modifiers are accepted.
- **Reading Business Central records:** `Get`, `FindSet`, `FindFirst`, `FindLast`, `Next`, `SetRange`, `SetFilter`, `SetCurrentKey`, `Ascending`, `SetAscending`, `CalcFields`, `CalcSums`, `SetLoadFields`, `AddLoadFields`, `SetAutoCalcFields`, `Mark` / `MarkedOnly`, `ChangeCompany`, and system fields (`SystemId`, `SystemCreatedAt`, `SystemModifiedAt`, and more).
- **Statement-form vs. expression-form calls:** Just like AL, `Customer.Get('10000');` raises an error if the record doesn't exist, whereas `if Customer.Get('10000') then` returns `true` or `false`.
- **FlowFields:** FlowFields are not calculated automatically; call `CalcFields` or `SetAutoCalcFields` before reading them.
- **Short-circuiting:** Just like AL, `and` and `or` evaluate both sides. Guard zero divisors, list bounds, or missing dictionary keys in nested `if` statements.
- **1-based positions:** Text functions, Text methods (`IndexOf`, `Substring`, `Remove`, `Insert`), arrays, and `List` positions all start at `1`.

For the complete list of types, methods, and built-in functions, see [Script language reference](script-reference.md).

## How scripts differ from compiled AL

- **Not an AL object:** Don't write `codeunit`, `report`, `page`, `table`, `trigger OnRun()`, or events. Write `requestpage`, `var`, `procedure`, and `begin ... end;` directly.
- **Output goes through `Dataset.*`:** Workspace scripts return rows by calling `Dataset.AddColumn` and `Dataset.AddRow` (or `Dataset.SetValue` + `Dataset.NextRow`). See [Code datasets (scripts)](workspace-script-dataset.md).
- **No procedure overloads or attributes:** Every procedure must have its own name. Attributes such as `[TryFunction]` aren't supported—check values beforehand instead (`Evaluate`, `Get`, and `Find` return `false` on failure).
- **No `Enum` variables:** Compare enum fields directly with `Rec.Field::Member` or `Enum::"Enum Name"::Member`, or store ordinals in an `Option` or `Integer` variable.
- **No nested collections or `with ... do`:** `List` and `Dictionary` cannot hold another `List` or `Dictionary` (use a combined dictionary key or a `temporary` record instead). Always qualify record fields with the record variable name (`Customer.Name`, not `with Customer do`).
- **Fewer platform types:** Types not listed in the [Script language reference](script-reference.md)—such as `RecordRef`, `JsonObject`, `HttpClient`, `XmlDocument`, streams, and `Codeunit` variables—are not supported.
- **`SetCurrentKey` never fails:** If no table key matches the fields you name, the engine still sorts the records by those fields.
- **Simplified `requestpage`:** Declare `record(...)` and `field(...)` directly inside `layout { ... }` without `area(Content)` or `group(...)`. See [Request pages and saved values](script-request-pages.md).

## Read-only sandbox boundaries

Workspace scripts run under the Business Central permissions of the user who runs the workspace and enforce strict read-only boundaries at both compile time and runtime:

- **No database changes:** Scripts cannot insert, modify, or delete database records, call `Validate`, lock tables, or commit transactions.
- **In-memory temporary records are allowed:** You can declare `Record "..." temporary` and use `Insert`, `Modify`, `Delete`, `DeleteAll`, and `ModifyAll` (without running table triggers) to accumulate, sort, or group rows in memory.
- **No object execution:** Scripts cannot run codeunits, reports, or pages, and cannot declare `Codeunit` variables.
- **Hidden tables and fields:** Tables marked `Access = Internal` and fields whose access is not `Public` are hidden in ALive Analysis and cannot be referenced in scripts (even as `temporary` records).
- **Protected tables:** Reading ledger entries, posted documents, and other protected tables requires the running user to hold Business Central read permission on those tables.
- **Statement limit:** A workspace can set a **Script statement limit** in **Workspace settings** to stop runaway loops cleanly.

## Compile checks in the code editor

Choose **Compile** (Ctrl+Shift+B) in the code editor to check syntax, table and field names, variables, procedures, option/enum members, argument counts, `Dataset.AddColumn` names/types/aggregations, and sandbox rules before closing. Errors appear in the **OUTPUT** pane and as red underlines in the editor.

## Related information

- [Code datasets (scripts)](workspace-script-dataset.md)
- [Script language reference](script-reference.md)
- [Request pages and saved values](script-request-pages.md)
- [Troubleshoot scripts](script-troubleshooting.md)
