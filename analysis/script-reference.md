---
title: Script language reference
description: Complete reference of data types, statements, operators, built-in functions, record methods, text and collection methods, and Dataset functions available in sandboxed workspace scripts.
---

# Script language reference

This page lists every data type, statement, operator, built-in function, and method supported in ALive Analysis workspace scripts. Code that uses something not listed here is reported when you compile.

## Data types

### Scalar types

| Type | Notes |
| --- | --- |
| `Integer` | 32-bit signed whole number. |
| `BigInteger` | 64-bit whole number. Whole-number literals past 32-bit range promote to `BigInteger` automatically. |
| `Decimal` | Decimal number. |
| `Boolean` | `true` or `false` (`false < true`). |
| `Char` | Single character (`Ch := 'A'` or `Ch := 65`). |
| `Text`, `Text[n]` | Text string; optional max length enforced on assignment. |
| `Code`, `Code[n]` | Normalized to uppercase with leading and trailing spaces removed; optional max length enforced on assignment. |
| `Date` | Date value. Literals use `YYYYMMDD` + `D` (for example `20260131D`) or `0D` for blank. |
| `Time` | Time value. Literals use `HHMMSS` + `T` (for example `123000T`, `000000T` for midnight) or `0T` for blank. |
| `DateTime` | Date and time value. Use `0DT` for blank or `CreateDateTime(Date, Time)` to build one. |
| `Duration` | Elapsed time in milliseconds (for example `(EndDT - StartDT) / 3600000` for hours). |
| `DateFormula` | Date formula accepted by `CalcDate`, record fields, and `Evaluate`. |
| `Guid` | GUID value; works with `CreateGuid()`, `IsNullGuid()`, `Evaluate`, `=`, and `<>`. |
| `Option` | Local option variable, such as `Option Open,Released,"Pending Approval"`. |
| `Label` | Constant text initialized from a literal, such as `MyLbl: Label 'Total %1';` (supports optional `Comment`, `Locked`, and `MaxLength` properties). |

### Records, collections, and helpers

| Type | Notes |
| --- | --- |
| `Record <Table>` | Read-only Business Central table cursor, such as `Record Customer` or `Record "Cust. Ledger Entry"`. Tables marked `Access = Internal` are not available. |
| `Record <Table> temporary` | In-memory record buffer. Supports non-trigger in-memory writes (`Insert`, `Modify`, `Delete`, `DeleteAll`, `ModifyAll`). Must be passed with `var` to procedures. |
| `array[n] of T` | 1-dimensional, 1-based (`1..n`). Can be passed by value or `var` to procedures with matching element type and size. |
| `List of [T]` | 1-based dynamic list. Passed by reference and can be returned from procedures. Nested lists/dictionaries are not supported. |
| `Dictionary of [K, V]` | Key-value map. Passed by reference and can be returned from procedures. Nested lists/dictionaries are not supported. |
| `TextBuilder` | Efficient string builder (`Append`, `AppendLine`, `Clear`, `Length`, `ToText`). |

**Runtime limits per run:** up to 2,000 scalar slots (an `array[n]` uses `n` slots), 200 active `Record` variables, and 100 active `TextBuilder` variables (local variables are reclaimed when a procedure returns).

**Multiple variables on one line:** `var` sections accept comma-separated names of the same type (`Total, Subtotal: Decimal;`). Procedure parameters declare one parameter per type.

## Statements and operators

### Control flow

- **Conditionals:** `if Cond then Stmt [else Stmt]`, empty statement `;`.
- **Case:** `case Expr of Val1, Val2..Val3: Stmt; [else Stmt;] end;` (supports `case true of`, comma lists, and inclusive `..` ranges including enum members).
- **Loops:**
  - `for Var := From to To do Stmt` and `for Var := From downto To do Stmt` (`Integer`, `Date` stepping 1 day, or `Char` counters).
  - `foreach Var in Collection do Stmt` (works on a `List`, `Text.Split(...)`, `Dict.Keys()`, `Dict.Values()`, `List.GetRange(...)`, or a procedure returning a `List`).
  - `while Cond do Stmt`
  - `repeat Stmt1; ... until Cond`
