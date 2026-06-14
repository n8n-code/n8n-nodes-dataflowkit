import type { INodeProperties } from 'n8n-workflow';

export const fetchDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch"
					]
				}
			},
			"options": [
				{
					"name": "Fetch",
					"value": "Fetch",
					"action": "Download web page content",
					"description": "Use fetch endpoint to download web pages.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/fetch"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /fetch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
		{
			"displayName": "Actions",
			"name": "actions",
			"type": "json",
			"default": "[]",
			"description": "Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages. _(Chrome fetcher type only)_",
			"routing": {
				"send": {
					"property": "actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
		{
			"displayName": "Ignore HTTP Status Err Codes",
			"name": "ignoreHTTPStatusErrCodes",
			"type": "boolean",
			"default": true,
			"description": "The HTTP 200 OK success status response code indicates that the request has succeeded. Sometimes a server returns normal HTML content even with an erroneous Non-200 HTTP response status code. The IgnoreHTTPStatusCode option is useful when you need to force the return of HTML content. Defaults to \"false.\"",
			"routing": {
				"send": {
					"property": "ignoreHTTPStatusErrCodes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
		{
			"displayName": "Initial Cookies",
			"name": "initialCookies",
			"type": "json",
			"default": "[]",
			"description": "The \"Initial Cookies\" option is useful for crawling websites that require a login. The simplest solution to get an array of cookies for specific websites is to use a web browser \"EditThisCookie\" extension. Copy a cookie array with \"EditThisCookie\" and paste it into the \"Initial cookie\" field.",
			"routing": {
				"send": {
					"property": "initialCookies",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
		{
			"displayName": "Output",
			"name": "output",
			"type": "options",
			"default": "buffer",
			"description": "If set to _file_, the content of downloaded HTML is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, downloaded content is returned in the response body.",
			"options": [
				{
					"name": "Buffer",
					"value": "buffer"
				},
				{
					"name": "File",
					"value": "file"
				}
			],
			"routing": {
				"send": {
					"property": "output",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
		{
			"displayName": "Proxy",
			"name": "proxy",
			"type": "string",
			"default": "country-sk",
			"description": "Specify proxy by adding [country ISO code](https://en.wikipedia.org/wiki/ISO_3166-2) to `country-` value to send requests through a proxy in the specified country. Use `country-any` to use random geo-targets.",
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
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "base",
			"description": "If set to `base`, the Base fetcher is used for downloading web page content. Use `chrome` for fetching content with a Headless chrome browser. If omitted `base` fetcher is used by default.",
			"options": [
				{
					"name": "Base",
					"value": "base"
				},
				{
					"name": "Chrome",
					"value": "chrome"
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
						"Fetch"
					],
					"operation": [
						"Fetch"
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
			"description": "Specify URL to download.",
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
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
		{
			"displayName": "Wait Delay",
			"name": "waitDelay",
			"type": "number",
			"default": 0,
			"description": "Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load. _(Chrome fetcher type only)_",
			"routing": {
				"send": {
					"property": "waitDelay",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fetch"
					],
					"operation": [
						"Fetch"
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
						"Fetch"
					],
					"operation": [
						"Fetch"
					]
				}
			}
		},
];
