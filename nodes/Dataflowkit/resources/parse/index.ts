import type { INodeProperties } from 'n8n-workflow';

export const parseDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					]
				}
			},
			"options": [
				{
					"name": "Parse",
					"value": "Parse",
					"action": "Extract structured data from web pages",
					"description": "Dataflow kit uses CSS selectors to find HTML elements in web pages for later data extraction.\n\nOpen [visual point-and-click toolkit](https://dataflowkit.com/dfk) and click desired elements on a page to specify extracting data. \n\n\n Then you can send generated payload to `/parse` endpoint. We crawl web pages and extract data like text, links, or images for you following the specified rules. \n\n\nExtracted data is returned in CSV, MS Excel, JSON, JSON(Lines) or XML format.\n",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/parse"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /parse",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"displayName": "Common Parent",
			"name": "commonParent",
			"type": "string",
			"default": ".common-block",
			"description": "Specifies common ancestor block for a set of fields used to extract data from a web page. _(CSS Selector)_",
			"routing": {
				"send": {
					"property": "commonParent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "[\n  {\n    \"attrs\": [\n      null\n    ],\n    \"details\": {\n      \"fields\": [\n        {\n          \"attrs\": [\n            \"text\"\n          ],\n          \"filters\": [\n            {\n              \"name\": \"trim\"\n            }\n          ],\n          \"name\": \"Number\",\n          \"selector\": \".badge-primary\",\n          \"type\": 1\n        },\n        {\n          \"attrs\": [\n            \"href\",\n            \"text\"\n          ],\n          \"filters\": [\n            {\n              \"name\": \"trim\"\n            }\n          ],\n          \"name\": \"Name\",\n          \"selector\": \"#cards a\",\n          \"type\": 2\n        },\n        {\n          \"attrs\": [\n            \"src\",\n            \"alt\"\n          ],\n          \"filters\": [\n            {\n              \"name\": \"trim\"\n            }\n          ],\n          \"name\": \"Picture\",\n          \"selector\": \".card-img-top\",\n          \"type\": 0\n        }\n      ],\n      \"format\": \"json\",\n      \"name\": \"test.dataflowkit.com\",\n      \"paginator\": {\n        \"nextPageSelector\": \".page-item:nth-child(2) .page-link\",\n        \"pageNum\": 2\n      },\n      \"path\": false,\n      \"request\": {\n        \"type\": \"chrome\",\n        \"url\": \"https://test.dataflowkit.com/persons/page-0\"\n      }\n    },\n    \"filters\": [\n      {}\n    ],\n    \"selector\": \"#cards a\"\n  }\n]",
			"description": "Define a  set of fields used to extract data from a web page. A Field represents a given chunk of extracted data from every block on each page.\n",
			"routing": {
				"send": {
					"property": "fields",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Format",
			"name": "format",
			"type": "options",
			"default": "csv",
			"description": "Extracted data is returned either in CSV, MS Excel, JSON, JSON(Lines) or XML format.",
			"options": [
				{
					"name": "CSV",
					"value": "csv"
				},
				{
					"name": "JSON",
					"value": "json"
				},
				{
					"name": "Jsonl",
					"value": "jsonl"
				},
				{
					"name": "Excel",
					"value": "excel"
				},
				{
					"name": "XML",
					"value": "xml"
				}
			],
			"routing": {
				"send": {
					"property": "format",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "Collection name.",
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
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"displayName": "Paginator",
			"name": "paginator",
			"type": "json",
			"default": "{\n  \"nextPageSelector\": \".page-link\",\n  \"pageNum\": 10\n}",
			"description": "Specify _Next link_ paginator on pages containing a link pointing to the next page. The next page link is extracted from a document by querying href attribute of a given element's CSS selector.",
			"routing": {
				"send": {
					"property": "paginator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"displayName": "Path",
			"name": "path",
			"type": "boolean",
			"default": false,
			"description": "Path is a special parameter specifying navigation pages only. It collects information from detailed pages. No results from the current page return. Defaults to false.",
			"routing": {
				"send": {
					"property": "path",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"displayName": "Request",
			"name": "request",
			"type": "json",
			"default": "{\n  \"actions\": [\n    {\n      \"waitFor\": {\n        \"waitForSelector\": \":root\"\n      }\n    }\n  ],\n  \"output\": \"buffer\",\n  \"proxy\": \"country-any\",\n  \"type\": \"base\",\n  \"url\": \"https://ipapi.co/json/\"\n}",
			"routing": {
				"send": {
					"property": "request",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Parse"
					],
					"operation": [
						"Parse"
					]
				}
			}
		},
];
