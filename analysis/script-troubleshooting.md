---
title: Troubleshoot scripts
description: Common compile errors, sandbox messages, Dataset errors, and runtime errors in workspace scripts, and how to fix them.
---

# Troubleshoot scripts

When a workspace script fails to compile, errors appear in the code editor's **OUTPUT** pane with a line number. When a script fails while running a workspace, the viewer shows the error message and line number.

If you have ALive AI installed, you can also use **Assistant** > **Fix this script…** in the code editor—or **Fix with AI…** directly in the viewer's error banner during a Studio run.

## Sandbox and security errors

Workspace scripts are strictly read-only. If you adapt AL code from elsewhere, these messages indicate operations the sandbox blocks:

| Message | Cause and fix |
| --- | --- |
| `... on a non-temporary record is not allowed in sandboxed scripts` / `SandboxViolation: ...` | You called `Insert`, `Modify`, `Delete`, `DeleteAll`, or `ModifyAll` on a database record. Workspace scripts cannot change Business Central data. If you only need an in-memory buffer, declare the variable with `temporary` (for example `TempBuf: Record "Sales Line" temporary;`). |
| `... with RunTrigger=true is not allowed in sandboxed scripts` | Table triggers cannot run in sandboxed scripts, even on temporary records. Omit the trigger argument or pass `false` (`TempBuf.Insert(false)`). |
| `Validate is not allowed in sandboxed scripts` | `OnValidate` triggers can write to the database. Assign the field directly (`TempBuf.Quantity := 1;`) instead. |
| `Commit` / `LockTable` / `Page.Run` / `Report.Run` / `Codeunit.Run` `is not allowed in sandboxed scripts` | Transactions, locking, and launching Business Central objects are blocked in workspace scripts. Remove those calls; to include a Business Central report or financial report in a workspace, add a [Report dataset](workspace-report-dataset.md) or [Financial report dataset](workspace-financial-report-dataset.md) instead. |
| `Permissions declarations have no effect in sandboxed scripts` | Remove the `Permissions = ...;` section; workspace scripts always run read-only under the user's own Business Central permissions. |
| `Table <Name> is not available in ALive Analysis` / `Field <Field> on record <Var> is not available in ALive Analysis` | The table is marked `Access = Internal` or the field is not `Public`. Hidden tables and fields are unavailable in ALive Analysis (even as `temporary` records). Use a public table/field instead. |
| `MissingPermission Read on protected table <Table>` | The user running the workspace does not have Business Central read permission on that ledger, posted document, or protected table. Grant the user the appropriate Business Central permission set. |
| `StepLimit: the script was stopped after <Limit> statements` | The script hit the workspace's **Script statement limit** (often caused by an infinite loop—check that `repeat ... until Rec.Next() = 0;` calls `Next()`). If the script legitimately needs more steps, raise **Script statement limit** in **Workspace settings** (or set `0` for unlimited). |

## Common compile errors

| Message | Cause and fix |
| --- | --- |
| `A script is not an AL object: leave out the codeunit/report header...` | Remove `codeunit ... { trigger OnRun() ... }` and write `requestpage`, `var`, `procedure`, and `begin ... end;` directly. |
| `UnknownType <Name>` | The data type is not supported in sandboxed scripts (for example `Codeunit`, `RecordRef`, `JsonObject`, `HttpClient`, or a misspelled table name). Check the [Script language reference](script-reference.md). |
| `Enum variables are not supported` | Don't declare `MyVar: Enum "..."`. Compare fields directly with `Rec.Field::Member` or `Enum::"Name"::Member`, or use an `Option` or `Integer` variable. |
| `Enum::"Name"::Member ... is supported next to a record field` | Use `Rec.Field::Member` when the expression is not directly comparing or assigning a record field. |
| `An option or enum field has no ToText` | Write `Format(Rec.Field)` for its caption, or `Rec.Field.AsInteger()` for its ordinal. |
| `Only an array variable takes [ ]` | Text indexing like `MyText[1]` isn't supported. Use `CopyStr(MyText, 1, 1)`. |
| `Only 0DT is a DateTime literal` | Build non-blank DateTime values with `CreateDateTime(20260131D, 120000T)`. |
| `Trim takes no argument` | To strip specific characters, use `TrimStart(Chars)` and `TrimEnd(Chars)` (or `DelChr`). |
| `A List or Dictionary inside a List or Dictionary is not supported` | Use a `Dictionary` with a combined key (such as `Key1 + '|' + Key2`) or a `temporary` record instead. |
| `Procedure <Name> is declared twice: scripts have no overloads` | Give each procedure a distinct name. |
| `[TryFunction] is not supported in scripts` | Check values before calling instead; `Evaluate`, `Get`, and `Find` return `false` when called inside an `if` condition. |
| `Record sections must be declared before fields` | In `requestpage { layout { ... } }`, move all `record(...)` blocks above all `field(...)` blocks. |
| `Unknown requestpage property ...` / `field must be inside a layout section` | Remove standard AL wrappers like `area(Content)`, `group(...)`, `ApplicationArea`, or `ToolTip`. See [Request pages and saved values](script-request-pages.md). |
| `continue is only allowed inside a loop` / `break is only allowed inside a loop` | Check that `break` or `continue` sits inside a `for`, `foreach`, `while`, or `repeat` loop. |

