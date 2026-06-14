import type { INodeProperties } from 'n8n-workflow';

export const serpDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Serp"
					]
				}
			},
			"options": [
				{
					"name": "Serp",
					"value": "Serp",
					"action": "Collect search results from search engines",
					"description": "To crawl search engine result pages, you can use `/serp` endpoint. SERP collection service extracts a list of organic results, news, images, and more.  Specify configuration parameters, such as country or languages, to customize output SERP data.\nThe following search engines are supported\n\n- google\n- google-image\n- google-news\n- google-shopping\n- bing\n- duckduckgo\n- baidu\n- yandex\n\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/serp](https://dataflowkit.com/serp)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/serp"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /serp",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Serp"
					],
					"operation": [
						"Serp"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"type": "json",
			"default": "[\n  {\n    \"attrs\": [\n      null\n    ],\n    \"details\": {\n      \"fields\": [\n        {\n          \"attrs\": [\n            \"text\"\n          ],\n          \"filters\": [\n            {\n              \"name\": \"trim\"\n            }\n          ],\n          \"name\": \"Number\",\n          \"selector\": \".badge-primary\",\n          \"type\": 1\n        },\n        {\n          \"attrs\": [\n            \"href\",\n            \"text\"\n          ],\n          \"filters\": [\n            {\n              \"name\": \"trim\"\n            }\n          ],\n          \"name\": \"Name\",\n          \"selector\": \"#cards a\",\n          \"type\": 2\n        },\n        {\n          \"attrs\": [\n            \"src\",\n            \"alt\"\n          ],\n          \"filters\": [\n            {\n              \"name\": \"trim\"\n            }\n          ],\n          \"name\": \"Picture\",\n          \"selector\": \".card-img-top\",\n          \"type\": 0\n        }\n      ],\n      \"format\": \"json\",\n      \"name\": \"test.dataflowkit.com\",\n      \"paginator\": {\n        \"nextPageSelector\": \".page-item:nth-child(2) .page-link\",\n        \"pageNum\": 2\n      },\n      \"path\": false,\n      \"request\": {\n        \"type\": \"chrome\",\n        \"url\": \"https://test.dataflowkit.com/persons/page-0\"\n      }\n    },\n    \"filters\": [\n      {}\n    ],\n    \"selector\": \"#cards a\"\n  }\n]",
			"description": "Specify CSS selectors (patterns) used to gather data from Search Engine Result Pages.\n\nReady-to-use payloads for collecting search results from the most popular Search Engines are available. These payloads are customizable, though.\n",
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
						"Serp"
					],
					"operation": [
						"Serp"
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
						"Serp"
					],
					"operation": [
						"Serp"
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
						"Serp"
					],
					"operation": [
						"Serp"
					]
				}
			}
		},
		{
			"displayName": "Page Num",
			"name": "pageNum",
			"type": "number",
			"default": 1,
			"description": "Specify number of pages to crawl.",
			"routing": {
				"send": {
					"property": "pageNum",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Serp"
					],
					"operation": [
						"Serp"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Proxy",
			"name": "proxy",
			"type": "string",
			"default": "country-any",
			"description": "Always specify proxy for sending SERP requests. Add choosen [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.",
			"routing": {
				"send": {
					"property": "proxy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Serp"
					],
					"operation": [
						"Serp"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "string",
			"default": "chrome",
			"description": "For SERP requests you should _always_ use `chrome` type to fetch content with a Headless chrome browser",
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
						"Serp"
					],
					"operation": [
						"Serp"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "url holds the link to a Search Engine to use, and other optional parameters like languages or country.",
			"routing": {
				"send": {
					"property": "url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Serp"
					],
					"operation": [
						"Serp"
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
						"Serp"
					],
					"operation": [
						"Serp"
					]
				}
			}
		},
];
