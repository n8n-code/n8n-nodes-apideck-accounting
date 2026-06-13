import type { INodeProperties } from 'n8n-workflow';

export const invoiceItemsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					]
				}
			},
			"options": [
				{
					"name": "Invoice Items All",
					"value": "Invoice Items All",
					"action": "List Invoice Items",
					"description": "List Invoice Items",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounting/invoice-items"
						}
					}
				},
				{
					"name": "Invoice Items Add",
					"value": "Invoice Items Add",
					"action": "Create Invoice Item",
					"description": "Create Invoice Item",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/accounting/invoice-items"
						}
					}
				},
				{
					"name": "Invoice Items Delete",
					"value": "Invoice Items Delete",
					"action": "Delete Invoice Item",
					"description": "Delete Invoice Item",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/accounting/invoice-items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Invoice Items One",
					"value": "Invoice Items One",
					"action": "Get Invoice Item",
					"description": "Get Invoice Item",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounting/invoice-items/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Invoice Items Update",
					"value": "Invoice Items Update",
					"action": "Update Invoice Item",
					"description": "Update Invoice Item",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/accounting/invoice-items/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /accounting/invoice-items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "Raw",
			"name": "raw",
			"description": "Include raw response. Mostly used for debugging purposes",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "raw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Consumer ID",
			"name": "x-apideck-consumer-id",
			"required": true,
			"description": "ID of the consumer which you want to get or push data from",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-consumer-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "X Apideck App ID",
			"name": "x-apideck-app-id",
			"required": true,
			"description": "The ID of your Unify application",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-app-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Service ID",
			"name": "x-apideck-service-id",
			"description": "Provide the service id you want to call (e.g., pipedrive). Only needed when a consumer has activated multiple integrations for a Unified API.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-service-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "Cursor",
			"name": "cursor",
			"description": "Cursor to start from. You can find cursors for next/previous pages in the meta.cursors property of the response.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "cursor",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return. Minimum 1, Maximum 200, Default 20",
			"default": 20,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"description": "Apply filters",
			"default": "{\n  \"name\": \"Widgets Large\"\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "Pass Through",
			"name": "pass_through",
			"description": "Optional unmapped key/values that will be passed through to downstream as query parameters",
			"default": "{}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "pass_through",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "The 'fields' parameter allows API users to specify the fields they want to include in the API response. If this parameter is not present, the API will return all available fields. If this parameter is present, only the fields specified in the comma-separated string will be included in the response. Nested properties can also be requested by using a dot notation. <br /><br />Example: `fields=name,email,addresses.city`<br /><br />In the example above, the response will only include the fields \"name\", \"email\" and \"addresses.city\". If any other fields are available, they will be excluded.",
			"default": "id,updated_at",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "API Key API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items All"
					]
				}
			}
		},
		{
			"displayName": "POST /accounting/invoice-items",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Raw",
			"name": "raw",
			"description": "Include raw response. Mostly used for debugging purposes",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "raw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Consumer ID",
			"name": "x-apideck-consumer-id",
			"required": true,
			"description": "ID of the consumer which you want to get or push data from",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-consumer-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "X Apideck App ID",
			"name": "x-apideck-app-id",
			"required": true,
			"description": "The ID of your Unify application",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-app-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Service ID",
			"name": "x-apideck-service-id",
			"description": "Provide the service id you want to call (e.g., pipedrive). Only needed when a consumer has activated multiple integrations for a Unified API.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-service-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "active",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Asset Account",
			"name": "asset_account",
			"type": "json",
			"default": "{\n  \"code\": \"453\",\n  \"id\": \"123456\",\n  \"name\": \"Bank account\",\n  \"nominal_code\": \"N091\"\n}",
			"routing": {
				"send": {
					"property": "asset_account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"type": "string",
			"default": "120-C",
			"description": "User defined item code",
			"routing": {
				"send": {
					"property": "code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "created_at",
			"type": "string",
			"default": "2020-09-30T07:43:32.000Z",
			"description": "The date and time when the object was created.",
			"routing": {
				"send": {
					"property": "created_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Created By",
			"name": "created_by",
			"type": "string",
			"default": "12345",
			"description": "The user who created the object.",
			"routing": {
				"send": {
					"property": "created_by",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.",
			"description": "A short description of the item",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Expense Account",
			"name": "expense_account",
			"type": "json",
			"default": "{\n  \"code\": \"453\",\n  \"id\": \"123456\",\n  \"name\": \"Bank account\",\n  \"nominal_code\": \"N091\"\n}",
			"routing": {
				"send": {
					"property": "expense_account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "123456",
			"description": "The ID of the item.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Income Account",
			"name": "income_account",
			"type": "json",
			"default": "{\n  \"code\": \"453\",\n  \"id\": \"123456\",\n  \"name\": \"Bank account\",\n  \"nominal_code\": \"N091\"\n}",
			"routing": {
				"send": {
					"property": "income_account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Inventory Date",
			"name": "inventory_date",
			"type": "string",
			"default": "2020-10-30",
			"description": "The date of opening balance if inventory item is tracked - YYYY-MM-DD.",
			"routing": {
				"send": {
					"property": "inventory_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Model Y",
			"description": "Item name",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Purchase Details",
			"name": "purchase_details",
			"type": "json",
			"default": "{\n  \"tax_inclusive\": true,\n  \"tax_rate\": {\n    \"code\": \"N-T\",\n    \"id\": \"123456\",\n    \"name\": \"GST on Purchases\",\n    \"rate\": 10\n  },\n  \"unit_of_measure\": \"pc.\",\n  \"unit_price\": 27500.5\n}",
			"routing": {
				"send": {
					"property": "purchase_details",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Purchased",
			"name": "purchased",
			"type": "boolean",
			"default": true,
			"description": "Item is available for purchase transactions",
			"routing": {
				"send": {
					"property": "purchased",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Quantity",
			"name": "quantity",
			"type": "number",
			"default": 1,
			"routing": {
				"send": {
					"property": "quantity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Row Version",
			"name": "row_version",
			"type": "string",
			"default": "1-12345",
			"description": "A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.",
			"routing": {
				"send": {
					"property": "row_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Sales Details",
			"name": "sales_details",
			"type": "json",
			"default": "{\n  \"tax_inclusive\": true,\n  \"tax_rate\": {\n    \"code\": \"N-T\",\n    \"id\": \"123456\",\n    \"name\": \"GST on Purchases\",\n    \"rate\": 10\n  },\n  \"unit_of_measure\": \"pc.\",\n  \"unit_price\": 27500.5\n}",
			"routing": {
				"send": {
					"property": "sales_details",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Sold",
			"name": "sold",
			"type": "boolean",
			"default": true,
			"description": "Item will be available on sales transactions",
			"routing": {
				"send": {
					"property": "sold",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Taxable",
			"name": "taxable",
			"type": "boolean",
			"default": true,
			"description": "If true, transactions for this item are taxable",
			"routing": {
				"send": {
					"property": "taxable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Tracked",
			"name": "tracked",
			"type": "boolean",
			"default": true,
			"description": "Item is inventoried",
			"routing": {
				"send": {
					"property": "tracked",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "inventory",
			"description": "Item type",
			"options": [
				{
					"name": "Inventory",
					"value": "inventory"
				},
				{
					"name": "Service",
					"value": "service"
				},
				{
					"name": "Other",
					"value": "other"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Unit Price",
			"name": "unit_price",
			"type": "number",
			"default": 27500.5,
			"routing": {
				"send": {
					"property": "unit_price",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updated_at",
			"type": "string",
			"default": "2020-09-30T07:43:32.000Z",
			"description": "The date and time when the object was last updated.",
			"routing": {
				"send": {
					"property": "updated_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "Updated By",
			"name": "updated_by",
			"type": "string",
			"default": "12345",
			"description": "The user who last updated the object.",
			"routing": {
				"send": {
					"property": "updated_by",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "API Key API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Add"
					]
				}
			}
		},
		{
			"displayName": "DELETE /accounting/invoice-items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Delete"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the record you are acting upon.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Delete"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Consumer ID",
			"name": "x-apideck-consumer-id",
			"required": true,
			"description": "ID of the consumer which you want to get or push data from",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-consumer-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Delete"
					]
				}
			}
		},
		{
			"displayName": "X Apideck App ID",
			"name": "x-apideck-app-id",
			"required": true,
			"description": "The ID of your Unify application",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-app-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Delete"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Service ID",
			"name": "x-apideck-service-id",
			"description": "Provide the service id you want to call (e.g., pipedrive). Only needed when a consumer has activated multiple integrations for a Unified API.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-service-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Delete"
					]
				}
			}
		},
		{
			"displayName": "Raw",
			"name": "raw",
			"description": "Include raw response. Mostly used for debugging purposes",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "raw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Delete"
					]
				}
			}
		},
		{
			"displayName": "API Key API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /accounting/invoice-items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the record you are acting upon.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Consumer ID",
			"name": "x-apideck-consumer-id",
			"required": true,
			"description": "ID of the consumer which you want to get or push data from",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-consumer-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "X Apideck App ID",
			"name": "x-apideck-app-id",
			"required": true,
			"description": "The ID of your Unify application",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-app-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Service ID",
			"name": "x-apideck-service-id",
			"description": "Provide the service id you want to call (e.g., pipedrive). Only needed when a consumer has activated multiple integrations for a Unified API.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-service-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "Raw",
			"name": "raw",
			"description": "Include raw response. Mostly used for debugging purposes",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "raw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "The 'fields' parameter allows API users to specify the fields they want to include in the API response. If this parameter is not present, the API will return all available fields. If this parameter is present, only the fields specified in the comma-separated string will be included in the response. Nested properties can also be requested by using a dot notation. <br /><br />Example: `fields=name,email,addresses.city`<br /><br />In the example above, the response will only include the fields \"name\", \"email\" and \"addresses.city\". If any other fields are available, they will be excluded.",
			"default": "id,updated_at",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "API Key API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items One"
					]
				}
			}
		},
		{
			"displayName": "PATCH /accounting/invoice-items/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the record you are acting upon.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Consumer ID",
			"name": "x-apideck-consumer-id",
			"required": true,
			"description": "ID of the consumer which you want to get or push data from",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-consumer-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "X Apideck App ID",
			"name": "x-apideck-app-id",
			"required": true,
			"description": "The ID of your Unify application",
			"default": "dSBdXd2H6Mqwfg0atXHXYcysLJE9qyn1VwBtXHX",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-app-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "X Apideck Service ID",
			"name": "x-apideck-service-id",
			"description": "Provide the service id you want to call (e.g., pipedrive). Only needed when a consumer has activated multiple integrations for a Unified API.",
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"x-apideck-service-id": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Raw",
			"name": "raw",
			"description": "Include raw response. Mostly used for debugging purposes",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "raw",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "active",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Asset Account",
			"name": "asset_account",
			"type": "json",
			"default": "{\n  \"code\": \"453\",\n  \"id\": \"123456\",\n  \"name\": \"Bank account\",\n  \"nominal_code\": \"N091\"\n}",
			"routing": {
				"send": {
					"property": "asset_account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"type": "string",
			"default": "120-C",
			"description": "User defined item code",
			"routing": {
				"send": {
					"property": "code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "created_at",
			"type": "string",
			"default": "2020-09-30T07:43:32.000Z",
			"description": "The date and time when the object was created.",
			"routing": {
				"send": {
					"property": "created_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Created By",
			"name": "created_by",
			"type": "string",
			"default": "12345",
			"description": "The user who created the object.",
			"routing": {
				"send": {
					"property": "created_by",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.",
			"description": "A short description of the item",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Expense Account",
			"name": "expense_account",
			"type": "json",
			"default": "{\n  \"code\": \"453\",\n  \"id\": \"123456\",\n  \"name\": \"Bank account\",\n  \"nominal_code\": \"N091\"\n}",
			"routing": {
				"send": {
					"property": "expense_account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "123456",
			"description": "The ID of the item.",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Income Account",
			"name": "income_account",
			"type": "json",
			"default": "{\n  \"code\": \"453\",\n  \"id\": \"123456\",\n  \"name\": \"Bank account\",\n  \"nominal_code\": \"N091\"\n}",
			"routing": {
				"send": {
					"property": "income_account",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Inventory Date",
			"name": "inventory_date",
			"type": "string",
			"default": "2020-10-30",
			"description": "The date of opening balance if inventory item is tracked - YYYY-MM-DD.",
			"routing": {
				"send": {
					"property": "inventory_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Model Y",
			"description": "Item name",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Purchase Details",
			"name": "purchase_details",
			"type": "json",
			"default": "{\n  \"tax_inclusive\": true,\n  \"tax_rate\": {\n    \"code\": \"N-T\",\n    \"id\": \"123456\",\n    \"name\": \"GST on Purchases\",\n    \"rate\": 10\n  },\n  \"unit_of_measure\": \"pc.\",\n  \"unit_price\": 27500.5\n}",
			"routing": {
				"send": {
					"property": "purchase_details",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Purchased",
			"name": "purchased",
			"type": "boolean",
			"default": true,
			"description": "Item is available for purchase transactions",
			"routing": {
				"send": {
					"property": "purchased",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Quantity",
			"name": "quantity",
			"type": "number",
			"default": 1,
			"routing": {
				"send": {
					"property": "quantity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Row Version",
			"name": "row_version",
			"type": "string",
			"default": "1-12345",
			"description": "A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.",
			"routing": {
				"send": {
					"property": "row_version",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Sales Details",
			"name": "sales_details",
			"type": "json",
			"default": "{\n  \"tax_inclusive\": true,\n  \"tax_rate\": {\n    \"code\": \"N-T\",\n    \"id\": \"123456\",\n    \"name\": \"GST on Purchases\",\n    \"rate\": 10\n  },\n  \"unit_of_measure\": \"pc.\",\n  \"unit_price\": 27500.5\n}",
			"routing": {
				"send": {
					"property": "sales_details",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Sold",
			"name": "sold",
			"type": "boolean",
			"default": true,
			"description": "Item will be available on sales transactions",
			"routing": {
				"send": {
					"property": "sold",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Taxable",
			"name": "taxable",
			"type": "boolean",
			"default": true,
			"description": "If true, transactions for this item are taxable",
			"routing": {
				"send": {
					"property": "taxable",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Tracked",
			"name": "tracked",
			"type": "boolean",
			"default": true,
			"description": "Item is inventoried",
			"routing": {
				"send": {
					"property": "tracked",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "inventory",
			"description": "Item type",
			"options": [
				{
					"name": "Inventory",
					"value": "inventory"
				},
				{
					"name": "Service",
					"value": "service"
				},
				{
					"name": "Other",
					"value": "other"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Unit Price",
			"name": "unit_price",
			"type": "number",
			"default": 27500.5,
			"routing": {
				"send": {
					"property": "unit_price",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Updated At",
			"name": "updated_at",
			"type": "string",
			"default": "2020-09-30T07:43:32.000Z",
			"description": "The date and time when the object was last updated.",
			"routing": {
				"send": {
					"property": "updated_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "Updated By",
			"name": "updated_by",
			"type": "string",
			"default": "12345",
			"description": "The user who last updated the object.",
			"routing": {
				"send": {
					"property": "updated_by",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
		{
			"displayName": "API Key API Key",
			"name": "security_apikey",
			"type": "string",
			"default": "",
			"description": "To use API you have to sign up and get your own API key. Unify API accounts have sandbox mode and live mode API keys. \nTo change modes just use the appropriate key to get a live or test object. You can find your API keys on the unify settings of your Apideck app.\nYour Apideck application_id can also be found on the same page.\n\nAuthenticate your API requests by including your test or live secret API key in the request header. \n\n- Bearer authorization header: `Authorization: Bearer <your-apideck-api-key>`\n- Application id header: `x-apideck-app-id: <your-apideck-app-id>`\n\nYou should use the public keys on the SDKs and the secret keys to authenticate API requests.\n\n**Do not share or include your secret API keys on client side code.** Your API keys carry significant privileges. Please ensure to keep them 100% secure and be sure to not share your secret API keys in areas that are publicly accessible like GitHub.\n\nLearn how to set the Authorization header inside Postman https://learning.postman.com/docs/postman/sending-api-requests/authorization/#api-key\n\nGo to Unify to grab your API KEY https://app.apideck.com/unify/api-keys\n",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoice Items"
					],
					"operation": [
						"Invoice Items Update"
					]
				}
			}
		},
];