## Dataset errors

| Message | Cause and fix |
| --- | --- |
| `The script declared no columns (Dataset.AddColumn) and added no rows.` | Call `Dataset.AddColumn(...)` before exiting—including when `Dataset.IsPreview()` is `true`. |
| `Dataset.AddColumn: declare all columns before the first row is added` | Declare every column for an output before calling `Dataset.AddRow` or `Dataset.SetValue` on that output. |
| `Dataset.AddColumn: "<Name>" is not a valid column name` | Column names must be 1–100 characters of letters, digits, and `_`, and cannot start with a digit or `$`. Put spaces or symbols in the `Caption` (second argument) instead. |
| `Dataset.AddColumn: aggregation sum\|avg needs a Number column` | Use `'Number'` (or an alias like `'Decimal'`/`'Integer'`) as the column type, or use `'count'`, `'min'`, `'max'`, or `''`. |
| `Dataset.AddRow expects <N> value(s) ... but got <M>` | Pass exactly one argument to `Dataset.AddRow` for each `Dataset.AddColumn` call on the current output. |
| `Dataset.SetValue: unknown column "<Name>"` | Pass the column's internal **Name** (first argument of `AddColumn`), not its Caption. |
| `Dataset.AddRow` / `Dataset.SetOutput: finish the row started with Dataset.SetValue by calling Dataset.NextRow() first` | Call `Dataset.NextRow()` to commit the pending row before calling `AddRow` or switching outputs with `SetOutput`. |
| `The script of the dataset "<Name>" has no output "<Output>"` | Check the spelling of the name passed to `Dataset.SetOutput('<Output>')` and make sure that code path always runs (even in preview). |
| `Dataset: '<Val>' is not a number` / `... not a date` | The value passed to `AddRow` or `SetValue` doesn't match the column's declared type. Pass a typed value (such as `Date` or `Decimal`) or check the column's declared type. |

## Common runtime errors

| Message | Cause and fix |
| --- | --- |
| `The <Table> does not exist. Identification fields and values: ...` | A statement-form `Rec.Get(...)` (or `FindFirst`/`FindSet`) found no row. Wrap it in `if Rec.Get(...) then` when a missing row is expected. |
| `Division by zero` | Guard divisions with `if Denominator <> 0 then` in a separate `if` statement (remember `and` does not short-circuit). |
| `Add: the dictionary already contains the key ...` | Use `Dict.Set(Key, Value)` to add-or-update, or check `if not Dict.ContainsKey(Key) then` first. |
| `Get: the dictionary does not contain the key ...` | Use the two-argument form `if Dict.Get(Key, Val) then` or check `Dict.ContainsKey(Key)` first. |
| `... index <I> is out of range` | Remember that arrays, `List`, and **Text** methods (`Substring`, `Remove`, `Insert`, `IndexOf`) are all **1-based** (`1..Count` / `1..Length`). |
| `Split can only be used in a list assignment or foreach loop` | Assign `Split`, `GetRange`, `Keys`, or `Values` to a `List` variable, iterate it with `foreach`, or chain `.Count()`, `.Get(i)`, `.Contains(v)`, or `.IndexOf(v)`. |
| `Parameter <P> of procedure <Proc>: pass a temporary record with var` | Add `var` before the temporary record parameter in the procedure signature. |
| `SetAscending: sorting <F> the other way from the first field of the key is not supported` | Sort the whole key with `Ascending(false)`, or put the field first in `SetCurrentKey`. |
| `The length of the string is <N>, but it must be less than or equal to <M> characters` | The variable or field has a shorter length limit (for example `Code[20]`). Increase the variable size, remove the length cap (`Text`), or truncate with `CopyStr`. |
| `Cannot change to company <Name>` | Check the company name spelling and that the running user has access to that company. |
| `Too many variables` / `Too many record variables` | A run hit the symbol table cap (2,000 scalar slots, 200 active records, 100 active `TextBuilder`s). Move temporary variables into helper procedures so their slots are reclaimed on return. |

## Related information

- [Code datasets (scripts)](workspace-script-dataset.md)
- [Script language overview](script-language.md)
- [Script language reference](script-reference.md)
- [Troubleshoot running workspaces](workspace-troubleshooting-run.md)