- **Jumps:** `break` (exits the innermost loop), `continue` (skips to the next iteration), `exit` / `exit()` / `exit(Value)`.
- **Procedures:** Optional `local` or `internal` keyword, by-value and `var` parameters (including record fields and array elements), unnamed or named return values, and recursion.

### Operators (precedence from highest to lowest)

1. **Unary:** `not`, `-`, `+`
2. **Multiplicative:** `*`, `/`, `div`, `mod`, `and`
3. **Additive:** `+`, `-`, `or`, `xor`
4. **Relational:** `=`, `<>`, `<`, `>`, `<=`, `>=`, `in [val1, from..to, ...]` (ranges are inclusive)
5. **Assignment:** `:=`, `+=`, `-=`, `*=`, `/=`

**Notes:**
- `and` and `or` always evaluate both operands (no short-circuiting), matching AL.
- `+` concatenates as text when either side is `Text` or `Code`.
- `Date +/- Integer`, `Date - Date` (days), `DateTime +/- Duration`, `DateTime - DateTime`, and `Duration +/- Duration` are supported.
- Parentheses may be omitted on zero-argument calls (`Dataset.IsPreview`, `Customer.FindSet`, `Name.Trim.ToLower`).

### Literals and comments

- **Text:** `'Hello'`, escape a single quote as `''` (up to 1,024 characters per literal).
- **Date / Time / DateTime:** `20260131D`, `0D`, `123000T`, `000000T`, `0T`, `0DT`.
- **Option & Enum members:** `Rec.Field::Member`, `OptionVar::Member`, or `Enum::"Enum Name"::Member` / `"Enum Name"::Member` next to a record field (in comparisons, `SetRange`, `SetFilter`, `in`, `case`, `:=`, `TestField`).
- **Table numbers:** `Database::Customer` or `Database::"Sales Header"` resolves to the table number (useful with `Dataset.ContextTable()`). Hidden tables are not available.
- **Comments:** `// single-line` and `/* multi-line */`.

## Built-in functions

| Area | Functions |
| --- | --- |
| **Text** | `Format(Val [, Len [, Fmt]])`, `StrSubstNo(Template [, Args…])`, `StrLen(T)`, `StrPos(T, Sub)`, `CopyStr(T, Pos [, Len])`, `DelStr(T, Pos [, Len])`, `InsStr(T, Sub, Pos)`, `DelChr(T [, Where [, Which]])`, `SelectStr(Num, CommaStr)`, `PadStr(T, Len [, PadChar])`, `ConvertStr(T, From, To)`, `IncStr(T)`, `UpperCase(T)`, `LowerCase(T)` |
| **Date and time** | `Today()`, `WorkDate()`, `Time()`, `CurrentDateTime()`, `CreateDateTime(Date, Time)`, `CalcDate(Formula [, BaseDate])`, `DMY2Date(Day [, Month [, Year]])`, `Date2DMY(Date, What)`, `Date2DWY(Date, What)`, `DWY2Date(Day [, Week [, Year]])`, `DT2Date(DT)`, `DT2Time(DT)`, `NormalDate(Date)`, `ClosingDate(Date)` |
| **Numbers** | `Abs(N)`, `Power(Base, Exp)`, `Round(N [, Precision [, Direction]])`, `Random(Max)`, `Randomize([Seed])` |
| **Variables and arrays** | `Evaluate(VarOrField, Text [, FormatNo])`, `MaxStrLen(VarOrField)`, `ArrayLen(Arr)`, `CompressArray(Arr)`, `Clear(Var)` |
| **Session and diagnostics** | `CreateGuid()`, `IsNullGuid(Guid)`, `UserId()`, `CompanyName()`, `GuiAllowed()`, `TypeOf(Val)`, `Error(Template [, Args…])` |
| **Console** | `console.log`, `console.info`, `console.warn`, `console.error` (accept a template with `%1`…`%n` placeholders; never stop the script) |

`Evaluate` with `FormatNo = 9` parses culture-invariant XML format. On a record field, `Evaluate` sets the value in memory without running `OnValidate`. Calling `Error(...)` halts the dataset run and shows the message to the user.

## Value methods

Scalar variables and record fields support these methods:

| Value type | Methods |
| --- | --- |
| `Date` | `Year()`, `Month()`, `Day()`, `DayOfWeek()`, `WeekNo()`, `ToText([XmlFormat])` |
| `DateTime` | `Date()`, `Time()`, `ToText([XmlFormat])` |
| `Time` | `Hour()`, `Minute()`, `Second()`, `Millisecond()`, `ToText([XmlFormat])` |
| `Integer`, `Option` (variable) | `AsInteger()`, `ToText([XmlFormat])` |
| `BigInteger`, `Decimal`, `Boolean` | `ToText([XmlFormat])` |
| Option / Enum record field | `AsInteger()` (use `Format(Rec.Field)` for the caption; `ToText()` is not available on option/enum fields) |

Passing `true` to `ToText(true)` returns the culture-invariant XML representation (format 9).

## Record methods

### Reading, filtering, sorting, and calculating (database and temporary records)

| Purpose | Methods |
| --- | --- |
| **Find and navigate** | `Get([Key1, …])`, `Find([Which])`, `FindFirst()`, `FindLast()`, `FindSet()`, `Next([Steps])`, `Count()`, `CountApprox()`, `IsEmpty()` |
| **Filter and mark** | `Reset()`, `SetRange(Field [, From [, To]])`, `SetFilter(Field, Expr [, Val1…Val10])`, `GetFilter(Field)`, `GetFilters()`, `HasFilter()`, `GetRangeMin(Field)`, `GetRangeMax(Field)`, `SetRecFilter()`, `CopyFilters(FromRec)`, `FilterGroup(GroupNo)`, `Mark([Marked])`, `MarkedOnly([MarkedOnly])`, `ClearMarks()` |
| **Sort** | `SetCurrentKey(Field1, …)`, `CurrentKey()`, `Ascending([Asc])`, `SetAscending(Field, Asc)` |
| **Calculate and load** | `CalcFields([Field1, …])`, `CalcSums([Field1, …])`, `SetLoadFields([Field1, …])`, `AddLoadFields(Field1, …)`, `SetAutoCalcFields([Field1, …])` |
| **In-memory copy & check** | `Init()`, `Copy(FromRec)`, `TransferFields(FromRec [, InitPrimaryKeyFields])`, `TestField(Field [, Expected])`, `Rec1 := Rec2` |
| **Metadata and company** | `FieldNo(Field)`, `FieldName(Field)`, `FieldCaption(Field)`, `TableCaption()`, `TableName()`, `GetPosition([UseNames])`, `IsTemporary()`, `ChangeCompany(CompanyName)` |

- **System fields:** `SystemId`, `SystemCreatedAt`, `SystemCreatedBy`, `SystemModifiedAt`, and `SystemModifiedBy` can be read and filtered by name on any Business Central table.
- **`ReadIsolation`:** `Rec.ReadIsolation := IsolationLevel::ReadUncommitted` (or `Default`, `ReadCommitted`, `RepeatableRead`, `UpdLock`) is accepted for compatibility with copied AL snippets and ignored at runtime.
- **`SetFilter`:** Supports up to 10 placeholder values (`%1`…`%10`), passed natively to Business Central.
- **`ChangeCompany`:** Reads from another company under the running user's permissions.

### Temporary record methods (in-memory only)

On a `Record <Table> temporary` variable, you can also maintain in-memory rows to group, sort, or stage results before emitting them to `Dataset`:

| Method | Behavior |
| --- | --- |
| `Insert()` or `Insert(false)` | Inserts a row into the temporary buffer (statement-form raises on duplicate primary key; expression-form returns `Boolean`). |
| `Modify()` or `Modify(false)` | Updates the current row in the temporary buffer. |
| `Delete()` or `Delete(false)` | Deletes the current row from the temporary buffer. |
| `DeleteAll()` or `DeleteAll(false)` | Deletes all rows in the filtered temporary buffer. |
| `ModifyAll(Field, Value [, false])` | Updates one field across the filtered temporary buffer. |

These methods are **never allowed on database (non-temporary) records**, and passing `true` for `RunTrigger` is always blocked—even on temporary records—because table triggers cannot run inside the sandbox.

## Text methods

