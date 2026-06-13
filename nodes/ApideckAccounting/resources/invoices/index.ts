import type { INodeProperties } from 'n8n-workflow';

export const invoicesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					]
				}
			},
			"options": [
				{
					"name": "Invoices All",
					"value": "Invoices All",
					"action": "List Invoices",
					"description": "List Invoices",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounting/invoices"
						}
					}
				},
				{
					"name": "Invoices Add",
					"value": "Invoices Add",
					"action": "Create Invoice",
					"description": "Create Invoice",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/accounting/invoices"
						}
					}
				},
				{
					"name": "Invoices Delete",
					"value": "Invoices Delete",
					"action": "Delete Invoice",
					"description": "Delete Invoice",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/accounting/invoices/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Invoices One",
					"value": "Invoices One",
					"action": "Get Invoice",
					"description": "Get Invoice",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/accounting/invoices/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Invoices Update",
					"value": "Invoices Update",
					"action": "Update Invoice",
					"description": "Update Invoice",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/accounting/invoices/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /accounting/invoices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
					]
				}
			}
		},
		{
			"displayName": "Sort",
			"name": "sort",
			"description": "Apply sorting",
			"default": "{\n  \"by\": \"updated_at\",\n  \"direction\": \"desc\"\n}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "sort",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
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
						"Invoices"
					],
					"operation": [
						"Invoices All"
					]
				}
			}
		},
		{
			"displayName": "POST /accounting/invoices",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Balance",
			"name": "balance",
			"type": "number",
			"default": 27500,
			"description": "Balance of invoice due.",
			"routing": {
				"send": {
					"property": "balance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Billing Address",
			"name": "billing_address",
			"type": "json",
			"default": "{\n  \"city\": \"San Francisco\",\n  \"contact_name\": \"Elon Musk\",\n  \"country\": \"US\",\n  \"county\": \"Santa Clara\",\n  \"email\": \"elon@musk.com\",\n  \"fax\": \"122-111-1111\",\n  \"id\": \"123\",\n  \"latitude\": \"40.759211\",\n  \"line1\": \"Main street\",\n  \"line2\": \"apt #\",\n  \"line3\": \"Suite #\",\n  \"line4\": \"delivery instructions\",\n  \"longitude\": \"-73.984638\",\n  \"name\": \"HQ US\",\n  \"phone_number\": \"111-111-1111\",\n  \"postal_code\": \"94104\",\n  \"row_version\": \"1-12345\",\n  \"salutation\": \"Mr\",\n  \"state\": \"CA\",\n  \"street_number\": \"25\",\n  \"string\": \"25 Spring Street, Blackburn, VIC 3130\",\n  \"type\": \"primary\",\n  \"website\": \"https://elonmusk.com\"\n}",
			"routing": {
				"send": {
					"property": "billing_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"type": "options",
			"default": "USD",
			"description": "Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).",
			"options": [
				{
					"name": "UNKNOWN CURRENCY",
					"value": "UNKNOWN_CURRENCY"
				},
				{
					"name": "AED",
					"value": "AED"
				},
				{
					"name": "AFN",
					"value": "AFN"
				},
				{
					"name": "ALL",
					"value": "ALL"
				},
				{
					"name": "AMD",
					"value": "AMD"
				},
				{
					"name": "ANG",
					"value": "ANG"
				},
				{
					"name": "AOA",
					"value": "AOA"
				},
				{
					"name": "ARS",
					"value": "ARS"
				},
				{
					"name": "AUD",
					"value": "AUD"
				},
				{
					"name": "AWG",
					"value": "AWG"
				},
				{
					"name": "AZN",
					"value": "AZN"
				},
				{
					"name": "BAM",
					"value": "BAM"
				},
				{
					"name": "BBD",
					"value": "BBD"
				},
				{
					"name": "BDT",
					"value": "BDT"
				},
				{
					"name": "BGN",
					"value": "BGN"
				},
				{
					"name": "BHD",
					"value": "BHD"
				},
				{
					"name": "BIF",
					"value": "BIF"
				},
				{
					"name": "BMD",
					"value": "BMD"
				},
				{
					"name": "BND",
					"value": "BND"
				},
				{
					"name": "BOB",
					"value": "BOB"
				},
				{
					"name": "BOV",
					"value": "BOV"
				},
				{
					"name": "BRL",
					"value": "BRL"
				},
				{
					"name": "BSD",
					"value": "BSD"
				},
				{
					"name": "BTN",
					"value": "BTN"
				},
				{
					"name": "BWP",
					"value": "BWP"
				},
				{
					"name": "BYR",
					"value": "BYR"
				},
				{
					"name": "BZD",
					"value": "BZD"
				},
				{
					"name": "CAD",
					"value": "CAD"
				},
				{
					"name": "CDF",
					"value": "CDF"
				},
				{
					"name": "CHE",
					"value": "CHE"
				},
				{
					"name": "CHF",
					"value": "CHF"
				},
				{
					"name": "CHW",
					"value": "CHW"
				},
				{
					"name": "CLF",
					"value": "CLF"
				},
				{
					"name": "CLP",
					"value": "CLP"
				},
				{
					"name": "CNY",
					"value": "CNY"
				},
				{
					"name": "COP",
					"value": "COP"
				},
				{
					"name": "COU",
					"value": "COU"
				},
				{
					"name": "CRC",
					"value": "CRC"
				},
				{
					"name": "CUC",
					"value": "CUC"
				},
				{
					"name": "CUP",
					"value": "CUP"
				},
				{
					"name": "CVE",
					"value": "CVE"
				},
				{
					"name": "CZK",
					"value": "CZK"
				},
				{
					"name": "DJF",
					"value": "DJF"
				},
				{
					"name": "DKK",
					"value": "DKK"
				},
				{
					"name": "DOP",
					"value": "DOP"
				},
				{
					"name": "DZD",
					"value": "DZD"
				},
				{
					"name": "EGP",
					"value": "EGP"
				},
				{
					"name": "ERN",
					"value": "ERN"
				},
				{
					"name": "ETB",
					"value": "ETB"
				},
				{
					"name": "EUR",
					"value": "EUR"
				},
				{
					"name": "FJD",
					"value": "FJD"
				},
				{
					"name": "FKP",
					"value": "FKP"
				},
				{
					"name": "GBP",
					"value": "GBP"
				},
				{
					"name": "GEL",
					"value": "GEL"
				},
				{
					"name": "GHS",
					"value": "GHS"
				},
				{
					"name": "GIP",
					"value": "GIP"
				},
				{
					"name": "GMD",
					"value": "GMD"
				},
				{
					"name": "GNF",
					"value": "GNF"
				},
				{
					"name": "GTQ",
					"value": "GTQ"
				},
				{
					"name": "GYD",
					"value": "GYD"
				},
				{
					"name": "HKD",
					"value": "HKD"
				},
				{
					"name": "HNL",
					"value": "HNL"
				},
				{
					"name": "HRK",
					"value": "HRK"
				},
				{
					"name": "HTG",
					"value": "HTG"
				},
				{
					"name": "HUF",
					"value": "HUF"
				},
				{
					"name": "IDR",
					"value": "IDR"
				},
				{
					"name": "ILS",
					"value": "ILS"
				},
				{
					"name": "INR",
					"value": "INR"
				},
				{
					"name": "IQD",
					"value": "IQD"
				},
				{
					"name": "IRR",
					"value": "IRR"
				},
				{
					"name": "ISK",
					"value": "ISK"
				},
				{
					"name": "JMD",
					"value": "JMD"
				},
				{
					"name": "JOD",
					"value": "JOD"
				},
				{
					"name": "JPY",
					"value": "JPY"
				},
				{
					"name": "KES",
					"value": "KES"
				},
				{
					"name": "KGS",
					"value": "KGS"
				},
				{
					"name": "KHR",
					"value": "KHR"
				},
				{
					"name": "KMF",
					"value": "KMF"
				},
				{
					"name": "KPW",
					"value": "KPW"
				},
				{
					"name": "KRW",
					"value": "KRW"
				},
				{
					"name": "KWD",
					"value": "KWD"
				},
				{
					"name": "KYD",
					"value": "KYD"
				},
				{
					"name": "KZT",
					"value": "KZT"
				},
				{
					"name": "LAK",
					"value": "LAK"
				},
				{
					"name": "LBP",
					"value": "LBP"
				},
				{
					"name": "LKR",
					"value": "LKR"
				},
				{
					"name": "LRD",
					"value": "LRD"
				},
				{
					"name": "LSL",
					"value": "LSL"
				},
				{
					"name": "LTL",
					"value": "LTL"
				},
				{
					"name": "LVL",
					"value": "LVL"
				},
				{
					"name": "LYD",
					"value": "LYD"
				},
				{
					"name": "MAD",
					"value": "MAD"
				},
				{
					"name": "MDL",
					"value": "MDL"
				},
				{
					"name": "MGA",
					"value": "MGA"
				},
				{
					"name": "MKD",
					"value": "MKD"
				},
				{
					"name": "MMK",
					"value": "MMK"
				},
				{
					"name": "MNT",
					"value": "MNT"
				},
				{
					"name": "MOP",
					"value": "MOP"
				},
				{
					"name": "MRO",
					"value": "MRO"
				},
				{
					"name": "MUR",
					"value": "MUR"
				},
				{
					"name": "MVR",
					"value": "MVR"
				},
				{
					"name": "MWK",
					"value": "MWK"
				},
				{
					"name": "MXN",
					"value": "MXN"
				},
				{
					"name": "MXV",
					"value": "MXV"
				},
				{
					"name": "MYR",
					"value": "MYR"
				},
				{
					"name": "MZN",
					"value": "MZN"
				},
				{
					"name": "NAD",
					"value": "NAD"
				},
				{
					"name": "NGN",
					"value": "NGN"
				},
				{
					"name": "NIO",
					"value": "NIO"
				},
				{
					"name": "NOK",
					"value": "NOK"
				},
				{
					"name": "NPR",
					"value": "NPR"
				},
				{
					"name": "NZD",
					"value": "NZD"
				},
				{
					"name": "OMR",
					"value": "OMR"
				},
				{
					"name": "PAB",
					"value": "PAB"
				},
				{
					"name": "PEN",
					"value": "PEN"
				},
				{
					"name": "PGK",
					"value": "PGK"
				},
				{
					"name": "PHP",
					"value": "PHP"
				},
				{
					"name": "PKR",
					"value": "PKR"
				},
				{
					"name": "PLN",
					"value": "PLN"
				},
				{
					"name": "PYG",
					"value": "PYG"
				},
				{
					"name": "QAR",
					"value": "QAR"
				},
				{
					"name": "RON",
					"value": "RON"
				},
				{
					"name": "RSD",
					"value": "RSD"
				},
				{
					"name": "RUB",
					"value": "RUB"
				},
				{
					"name": "RWF",
					"value": "RWF"
				},
				{
					"name": "SAR",
					"value": "SAR"
				},
				{
					"name": "SBD",
					"value": "SBD"
				},
				{
					"name": "SCR",
					"value": "SCR"
				},
				{
					"name": "SDG",
					"value": "SDG"
				},
				{
					"name": "SEK",
					"value": "SEK"
				},
				{
					"name": "SGD",
					"value": "SGD"
				},
				{
					"name": "SHP",
					"value": "SHP"
				},
				{
					"name": "SLL",
					"value": "SLL"
				},
				{
					"name": "SOS",
					"value": "SOS"
				},
				{
					"name": "SRD",
					"value": "SRD"
				},
				{
					"name": "SSP",
					"value": "SSP"
				},
				{
					"name": "STD",
					"value": "STD"
				},
				{
					"name": "SVC",
					"value": "SVC"
				},
				{
					"name": "SYP",
					"value": "SYP"
				},
				{
					"name": "SZL",
					"value": "SZL"
				},
				{
					"name": "THB",
					"value": "THB"
				},
				{
					"name": "TJS",
					"value": "TJS"
				},
				{
					"name": "TMT",
					"value": "TMT"
				},
				{
					"name": "TND",
					"value": "TND"
				},
				{
					"name": "TOP",
					"value": "TOP"
				},
				{
					"name": "TRC",
					"value": "TRC"
				},
				{
					"name": "TRY",
					"value": "TRY"
				},
				{
					"name": "TTD",
					"value": "TTD"
				},
				{
					"name": "TWD",
					"value": "TWD"
				},
				{
					"name": "TZS",
					"value": "TZS"
				},
				{
					"name": "UAH",
					"value": "UAH"
				},
				{
					"name": "UGX",
					"value": "UGX"
				},
				{
					"name": "USD",
					"value": "USD"
				},
				{
					"name": "USN",
					"value": "USN"
				},
				{
					"name": "USS",
					"value": "USS"
				},
				{
					"name": "UYI",
					"value": "UYI"
				},
				{
					"name": "UYU",
					"value": "UYU"
				},
				{
					"name": "UZS",
					"value": "UZS"
				},
				{
					"name": "VEF",
					"value": "VEF"
				},
				{
					"name": "VND",
					"value": "VND"
				},
				{
					"name": "VUV",
					"value": "VUV"
				},
				{
					"name": "WST",
					"value": "WST"
				},
				{
					"name": "XAF",
					"value": "XAF"
				},
				{
					"name": "XAG",
					"value": "XAG"
				},
				{
					"name": "XAU",
					"value": "XAU"
				},
				{
					"name": "XBA",
					"value": "XBA"
				},
				{
					"name": "XBB",
					"value": "XBB"
				},
				{
					"name": "XBC",
					"value": "XBC"
				},
				{
					"name": "XBD",
					"value": "XBD"
				},
				{
					"name": "XCD",
					"value": "XCD"
				},
				{
					"name": "XDR",
					"value": "XDR"
				},
				{
					"name": "XOF",
					"value": "XOF"
				},
				{
					"name": "XPD",
					"value": "XPD"
				},
				{
					"name": "XPF",
					"value": "XPF"
				},
				{
					"name": "XPT",
					"value": "XPT"
				},
				{
					"name": "XTS",
					"value": "XTS"
				},
				{
					"name": "XXX",
					"value": "XXX"
				},
				{
					"name": "YER",
					"value": "YER"
				},
				{
					"name": "ZAR",
					"value": "ZAR"
				},
				{
					"name": "ZMK",
					"value": "ZMK"
				},
				{
					"name": "ZMW",
					"value": "ZMW"
				},
				{
					"name": "BTC",
					"value": "BTC"
				},
				{
					"name": "ETH",
					"value": "ETH"
				}
			],
			"routing": {
				"send": {
					"property": "currency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Currency Rate",
			"name": "currency_rate",
			"type": "number",
			"default": 0.69,
			"description": "Currency Exchange Rate at the time entity was recorded/generated.",
			"routing": {
				"send": {
					"property": "currency_rate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Customer",
			"name": "customer",
			"type": "json",
			"default": "{\n  \"company_name\": \"The boring company\",\n  \"display_id\": \"CUST00101\",\n  \"display_name\": \"Windsurf Shop\",\n  \"id\": \"12345\",\n  \"name\": \"Windsurf Shop\"\n}",
			"description": "The customer this entity is linked to.",
			"routing": {
				"send": {
					"property": "customer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Customer Memo",
			"name": "customer_memo",
			"type": "string",
			"default": "Thank you for your business and have a great day!",
			"description": "Customer memo",
			"routing": {
				"send": {
					"property": "customer_memo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Deposit",
			"name": "deposit",
			"type": "number",
			"default": 0,
			"description": "Amount of deposit made to this invoice.",
			"routing": {
				"send": {
					"property": "deposit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Discount Amount",
			"name": "discount_amount",
			"type": "number",
			"default": 25,
			"description": "Discount amount applied to this invoice.",
			"routing": {
				"send": {
					"property": "discount_amount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Discount Percentage",
			"name": "discount_percentage",
			"type": "number",
			"default": 5.5,
			"description": "Discount percentage applied to this invoice.",
			"routing": {
				"send": {
					"property": "discount_percentage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Downstream ID",
			"name": "downstream_id",
			"type": "string",
			"default": "12345",
			"description": "The third-party API ID of original entity",
			"routing": {
				"send": {
					"property": "downstream_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Due Date",
			"name": "due_date",
			"type": "string",
			"default": "2020-09-30",
			"description": "The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.",
			"routing": {
				"send": {
					"property": "due_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "12345",
			"description": "A unique identifier for an object.",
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Invoice Date",
			"name": "invoice_date",
			"type": "string",
			"default": "2020-09-30",
			"description": "Date invoice was issued - YYYY-MM-DD.",
			"routing": {
				"send": {
					"property": "invoice_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Invoice Sent",
			"name": "invoice_sent",
			"type": "boolean",
			"default": true,
			"description": "Invoice sent to contact/customer.",
			"routing": {
				"send": {
					"property": "invoice_sent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Line Items",
			"name": "line_items",
			"type": "json",
			"default": "[\n  {\n    \"code\": \"120-C\",\n    \"created_at\": \"2020-09-30T07:43:32.000Z\",\n    \"created_by\": \"12345\",\n    \"department_id\": \"1234\",\n    \"description\": \"Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.\",\n    \"discount_amount\": 19.99,\n    \"discount_percentage\": 0.01,\n    \"id\": \"12345\",\n    \"item\": {\n      \"code\": \"120-C\",\n      \"id\": \"12344\",\n      \"name\": \"Model Y\"\n    },\n    \"ledger_account\": {\n      \"code\": \"453\",\n      \"id\": \"123456\",\n      \"name\": \"Bank account\",\n      \"nominal_code\": \"N091\"\n    },\n    \"line_number\": 1,\n    \"location_id\": \"1234\",\n    \"quantity\": 1,\n    \"row_id\": \"12345\",\n    \"row_version\": \"1-12345\",\n    \"tax_amount\": 27500,\n    \"tax_rate\": {\n      \"code\": \"N-T\",\n      \"id\": \"123456\",\n      \"name\": \"GST on Purchases\",\n      \"rate\": 10\n    },\n    \"total_amount\": 27500,\n    \"type\": \"sales_item\",\n    \"unit_of_measure\": \"pc.\",\n    \"unit_price\": 27500.5,\n    \"updated_at\": \"2020-09-30T07:43:32.000Z\",\n    \"updated_by\": \"12345\"\n  }\n]",
			"routing": {
				"send": {
					"property": "line_items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"type": "string",
			"default": "OIT00546",
			"description": "Invoice number.",
			"routing": {
				"send": {
					"property": "number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Po Number",
			"name": "po_number",
			"type": "string",
			"default": "90000117",
			"description": "A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.",
			"routing": {
				"send": {
					"property": "po_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Reference",
			"name": "reference",
			"type": "string",
			"default": "123456",
			"description": "Optional invoice reference.",
			"routing": {
				"send": {
					"property": "reference",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Shipping Address",
			"name": "shipping_address",
			"type": "json",
			"default": "{\n  \"city\": \"San Francisco\",\n  \"contact_name\": \"Elon Musk\",\n  \"country\": \"US\",\n  \"county\": \"Santa Clara\",\n  \"email\": \"elon@musk.com\",\n  \"fax\": \"122-111-1111\",\n  \"id\": \"123\",\n  \"latitude\": \"40.759211\",\n  \"line1\": \"Main street\",\n  \"line2\": \"apt #\",\n  \"line3\": \"Suite #\",\n  \"line4\": \"delivery instructions\",\n  \"longitude\": \"-73.984638\",\n  \"name\": \"HQ US\",\n  \"phone_number\": \"111-111-1111\",\n  \"postal_code\": \"94104\",\n  \"row_version\": \"1-12345\",\n  \"salutation\": \"Mr\",\n  \"state\": \"CA\",\n  \"street_number\": \"25\",\n  \"string\": \"25 Spring Street, Blackburn, VIC 3130\",\n  \"type\": \"primary\",\n  \"website\": \"https://elonmusk.com\"\n}",
			"routing": {
				"send": {
					"property": "shipping_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Source Document URL",
			"name": "source_document_url",
			"type": "string",
			"default": "https://www.invoicesolution.com/invoice/123456",
			"description": "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
			"routing": {
				"send": {
					"property": "source_document_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "draft",
			"description": "Invoice status",
			"options": [
				{
					"name": "Draft",
					"value": "draft"
				},
				{
					"name": "Submitted",
					"value": "submitted"
				},
				{
					"name": "Authorised",
					"value": "authorised"
				},
				{
					"name": "Partially Paid",
					"value": "partially_paid"
				},
				{
					"name": "Paid",
					"value": "paid"
				},
				{
					"name": "Void",
					"value": "void"
				},
				{
					"name": "Credit",
					"value": "credit"
				},
				{
					"name": "Deleted",
					"value": "deleted"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Sub Total",
			"name": "sub_total",
			"type": "number",
			"default": 27500,
			"description": "Sub-total amount, normally before tax.",
			"routing": {
				"send": {
					"property": "sub_total",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Tax Code",
			"name": "tax_code",
			"type": "string",
			"default": "1234",
			"description": "Applicable tax id/code override if tax is not supplied on a line item basis.",
			"routing": {
				"send": {
					"property": "tax_code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Tax Inclusive",
			"name": "tax_inclusive",
			"type": "boolean",
			"default": true,
			"description": "Amounts are including tax",
			"routing": {
				"send": {
					"property": "tax_inclusive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "template_id",
			"type": "string",
			"default": "123456",
			"description": "Optional invoice template",
			"routing": {
				"send": {
					"property": "template_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Terms",
			"name": "terms",
			"type": "string",
			"default": "Net 30 days",
			"description": "Terms of payment.",
			"routing": {
				"send": {
					"property": "terms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Total",
			"name": "total",
			"type": "number",
			"default": 27500,
			"description": "Total amount of invoice, including tax.",
			"routing": {
				"send": {
					"property": "total",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Total Tax",
			"name": "total_tax",
			"type": "number",
			"default": 2500,
			"description": "Total tax amount applied to this invoice.",
			"routing": {
				"send": {
					"property": "total_tax",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "service",
			"description": "Invoice type",
			"options": [
				{
					"name": "Standard",
					"value": "standard"
				},
				{
					"name": "Credit",
					"value": "credit"
				},
				{
					"name": "Service",
					"value": "service"
				},
				{
					"name": "Product",
					"value": "product"
				},
				{
					"name": "Supplier",
					"value": "supplier"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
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
						"Invoices"
					],
					"operation": [
						"Invoices Add"
					]
				}
			}
		},
		{
			"displayName": "DELETE /accounting/invoices/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Delete"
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
						"Invoices"
					],
					"operation": [
						"Invoices Delete"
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
						"Invoices"
					],
					"operation": [
						"Invoices Delete"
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
						"Invoices"
					],
					"operation": [
						"Invoices Delete"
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
						"Invoices"
					],
					"operation": [
						"Invoices Delete"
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
						"Invoices"
					],
					"operation": [
						"Invoices Delete"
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
						"Invoices"
					],
					"operation": [
						"Invoices Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /accounting/invoices/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices One"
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
						"Invoices"
					],
					"operation": [
						"Invoices One"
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
						"Invoices"
					],
					"operation": [
						"Invoices One"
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
						"Invoices"
					],
					"operation": [
						"Invoices One"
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
						"Invoices"
					],
					"operation": [
						"Invoices One"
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
						"Invoices"
					],
					"operation": [
						"Invoices One"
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
						"Invoices"
					],
					"operation": [
						"Invoices One"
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
						"Invoices"
					],
					"operation": [
						"Invoices One"
					]
				}
			}
		},
		{
			"displayName": "PATCH /accounting/invoices/{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Balance",
			"name": "balance",
			"type": "number",
			"default": 27500,
			"description": "Balance of invoice due.",
			"routing": {
				"send": {
					"property": "balance",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Billing Address",
			"name": "billing_address",
			"type": "json",
			"default": "{\n  \"city\": \"San Francisco\",\n  \"contact_name\": \"Elon Musk\",\n  \"country\": \"US\",\n  \"county\": \"Santa Clara\",\n  \"email\": \"elon@musk.com\",\n  \"fax\": \"122-111-1111\",\n  \"id\": \"123\",\n  \"latitude\": \"40.759211\",\n  \"line1\": \"Main street\",\n  \"line2\": \"apt #\",\n  \"line3\": \"Suite #\",\n  \"line4\": \"delivery instructions\",\n  \"longitude\": \"-73.984638\",\n  \"name\": \"HQ US\",\n  \"phone_number\": \"111-111-1111\",\n  \"postal_code\": \"94104\",\n  \"row_version\": \"1-12345\",\n  \"salutation\": \"Mr\",\n  \"state\": \"CA\",\n  \"street_number\": \"25\",\n  \"string\": \"25 Spring Street, Blackburn, VIC 3130\",\n  \"type\": \"primary\",\n  \"website\": \"https://elonmusk.com\"\n}",
			"routing": {
				"send": {
					"property": "billing_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Currency",
			"name": "currency",
			"type": "options",
			"default": "USD",
			"description": "Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).",
			"options": [
				{
					"name": "UNKNOWN CURRENCY",
					"value": "UNKNOWN_CURRENCY"
				},
				{
					"name": "AED",
					"value": "AED"
				},
				{
					"name": "AFN",
					"value": "AFN"
				},
				{
					"name": "ALL",
					"value": "ALL"
				},
				{
					"name": "AMD",
					"value": "AMD"
				},
				{
					"name": "ANG",
					"value": "ANG"
				},
				{
					"name": "AOA",
					"value": "AOA"
				},
				{
					"name": "ARS",
					"value": "ARS"
				},
				{
					"name": "AUD",
					"value": "AUD"
				},
				{
					"name": "AWG",
					"value": "AWG"
				},
				{
					"name": "AZN",
					"value": "AZN"
				},
				{
					"name": "BAM",
					"value": "BAM"
				},
				{
					"name": "BBD",
					"value": "BBD"
				},
				{
					"name": "BDT",
					"value": "BDT"
				},
				{
					"name": "BGN",
					"value": "BGN"
				},
				{
					"name": "BHD",
					"value": "BHD"
				},
				{
					"name": "BIF",
					"value": "BIF"
				},
				{
					"name": "BMD",
					"value": "BMD"
				},
				{
					"name": "BND",
					"value": "BND"
				},
				{
					"name": "BOB",
					"value": "BOB"
				},
				{
					"name": "BOV",
					"value": "BOV"
				},
				{
					"name": "BRL",
					"value": "BRL"
				},
				{
					"name": "BSD",
					"value": "BSD"
				},
				{
					"name": "BTN",
					"value": "BTN"
				},
				{
					"name": "BWP",
					"value": "BWP"
				},
				{
					"name": "BYR",
					"value": "BYR"
				},
				{
					"name": "BZD",
					"value": "BZD"
				},
				{
					"name": "CAD",
					"value": "CAD"
				},
				{
					"name": "CDF",
					"value": "CDF"
				},
				{
					"name": "CHE",
					"value": "CHE"
				},
				{
					"name": "CHF",
					"value": "CHF"
				},
				{
					"name": "CHW",
					"value": "CHW"
				},
				{
					"name": "CLF",
					"value": "CLF"
				},
				{
					"name": "CLP",
					"value": "CLP"
				},
				{
					"name": "CNY",
					"value": "CNY"
				},
				{
					"name": "COP",
					"value": "COP"
				},
				{
					"name": "COU",
					"value": "COU"
				},
				{
					"name": "CRC",
					"value": "CRC"
				},
				{
					"name": "CUC",
					"value": "CUC"
				},
				{
					"name": "CUP",
					"value": "CUP"
				},
				{
					"name": "CVE",
					"value": "CVE"
				},
				{
					"name": "CZK",
					"value": "CZK"
				},
				{
					"name": "DJF",
					"value": "DJF"
				},
				{
					"name": "DKK",
					"value": "DKK"
				},
				{
					"name": "DOP",
					"value": "DOP"
				},
				{
					"name": "DZD",
					"value": "DZD"
				},
				{
					"name": "EGP",
					"value": "EGP"
				},
				{
					"name": "ERN",
					"value": "ERN"
				},
				{
					"name": "ETB",
					"value": "ETB"
				},
				{
					"name": "EUR",
					"value": "EUR"
				},
				{
					"name": "FJD",
					"value": "FJD"
				},
				{
					"name": "FKP",
					"value": "FKP"
				},
				{
					"name": "GBP",
					"value": "GBP"
				},
				{
					"name": "GEL",
					"value": "GEL"
				},
				{
					"name": "GHS",
					"value": "GHS"
				},
				{
					"name": "GIP",
					"value": "GIP"
				},
				{
					"name": "GMD",
					"value": "GMD"
				},
				{
					"name": "GNF",
					"value": "GNF"
				},
				{
					"name": "GTQ",
					"value": "GTQ"
				},
				{
					"name": "GYD",
					"value": "GYD"
				},
				{
					"name": "HKD",
					"value": "HKD"
				},
				{
					"name": "HNL",
					"value": "HNL"
				},
				{
					"name": "HRK",
					"value": "HRK"
				},
				{
					"name": "HTG",
					"value": "HTG"
				},
				{
					"name": "HUF",
					"value": "HUF"
				},
				{
					"name": "IDR",
					"value": "IDR"
				},
				{
					"name": "ILS",
					"value": "ILS"
				},
				{
					"name": "INR",
					"value": "INR"
				},
				{
					"name": "IQD",
					"value": "IQD"
				},
				{
					"name": "IRR",
					"value": "IRR"
				},
				{
					"name": "ISK",
					"value": "ISK"
				},
				{
					"name": "JMD",
					"value": "JMD"
				},
				{
					"name": "JOD",
					"value": "JOD"
				},
				{
					"name": "JPY",
					"value": "JPY"
				},
				{
					"name": "KES",
					"value": "KES"
				},
				{
					"name": "KGS",
					"value": "KGS"
				},
				{
					"name": "KHR",
					"value": "KHR"
				},
				{
					"name": "KMF",
					"value": "KMF"
				},
				{
					"name": "KPW",
					"value": "KPW"
				},
				{
					"name": "KRW",
					"value": "KRW"
				},
				{
					"name": "KWD",
					"value": "KWD"
				},
				{
					"name": "KYD",
					"value": "KYD"
				},
				{
					"name": "KZT",
					"value": "KZT"
				},
				{
					"name": "LAK",
					"value": "LAK"
				},
				{
					"name": "LBP",
					"value": "LBP"
				},
				{
					"name": "LKR",
					"value": "LKR"
				},
				{
					"name": "LRD",
					"value": "LRD"
				},
				{
					"name": "LSL",
					"value": "LSL"
				},
				{
					"name": "LTL",
					"value": "LTL"
				},
				{
					"name": "LVL",
					"value": "LVL"
				},
				{
					"name": "LYD",
					"value": "LYD"
				},
				{
					"name": "MAD",
					"value": "MAD"
				},
				{
					"name": "MDL",
					"value": "MDL"
				},
				{
					"name": "MGA",
					"value": "MGA"
				},
				{
					"name": "MKD",
					"value": "MKD"
				},
				{
					"name": "MMK",
					"value": "MMK"
				},
				{
					"name": "MNT",
					"value": "MNT"
				},
				{
					"name": "MOP",
					"value": "MOP"
				},
				{
					"name": "MRO",
					"value": "MRO"
				},
				{
					"name": "MUR",
					"value": "MUR"
				},
				{
					"name": "MVR",
					"value": "MVR"
				},
				{
					"name": "MWK",
					"value": "MWK"
				},
				{
					"name": "MXN",
					"value": "MXN"
				},
				{
					"name": "MXV",
					"value": "MXV"
				},
				{
					"name": "MYR",
					"value": "MYR"
				},
				{
					"name": "MZN",
					"value": "MZN"
				},
				{
					"name": "NAD",
					"value": "NAD"
				},
				{
					"name": "NGN",
					"value": "NGN"
				},
				{
					"name": "NIO",
					"value": "NIO"
				},
				{
					"name": "NOK",
					"value": "NOK"
				},
				{
					"name": "NPR",
					"value": "NPR"
				},
				{
					"name": "NZD",
					"value": "NZD"
				},
				{
					"name": "OMR",
					"value": "OMR"
				},
				{
					"name": "PAB",
					"value": "PAB"
				},
				{
					"name": "PEN",
					"value": "PEN"
				},
				{
					"name": "PGK",
					"value": "PGK"
				},
				{
					"name": "PHP",
					"value": "PHP"
				},
				{
					"name": "PKR",
					"value": "PKR"
				},
				{
					"name": "PLN",
					"value": "PLN"
				},
				{
					"name": "PYG",
					"value": "PYG"
				},
				{
					"name": "QAR",
					"value": "QAR"
				},
				{
					"name": "RON",
					"value": "RON"
				},
				{
					"name": "RSD",
					"value": "RSD"
				},
				{
					"name": "RUB",
					"value": "RUB"
				},
				{
					"name": "RWF",
					"value": "RWF"
				},
				{
					"name": "SAR",
					"value": "SAR"
				},
				{
					"name": "SBD",
					"value": "SBD"
				},
				{
					"name": "SCR",
					"value": "SCR"
				},
				{
					"name": "SDG",
					"value": "SDG"
				},
				{
					"name": "SEK",
					"value": "SEK"
				},
				{
					"name": "SGD",
					"value": "SGD"
				},
				{
					"name": "SHP",
					"value": "SHP"
				},
				{
					"name": "SLL",
					"value": "SLL"
				},
				{
					"name": "SOS",
					"value": "SOS"
				},
				{
					"name": "SRD",
					"value": "SRD"
				},
				{
					"name": "SSP",
					"value": "SSP"
				},
				{
					"name": "STD",
					"value": "STD"
				},
				{
					"name": "SVC",
					"value": "SVC"
				},
				{
					"name": "SYP",
					"value": "SYP"
				},
				{
					"name": "SZL",
					"value": "SZL"
				},
				{
					"name": "THB",
					"value": "THB"
				},
				{
					"name": "TJS",
					"value": "TJS"
				},
				{
					"name": "TMT",
					"value": "TMT"
				},
				{
					"name": "TND",
					"value": "TND"
				},
				{
					"name": "TOP",
					"value": "TOP"
				},
				{
					"name": "TRC",
					"value": "TRC"
				},
				{
					"name": "TRY",
					"value": "TRY"
				},
				{
					"name": "TTD",
					"value": "TTD"
				},
				{
					"name": "TWD",
					"value": "TWD"
				},
				{
					"name": "TZS",
					"value": "TZS"
				},
				{
					"name": "UAH",
					"value": "UAH"
				},
				{
					"name": "UGX",
					"value": "UGX"
				},
				{
					"name": "USD",
					"value": "USD"
				},
				{
					"name": "USN",
					"value": "USN"
				},
				{
					"name": "USS",
					"value": "USS"
				},
				{
					"name": "UYI",
					"value": "UYI"
				},
				{
					"name": "UYU",
					"value": "UYU"
				},
				{
					"name": "UZS",
					"value": "UZS"
				},
				{
					"name": "VEF",
					"value": "VEF"
				},
				{
					"name": "VND",
					"value": "VND"
				},
				{
					"name": "VUV",
					"value": "VUV"
				},
				{
					"name": "WST",
					"value": "WST"
				},
				{
					"name": "XAF",
					"value": "XAF"
				},
				{
					"name": "XAG",
					"value": "XAG"
				},
				{
					"name": "XAU",
					"value": "XAU"
				},
				{
					"name": "XBA",
					"value": "XBA"
				},
				{
					"name": "XBB",
					"value": "XBB"
				},
				{
					"name": "XBC",
					"value": "XBC"
				},
				{
					"name": "XBD",
					"value": "XBD"
				},
				{
					"name": "XCD",
					"value": "XCD"
				},
				{
					"name": "XDR",
					"value": "XDR"
				},
				{
					"name": "XOF",
					"value": "XOF"
				},
				{
					"name": "XPD",
					"value": "XPD"
				},
				{
					"name": "XPF",
					"value": "XPF"
				},
				{
					"name": "XPT",
					"value": "XPT"
				},
				{
					"name": "XTS",
					"value": "XTS"
				},
				{
					"name": "XXX",
					"value": "XXX"
				},
				{
					"name": "YER",
					"value": "YER"
				},
				{
					"name": "ZAR",
					"value": "ZAR"
				},
				{
					"name": "ZMK",
					"value": "ZMK"
				},
				{
					"name": "ZMW",
					"value": "ZMW"
				},
				{
					"name": "BTC",
					"value": "BTC"
				},
				{
					"name": "ETH",
					"value": "ETH"
				}
			],
			"routing": {
				"send": {
					"property": "currency",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Currency Rate",
			"name": "currency_rate",
			"type": "number",
			"default": 0.69,
			"description": "Currency Exchange Rate at the time entity was recorded/generated.",
			"routing": {
				"send": {
					"property": "currency_rate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Customer",
			"name": "customer",
			"type": "json",
			"default": "{\n  \"company_name\": \"The boring company\",\n  \"display_id\": \"CUST00101\",\n  \"display_name\": \"Windsurf Shop\",\n  \"id\": \"12345\",\n  \"name\": \"Windsurf Shop\"\n}",
			"description": "The customer this entity is linked to.",
			"routing": {
				"send": {
					"property": "customer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Customer Memo",
			"name": "customer_memo",
			"type": "string",
			"default": "Thank you for your business and have a great day!",
			"description": "Customer memo",
			"routing": {
				"send": {
					"property": "customer_memo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Deposit",
			"name": "deposit",
			"type": "number",
			"default": 0,
			"description": "Amount of deposit made to this invoice.",
			"routing": {
				"send": {
					"property": "deposit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Discount Amount",
			"name": "discount_amount",
			"type": "number",
			"default": 25,
			"description": "Discount amount applied to this invoice.",
			"routing": {
				"send": {
					"property": "discount_amount",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Discount Percentage",
			"name": "discount_percentage",
			"type": "number",
			"default": 5.5,
			"description": "Discount percentage applied to this invoice.",
			"routing": {
				"send": {
					"property": "discount_percentage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Downstream ID",
			"name": "downstream_id",
			"type": "string",
			"default": "12345",
			"description": "The third-party API ID of original entity",
			"routing": {
				"send": {
					"property": "downstream_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Due Date",
			"name": "due_date",
			"type": "string",
			"default": "2020-09-30",
			"description": "The invoice due date is the date on which a payment or invoice is scheduled to be received by the seller - YYYY-MM-DD.",
			"routing": {
				"send": {
					"property": "due_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "string",
			"default": "12345",
			"description": "A unique identifier for an object.",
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Invoice Date",
			"name": "invoice_date",
			"type": "string",
			"default": "2020-09-30",
			"description": "Date invoice was issued - YYYY-MM-DD.",
			"routing": {
				"send": {
					"property": "invoice_date",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Invoice Sent",
			"name": "invoice_sent",
			"type": "boolean",
			"default": true,
			"description": "Invoice sent to contact/customer.",
			"routing": {
				"send": {
					"property": "invoice_sent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Line Items",
			"name": "line_items",
			"type": "json",
			"default": "[\n  {\n    \"code\": \"120-C\",\n    \"created_at\": \"2020-09-30T07:43:32.000Z\",\n    \"created_by\": \"12345\",\n    \"department_id\": \"1234\",\n    \"description\": \"Model Y is a fully electric, mid-size SUV, with seating for up to seven, dual motor AWD and unparalleled protection.\",\n    \"discount_amount\": 19.99,\n    \"discount_percentage\": 0.01,\n    \"id\": \"12345\",\n    \"item\": {\n      \"code\": \"120-C\",\n      \"id\": \"12344\",\n      \"name\": \"Model Y\"\n    },\n    \"ledger_account\": {\n      \"code\": \"453\",\n      \"id\": \"123456\",\n      \"name\": \"Bank account\",\n      \"nominal_code\": \"N091\"\n    },\n    \"line_number\": 1,\n    \"location_id\": \"1234\",\n    \"quantity\": 1,\n    \"row_id\": \"12345\",\n    \"row_version\": \"1-12345\",\n    \"tax_amount\": 27500,\n    \"tax_rate\": {\n      \"code\": \"N-T\",\n      \"id\": \"123456\",\n      \"name\": \"GST on Purchases\",\n      \"rate\": 10\n    },\n    \"total_amount\": 27500,\n    \"type\": \"sales_item\",\n    \"unit_of_measure\": \"pc.\",\n    \"unit_price\": 27500.5,\n    \"updated_at\": \"2020-09-30T07:43:32.000Z\",\n    \"updated_by\": \"12345\"\n  }\n]",
			"routing": {
				"send": {
					"property": "line_items",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Number",
			"name": "number",
			"type": "string",
			"default": "OIT00546",
			"description": "Invoice number.",
			"routing": {
				"send": {
					"property": "number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Po Number",
			"name": "po_number",
			"type": "string",
			"default": "90000117",
			"description": "A PO Number uniquely identifies a purchase order and is generally defined by the buyer. The buyer will match the PO number in the invoice to the Purchase Order.",
			"routing": {
				"send": {
					"property": "po_number",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Reference",
			"name": "reference",
			"type": "string",
			"default": "123456",
			"description": "Optional invoice reference.",
			"routing": {
				"send": {
					"property": "reference",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Shipping Address",
			"name": "shipping_address",
			"type": "json",
			"default": "{\n  \"city\": \"San Francisco\",\n  \"contact_name\": \"Elon Musk\",\n  \"country\": \"US\",\n  \"county\": \"Santa Clara\",\n  \"email\": \"elon@musk.com\",\n  \"fax\": \"122-111-1111\",\n  \"id\": \"123\",\n  \"latitude\": \"40.759211\",\n  \"line1\": \"Main street\",\n  \"line2\": \"apt #\",\n  \"line3\": \"Suite #\",\n  \"line4\": \"delivery instructions\",\n  \"longitude\": \"-73.984638\",\n  \"name\": \"HQ US\",\n  \"phone_number\": \"111-111-1111\",\n  \"postal_code\": \"94104\",\n  \"row_version\": \"1-12345\",\n  \"salutation\": \"Mr\",\n  \"state\": \"CA\",\n  \"street_number\": \"25\",\n  \"string\": \"25 Spring Street, Blackburn, VIC 3130\",\n  \"type\": \"primary\",\n  \"website\": \"https://elonmusk.com\"\n}",
			"routing": {
				"send": {
					"property": "shipping_address",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Source Document URL",
			"name": "source_document_url",
			"type": "string",
			"default": "https://www.invoicesolution.com/invoice/123456",
			"description": "URL link to a source document - shown as 'Go to [appName]' in the downstream app. Currently only supported for Xero.",
			"routing": {
				"send": {
					"property": "source_document_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "draft",
			"description": "Invoice status",
			"options": [
				{
					"name": "Draft",
					"value": "draft"
				},
				{
					"name": "Submitted",
					"value": "submitted"
				},
				{
					"name": "Authorised",
					"value": "authorised"
				},
				{
					"name": "Partially Paid",
					"value": "partially_paid"
				},
				{
					"name": "Paid",
					"value": "paid"
				},
				{
					"name": "Void",
					"value": "void"
				},
				{
					"name": "Credit",
					"value": "credit"
				},
				{
					"name": "Deleted",
					"value": "deleted"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Sub Total",
			"name": "sub_total",
			"type": "number",
			"default": 27500,
			"description": "Sub-total amount, normally before tax.",
			"routing": {
				"send": {
					"property": "sub_total",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Tax Code",
			"name": "tax_code",
			"type": "string",
			"default": "1234",
			"description": "Applicable tax id/code override if tax is not supplied on a line item basis.",
			"routing": {
				"send": {
					"property": "tax_code",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Tax Inclusive",
			"name": "tax_inclusive",
			"type": "boolean",
			"default": true,
			"description": "Amounts are including tax",
			"routing": {
				"send": {
					"property": "tax_inclusive",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Template ID",
			"name": "template_id",
			"type": "string",
			"default": "123456",
			"description": "Optional invoice template",
			"routing": {
				"send": {
					"property": "template_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Terms",
			"name": "terms",
			"type": "string",
			"default": "Net 30 days",
			"description": "Terms of payment.",
			"routing": {
				"send": {
					"property": "terms",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Total",
			"name": "total",
			"type": "number",
			"default": 27500,
			"description": "Total amount of invoice, including tax.",
			"routing": {
				"send": {
					"property": "total",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Total Tax",
			"name": "total_tax",
			"type": "number",
			"default": 2500,
			"description": "Total tax amount applied to this invoice.",
			"routing": {
				"send": {
					"property": "total_tax",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "service",
			"description": "Invoice type",
			"options": [
				{
					"name": "Standard",
					"value": "standard"
				},
				{
					"name": "Credit",
					"value": "credit"
				},
				{
					"name": "Service",
					"value": "service"
				},
				{
					"name": "Product",
					"value": "product"
				},
				{
					"name": "Supplier",
					"value": "supplier"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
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
						"Invoices"
					],
					"operation": [
						"Invoices Update"
					]
				}
			}
		},
];
