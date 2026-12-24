---
title: Starter templates
description: The ready-made workspaces that ship with ALive Analysis, grouped by area, what each one shows, which ones are fast and which read entries, and how to create a workspace from a template.
---

# Starter templates

ALive Analysis includes 55 ready-made workspaces, called templates, that you can create in one step and then adapt.

## Create a workspace from a template

1. Open the **ALive Workspace Studio**.
2. In the **Workspaces** panel, choose **+**, and then choose **From a template…** (or open a workspace's **…** menu and choose **New from a template…**). The **New from a template** dialog opens.
3. To narrow the list, choose a group on the left, such as **Finance** or **Sales**, or type in **Search templates**. The search looks in the title and the description of each template. Choose **All templates** to see every template again.
4. Choose the card of a template.

The Studio creates the workspace, named after the template (with a number, such as **Sales analysis (2)**, when the name is taken), and opens it. Like any new workspace, only administrators can run it until you share it. See [Who can see and run workspaces](workspace-permissions.md).

To close the dialog without creating a workspace, choose **X** or press Esc.

The templates' titles, texts, and Sheet view labels are also available in Spanish.

No template contains a financial report, because financial reports are your company's own. To start from them, choose **From a financial report…** instead. See [Financial report datasets](workspace-financial-report-dataset.md).

## Fast templates and templates that read entries

Each card carries a mark that tells you how the template behaves in a large company:

| Mark | What it means |
| --- | --- |
| **Fast** | The template reads totals Business Central already keeps, such as a customer's sales or an account's net change, or a small set such as the open order lines. Its speed does not depend on how many entries the company has. |
| **Reads entries** | The template reads the entries of the period you run, or a log. It is fine for a month or a year and slower in a large company. |

Point to a mark to read its explanation.

For a template that reads entries:

- Run it for a short period. See [Ask for filters at run](workspace-run-options.md).
- Or schedule it, so it runs in the background and opens at once with that data. You schedule a workspace on the **ALive Workspaces** page, and a scheduled run is personal. See [Schedule a workspace to run in the background](workspace-schedule.md).

Sixteen templates read entries: **Receivables & payables aging**, **Cash flow forecast**, **Customer and vendor ledger detail**, **Customer delivery performance**, **Daily sales**, **G/L activity detail**, **Inventory aging**, **Item sales by customer**, **Payment behaviour**, **Production output and scrap**, **Project usage and invoicing by type**, **Reminders**, **Returns**, **Stock by lot and serial number**, **System health** and **Vendor delivery performance**. The other 39 are fast.

## The templates

Most templates ask for the period when they run and start from a default period, shown below. See [Ask for filters at run](workspace-run-options.md).

### Finance

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Actual vs budget** | Each income statement account's result month by month against its G/L budget: the variance and the share of the budget reached. Choose the budget in **Budget Filter** when you run it; left blank, every budget is added up. | Fast | This fiscal year |
| **Cash flow forecast** | The cash expected in and out by due date: open customer and vendor entries and the outstanding amounts of open sales and purchase orders, next to the balance of the bank accounts. An overdue item stays in the month it fell due. | Reads entries | None |
| **Cash position** | The bank accounts month by month: each account's balance at the end of every month, next to the month's movement. | Fast | Last 12 months |
| **Customer and vendor ledger detail** | The customer and vendor ledger entries of the period, one by one: amount, remaining amount, document and due date, by customer or vendor and by document type. A vendor's invoices are negative, as in Business Central. | Reads entries | This month |
| **Customer credit & exposure** | Each customer's live credit exposure today: balance, overdue balance, shipped not invoiced and open sales orders against the credit limit, with utilization %, overdue % and customers over or near their limit. | Fast | None |
| **Financial ratios** | Margins, returns and the balance sheet structure for the period against the same period a year earlier, from each G/L account's **Account Category**: tiles, trends by month, both statements and a [Sheet view](workspace-sheet-view.md) with every formula. The current and quick ratios aren't included, because they depend on how your chart of accounts is set up. | Fast | This fiscal year |
| **Fixed assets** | Each fixed asset in its depreciation books: acquisition cost, accumulated depreciation and book value by class and by asset, and the acquisitions and depreciation month by month. An asset shows once for each depreciation book, so pick the book in the slicer. | Fast | Last 12 months |
| **G/L activity detail** | The general ledger entries of the period, one by one: debit, credit and amount by account, document and source code. A second page shows each account's opening balance, movement and closing balance. A period that ends on a year's last day leaves out the year-end closing entries. | Reads entries | This month |
| **G/L by dimension** | The income statement by the values of the company's two global dimensions, such as department and project, month by month. | Fast | This fiscal year |
| **G/L by period** | The general ledger by account and month: the income statement with its monthly result as a bridge, and the balance sheet as each account's balance at the end of every month. | Fast | This fiscal year |
| **Payment behaviour** | How many days customers take to pay, and how many days you take to pay vendors: the closed invoices of the period, with the days from posting to closing and the days late against the due date. | Reads entries | Last 12 months |
| **Receivables & payables aging** | Open customer and vendor entries in aging buckets at the work date (not due, 1-30, 31-60, 61-90 and over 90 days), with the total and the overdue amount, and the net position by bucket. | Reads entries | None |
| **Reminders** | The overdue customer entries with no reminder yet, and why; the reminders issued in the period, level by level, with what happened to each invoice afterwards (settled, reminded again or still open) and the days it took to settle; and the fees and interest charged against what customers paid of them. The open entries are the ones open today, whatever the period. | Reads entries | Last 12 months |
| **Return orders not invoiced** | The sales return order lines received and not yet credited, and the purchase return order lines shipped and not yet credited: the credit memos you owe your customers and the ones you expect from your vendors. The amount includes VAT. | Fast | None |
| **Shipped & received not invoiced** | The sales order lines shipped and not invoiced, and the purchase order lines received and not invoiced, with their amount excluding and including VAT: what to accrue at month end. Return orders aren't included. | Fast | None |
| **Working capital** | Receivables, inventory and payables today against the sales, purchases and cost of goods sold of the period, in a [Sheet view](workspace-sheet-view.md): net working capital, DSO, DIO, DPO and the cash conversion cycle. | Fast | Last 12 months |

### Sales

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Customer delivery performance** | The sales shipment lines posted in the period against the promised, requested or planned delivery date: the on-time %, the late lines and the days late, by customer, by item and by month. It counts lines, not quantities. | Reads entries | Last 12 months |
| **Customer retention** | Each customer's sales in the period beside the same period a year earlier: the new, rising, falling and lost customers, and how much of last year's sales was kept. A change of more than 10 % counts as rising or falling. | Fast | Last 12 months |
| **Customers by quintile** | The customers with sales in the period, ranked by their sales and split into five groups with the same number of customers: how much of the sales each fifth brings, the average sales per customer and the margin. | Fast | Last 12 months |
| **Daily sales** | The sales day by day: sales, profit and number of invoices, beside the same day a month earlier. Run for the month to date, it compares this month so far with the same days of last month. | Reads entries | Month to date |
| **Dormant customers** | The customers who bought in the period you run but not in its last 90 days: their last sale, the days without buying and what they bought, to win them back before they are lost. | Fast | Last 12 months |
| **Item sales & margin** | Sales, cost and margin by item and month, with the item category: sales against margin % for each item, the Pareto of sales, best sellers and the monthly pattern. | Fast | This fiscal year |
| **Item sales by category** | A code dataset (script) with sales, cost and margin by item and month and the whole item category tree, at any depth: a drill from the top category down to the item. | Fast | This fiscal year |
| **Item sales by customer** | What each customer bought of each item: quantity, sales, cost and margin by customer, item and month. | Reads entries | This fiscal year |
| **Open orders and quotes** | The open sales and purchase quotes and orders with the document's own amount: by type, age, status, salesperson or purchaser, the largest customers and vendors, and the quotes that expired. Amounts in a foreign currency are converted with the document's exchange rate. | Fast | None |
| **Returns** | What was returned and credited in the period: the items on posted sales and purchase credit memos, by customer or vendor, item, return reason and month. | Reads entries | Last 12 months |
| **Sales analysis** | Sales and profit by customer and month: the last 12 months against the 12 before them, the growing and declining customers, top customers, countries and the monthly trend. | Fast | Last 24 months |
| **Sales by salesperson** | Sales and profit by salesperson and month: the ranking of salespeople, their margin, the monthly trend and each one's customers. The salesperson is the one on the customer card today, not the one on each document. | Fast | Last 12 months |
| **Sales pipeline** | The opportunities in progress in Relationship Management: the pipeline by sales cycle stage as a funnel, and the weighted value by salesperson and by expected closing month. | Fast | None |
| **Sales scorecard** | The last fiscal year of the run month by month against the same month a year earlier, in a [Sheet view](workspace-sheet-view.md): sales, the change %, profit, margin % and sales year to date. | Fast | Last 2 fiscal years |

### Purchasing

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Purchase analysis** | Purchases by vendor and month, with the discounts received: top vendors, countries, the monthly trend and today's open orders, plus purchases by item category and each item's average unit cost. | Fast | This fiscal year |
| **Purchases by item and location** | What was bought of each item in each location month by month: amount, quantity and average unit cost by location, by category and by item. | Fast | Last 12 months |
| **Replenishment by vendor** | Each vendor's purchased items: stock, open orders and the period's usage against the item's reorder point, to see what is below it and by how much. A report, not a planning run. | Fast | Last 12 months |
| **Rising and falling vendors** | Each vendor's purchases in the period beside the same period a year earlier: the change, the vendors rising and falling most, and the new and the lost ones. A change of more than 10 % counts as rising or falling. | Fast | Last 12 months |
| **Vendor delivery performance** | The purchase receipt lines posted in the period against the date the vendor promised, or the expected receipt date when none was promised: the on-time %, the late lines and the days late, by vendor, by item and by month. It counts lines, not quantities. | Reads entries | Last 12 months |

### Inventory

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **ABC analysis** | The items with sales in the period, ranked by sales and classed A, B and C: the few items that make 80 % of the sales, the next 15 % and the long tail of the last 5 %. | Fast | Last 12 months |
| **Bin contents** | Every bin content of the warehouse with the quantity in it now: by location, zone, bin and item, with the empty bins and the ones below their minimum or above their maximum. Empty when no location uses bins. | Fast | None |
| **Inventory aging** | Every open item ledger entry with positive remaining stock today in age buckets at the work date (0-30, 31-60, 61-90, 91-180 and over 180 days): value at unit cost by bucket, location and item, for all inventory items without requiring item tracking. | Reads entries | None |
| **Inventory by location** | Each item's stock in each location: the quantity on hand and its value at unit cost by location and by category, the items worth most, and the net change month by month. | Fast | Last 12 months |
| **Slow-moving stock** | Each item's stock on hand today beside what it sold in the period: the stock with no sale at all, the stock beyond what the whole period sold, and their value, by item and by category. | Fast | Last 12 months |
| **Stock by lot and serial number** | What is on hand of each lot and each serial number today: remaining quantity and value by item, location and expiration date, with what has expired and what expires soon. Empty when item tracking is not used. | Reads entries | None |
| **Supply and demand** | Each inventory item's demand against its supply month by month, and what is available after them, with the open sales and purchase order lines behind the figures on a second page. | Fast | This fiscal year |

### Production

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Production orders** | The open production orders (planned, firm planned and released): remaining quantity, expected cost and progress by status and due date, the components still to consume, and the load of the work centers against their capacity. | Fast | This year |
| **Production output and scrap** | What production finished in the period and what it cost, by category, item and order; what each operation scrapped and why; and the setup, run and stop time of each work center. Output and scrap are counted per operation, so they don't add up to the finished output. | Reads entries | Last 12 months |
| **Work center and machine center load** | Each work center and machine center month by month: the effective capacity of its shop calendar against the time the production orders need, with the load % and the free capacity. A work center's need includes its machine centers', so the two are on separate pages. | Fast | This fiscal year |

### Projects

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Projects** | Each project and its tasks: budget cost against actual cost, billable against invoiced, what is left to invoice and how much of the usage was invoiced (realization %), by project and by customer, and the actual cost and invoicing month by month. | Fast | Last 12 months |
| **Project usage and invoicing by type** | What the projects used and what was invoiced in the period, by type (resources, items and G/L accounts): quantity, cost and amount by resource or item, by project and by month. | Reads entries | Last 12 months |
| **Resource utilization & profitability** | Each resource month by month from its own FlowFields: capacity, usage, sales, utilization %, billability % and margin by resource group and by resource. | Fast | Last 12 months |

### Service

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Service orders** | The open service orders: by status, priority and type, the ones past their response date and the service items not yet allocated, and their service item lines by repair status, fault code and symptom code. **Response** reads the dates: an order with a starting date is **Started**; otherwise it is **Overdue** when its response date is before the work date. Service Management needs the Premium licence. | Fast | None |
| **Service contracts and items** | Each service contract with its own figures for the period, as on the Contract Statistics page: annual amount, invoiced, cost and profit, by contract group and by expiry. A second page shows each service item month by month: what was invoiced against the cost of the usage, and the parts and resources spent. Contract quotes and templates aren't included. Service Management needs the Premium licence. | Fast | Last 12 months |

### Management

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Approvals backlog** | Open approval entries waiting right now: bottlenecks by approver, pending amounts by document type, overdue requests and days waiting. Empty when approval workflows aren't active. | Fast | None |
| **CEO dashboard** | Five pages: an overview with KPI tiles (including live inventory value), sales, profit and loss against the G/L budget, cash and working capital, and the order backlog. | Fast | Fiscal year to date |
| **Multi-company group overview** | Sales, gross margin, income statement by account category, cash, receivables and payables side by side across all companies you choose at run time. | Fast | Fiscal year to date |

### System

| Template | What it shows | Mark | Default period |
| --- | --- | --- | --- |
| **Master data hygiene** | One fast multi-output script scanning items, customers and vendors for common setup gaps and anomalies (missing categories, zero unit cost, negative stock, missing posting or VAT groups, missing payment terms or email, and blocked records with stock or balance), with direct drilldowns to each card. | Fast | None |
| **System health** | The job queue entries and their state, the job runs of the last 30 days with their errors and durations, and the changes of the last 30 days by table and user. The changes page is empty while the Change Log is off. | Reads entries | None |

## How to read each workspace

Every template includes a **How to read** panel that explains its figures, for example what counts as overdue or how a percentage is calculated on the totals.

## Open a template's workspace from a record

Many templates open directly from a card or list, already filtered to that record — covering every standard context table: for example **Sales analysis**, **Customer credit & exposure**, **Customer retention** and **Reminders** from a customer, **Purchase analysis** and **Rising and falling vendors** from a vendor, **Item sales & margin**, **Inventory aging**, **Supply and demand** and **Production output and scrap** from an item, **Actual vs budget**, **G/L by period**, **G/L by dimension** and **G/L activity detail** from a G/L account, **Cash position** and **Cash flow forecast** from a bank account, **Projects** and **Project usage and invoicing by type** from a project, **Resource utilization & profitability** from a resource, **Sales by salesperson** and **Sales pipeline** from a salesperson, **Inventory by location** and **Stock by lot and serial number** from a location, **Fixed assets** from a fixed asset, and **Service orders** and **Service contracts and items** from a customer. See [Open a workspace from a card or list](workspace-open-in-context.md).

## Adapt a template

A workspace created from a template can be customized freely: you can change its name, views, layout, settings, and translations while keeping it on the **Free** plan. Changing a template's data sources (such as editing a query, a script, or adding/removing a dataset) turns it into a custom workspace, which needs the **Pro** plan in online production environments. In the Studio, **Restore the template** reverts the data sources back to the shipped template at any time. Changes don't affect the template itself, and you can create a fresh copy whenever you like.

## Related information

- [Create a workspace in the Workspace Studio](workspace-studio.md)
- [ALive Workspaces overview](workspaces-overview.md)
- [Schedule a workspace to run in the background](workspace-schedule.md)
- [The Sheet view](workspace-sheet-view.md)