All text positions are **1-based**, matching AL. `IndexOf`, `IndexOfAny`, and `LastIndexOf` return `0` when not found. Use `CopyStr(T, Pos, 1)` rather than `T[Pos]`.

| Method | Notes |
| --- | --- |
| `Contains(Sub)`, `StartsWith(Sub)`, `EndsWith(Sub)` | Return `Boolean`. |
| `IndexOf(Sub [, Start])`, `IndexOfAny(Chars [, Start])`, `LastIndexOf(Sub [, Start])` | 1-based position, or `0` if not found. |
| `Substring(Start [, Length])`, `Insert(Pos, Value)`, `Remove(Pos [, Count])` | 1-based position. |
| `Replace(Old, New)` | Replaces all occurrences. |
| `ToUpper()`, `ToLower()` | Case conversion. |
| `Trim()` | Removes whitespace from both ends (takes no arguments). |
| `TrimStart([Chars])`, `TrimEnd([Chars])` | Removes whitespace or the specified characters from the start or end. |
| `PadLeft(Width [, PadChar])`, `PadRight(Width [, PadChar])` | Pads to `Width`. |
| `Split(Sep1 [, Sep2, …])` | Returns a `List of [Text]`. Use in a list assignment, `foreach`, `exit(...)`, or chained directly with `.Count()`, `.Get(i)`, `.Contains(v)`, or `.IndexOf(v)`. |

## List, Dictionary, and TextBuilder methods

| Type | Methods |
| --- | --- |
| **List** (1-based) | `Add(Val)`, `AddRange(Val1, …)` or `AddRange(OtherList)`, `Insert(Idx, Val)`, `Set(Idx, Val)`, `Get(Idx)`, `GetRange(Idx, Count)`, `Contains(Val)`, `IndexOf(Val)`, `LastIndexOf(Val)`, `Remove(Val)`, `RemoveAt(Idx)`, `RemoveRange(Idx, Count)`, `Reverse()`, `Count()` |
| **Dictionary** | `Add(Key, Val)` (errors if key exists), `Set(Key, Val)` (adds or updates), `Get(Key)` (errors if missing), `Get(Key, OutVar)` (returns `Boolean`), `ContainsKey(Key)`, `Remove(Key)`, `Count()`, `Keys()`, `Values()` |
| **TextBuilder** | `Append(Text)`, `AppendLine([Text])`, `Clear()`, `Length()`, `ToText()` |

`GetRange`, `Keys`, and `Values` can be assigned to a `List`, iterated with `foreach`, or chained with `.Count()`, `.Get(i)`, `.Contains(v)`, or `.IndexOf(v)`.

## Dataset functions

Workspace scripts emit rows through the `Dataset` namespace:

| Function | Summary |
| --- | --- |
| `Dataset.AddColumn(Name, Caption, Type [, Aggregation])` | Declares a column before the first row. `Type` is `Text`, `Number`, `Boolean`, `Date`, `DateTime`, or `Time` (aliases such as `Code`, `Decimal`, `Integer`, `BigInteger`, `Bool` are accepted). `Aggregation` is `sum`, `avg`, `min`, `max`, `count`, or blank (`sum`/`avg` require `Number`). |
| `Dataset.AddRow(Val1, …)` | Appends one row with one value per declared column. |
| `Dataset.SetValue(ColumnName, Value)` / `Dataset.NextRow()` | Builds a row column by column (by column `Name`, not caption), then commits it. |
| `Dataset.RowCount()` | Number of rows added so far to the current output. |
| `Dataset.IsPreview()` | `true` while the Workspace Studio discovers columns. Call `if Dataset.IsPreview() then exit;` after `AddColumn` to skip slow work. |
| `Dataset.SetOutput(Name)` | Switches to another named output so one script can feed several datasets (`''` returns to the default output). |
| `Dataset.Context()` / `Dataset.ContextTable()` | Filter text (apply with `SetFilter`) and table number when the workspace opens from a card or list. |

For examples and multi-output details, see [Code datasets (scripts)](workspace-script-dataset.md).

## Related information

- [Script language overview](script-language.md)
- [Code datasets (scripts)](workspace-script-dataset.md)
- [Request pages and saved values](script-request-pages.md)
- [Troubleshoot scripts](script-troubleshooting.md)
