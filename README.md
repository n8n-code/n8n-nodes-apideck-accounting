# @n8n-dev/n8n-nodes-apideck-accounting

![apideck-accounting Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-apideck-accounting.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-apideck-accounting)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing apideck-accounting API integrations by hand.**

Every time you connect n8n to apideck-accounting, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to apideck-accounting took 5 minutes, not half a day?**

This node gives you **13+ resources** out of the box: **Bills**, **Company Info**, **Credit Notes**, **Customers**, **Invoices**, and 8 more: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-apideck-accounting
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-apideck-accounting`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **apideck-accounting API** → paste your API key
3. Drag the **apideck-accounting** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Bills</b> (5 operations)</summary>

- Get List Bills
- Post Create Bill
- Delete Bill
- Get Bill
- Patch Update Bill

</details>

<details>
<summary><b>Company Info</b> (1 operations)</summary>

- Get company info

</details>

<details>
<summary><b>Credit Notes</b> (5 operations)</summary>

- Get List Credit Notes
- Post Create Credit Note
- Delete Credit Note
- Get Credit Note
- Patch Update Credit Note

</details>

<details>
<summary><b>Customers</b> (5 operations)</summary>

- Get List Customers
- Post Create Customer
- Delete Customer
- Get Customer
- Patch Update Customer

</details>

<details>
<summary><b>Invoices</b> (5 operations)</summary>

- Get List Invoices
- Post Create Invoice
- Delete Invoice
- Get Invoice
- Patch Update Invoice

</details>

<details>
<summary><b>Invoice Items</b> (5 operations)</summary>

- Get List Invoice Items
- Post Create Invoice Item
- Delete Invoice Item
- Get Invoice Item
- Patch Update Invoice Item

</details>

<details>
<summary><b>Ledger Accounts</b> (5 operations)</summary>

- Get List Ledger Accounts
- Post Create Ledger Account
- Delete Ledger Account
- Get Ledger Account
- Patch Update Ledger Account

</details>

<details>
<summary><b>Payments</b> (5 operations)</summary>

- Get List Payments
- Post Create Payment
- Delete Payment
- Get Payment
- Patch Update Payment

</details>

<details>
<summary><b>Suppliers</b> (5 operations)</summary>

- Get List Suppliers
- Post Create Supplier
- Delete Supplier
- Get Supplier
- Patch Update Supplier

</details>

<details>
<summary><b>Tax Rates</b> (5 operations)</summary>

- Get List Tax Rates
- Post Create Tax Rate
- Delete Tax Rate
- Get Tax Rate
- Patch Update Tax Rate

</details>

<details>
<summary><b>Balance Sheet</b> (1 operations)</summary>

- Get BalanceSheet

</details>

<details>
<summary><b>Profit And Loss</b> (1 operations)</summary>

- Get Profit and Loss

</details>

<details>
<summary><b>Journal Entries</b> (5 operations)</summary>

- Get List Journal Entries
- Post Create Journal Entry
- Delete Journal Entry
- Get Journal Entry
- Patch Update Journal Entry

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from apideck-accounting docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official apideck-accounting OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **apideck-accounting** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the apideck-accounting API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
