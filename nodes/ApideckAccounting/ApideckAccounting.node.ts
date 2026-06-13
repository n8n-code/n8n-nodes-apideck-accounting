import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { billsDescription } from './resources/bills';
import { companyInfoDescription } from './resources/company-info';
import { creditNotesDescription } from './resources/credit-notes';
import { customersDescription } from './resources/customers';
import { invoicesDescription } from './resources/invoices';
import { invoiceItemsDescription } from './resources/invoice-items';
import { ledgerAccountsDescription } from './resources/ledger-accounts';
import { paymentsDescription } from './resources/payments';
import { suppliersDescription } from './resources/suppliers';
import { taxRatesDescription } from './resources/tax-rates';
import { balanceSheetDescription } from './resources/balance-sheet';
import { profitAndLossDescription } from './resources/profit-and-loss';
import { journalEntriesDescription } from './resources/journal-entries';

export class ApideckAccounting implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apideck Accounting',
                name: 'N8nDevApideckAccounting',
                icon: { light: 'file:./apideck-accounting.png', dark: 'file:./apideck-accounting.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Welcome to the Accounting API.',
                defaults: { name: 'Apideck Accounting' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApideckAccountingApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Bills",
					"value": "Bills",
					"description": ""
				},
				{
					"name": "Company Info",
					"value": "Company Info",
					"description": ""
				},
				{
					"name": "Credit Notes",
					"value": "Credit Notes",
					"description": ""
				},
				{
					"name": "Customers",
					"value": "Customers",
					"description": ""
				},
				{
					"name": "Invoices",
					"value": "Invoices",
					"description": ""
				},
				{
					"name": "Invoice Items",
					"value": "Invoice Items",
					"description": "Invoice items are stored from invoice lines to be used later on when creating new invoices."
				},
				{
					"name": "Ledger Accounts",
					"value": "Ledger Accounts",
					"description": ""
				},
				{
					"name": "Payments",
					"value": "Payments",
					"description": ""
				},
				{
					"name": "Suppliers",
					"value": "Suppliers",
					"description": ""
				},
				{
					"name": "Tax Rates",
					"value": "Tax Rates",
					"description": ""
				},
				{
					"name": "Balance Sheet",
					"value": "Balance Sheet",
					"description": ""
				},
				{
					"name": "Profit And Loss",
					"value": "Profit And Loss",
					"description": ""
				},
				{
					"name": "Journal Entries",
					"value": "Journal Entries",
					"description": ""
				}
			],
			"default": ""
		},
		...billsDescription,
		...companyInfoDescription,
		...creditNotesDescription,
		...customersDescription,
		...invoicesDescription,
		...invoiceItemsDescription,
		...ledgerAccountsDescription,
		...paymentsDescription,
		...suppliersDescription,
		...taxRatesDescription,
		...balanceSheetDescription,
		...profitAndLossDescription,
		...journalEntriesDescription
                ],
        };
}
