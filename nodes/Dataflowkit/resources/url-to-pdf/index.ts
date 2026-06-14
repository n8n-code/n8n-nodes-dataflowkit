import type { INodeProperties } from 'n8n-workflow';

export const urlToPdfDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					]
				}
			},
			"options": [
				{
					"name": "URL To PDF",
					"value": "URL To PDF",
					"action": "Save web page as PDF",
					"description": "Automate URL to PDF Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to render web pages to PDF using Headless Chrome.\n\nGet resulted PDF even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before saving a web page to PDF, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-pdf](https://dataflowkit.com/url-to-pdf)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/convert/url/pdf"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /convert/url/pdf",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Actions",
			"name": "actions",
			"type": "json",
			"default": "[]",
			"description": "Use actions to automate manual workflows while rendering web pages. They simulate real-world human interaction with pages.",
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Landscape",
			"name": "landscape",
			"type": "boolean",
			"default": false,
			"description": "Paper orientation. Parameter landscape = false means portrait orientation. Set landscape to true for landscape page oriantation.",
			"routing": {
				"send": {
					"property": "landscape",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Margin Bottom",
			"name": "marginBottom",
			"type": "number",
			"default": 0.4,
			"description": "Bottom Margin of the PDF (in inches)",
			"routing": {
				"send": {
					"property": "marginBottom",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Margin Left",
			"name": "marginLeft",
			"type": "number",
			"default": 0.4,
			"description": "Left Margin of the PDF (in inches)",
			"routing": {
				"send": {
					"property": "marginLeft",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Margin Right",
			"name": "marginRight",
			"type": "number",
			"default": 0.4,
			"description": "Right Margin of the PDF (in inches)",
			"routing": {
				"send": {
					"property": "marginRight",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Margin Top",
			"name": "marginTop",
			"type": "number",
			"default": 0.4,
			"description": "Top Margin of the PDF (in inches)",
			"routing": {
				"send": {
					"property": "marginTop",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Output",
			"name": "output",
			"type": "options",
			"default": "buffer",
			"description": "If set to _file_, the resulted PDF is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, PDF content is returned in the response body.",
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Page Ranges",
			"name": "pageRanges",
			"type": "string",
			"default": "1-4, 6, 10-12",
			"description": "Specify page ranges to convert. Defaults to the empty value, which means convert all pages.",
			"routing": {
				"send": {
					"property": "pageRanges",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Paper Size",
			"name": "paperSize",
			"type": "options",
			"default": "A4",
			"description": "Page size parameter consists of the most popular page formats.",
			"options": [
				{
					"name": "A 3",
					"value": "A3"
				},
				{
					"name": "A 4",
					"value": "A4"
				},
				{
					"name": "A 5",
					"value": "A5"
				},
				{
					"name": "A 6",
					"value": "A6"
				},
				{
					"name": "Letter",
					"value": "Letter"
				},
				{
					"name": "Legal",
					"value": "Legal"
				},
				{
					"name": "Tabloid",
					"value": "Tabloid"
				}
			],
			"routing": {
				"send": {
					"property": "paperSize",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Print Background",
			"name": "printBackground",
			"type": "boolean",
			"default": false,
			"description": "Print background graphics in the PDF.",
			"routing": {
				"send": {
					"property": "printBackground",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Print Header Footer",
			"name": "printHeaderFooter",
			"type": "boolean",
			"default": false,
			"description": "printHeaderFooter  parameter consists of the date, name of the web page, the page URL, and how many pages the document you are printing.",
			"routing": {
				"send": {
					"property": "printHeaderFooter",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Proxy",
			"name": "proxy",
			"type": "string",
			"default": "country-any",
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Scale",
			"name": "scale",
			"type": "number",
			"default": 1,
			"description": "By default, PDF document content is generated according to dimensions of the original web page content. Using the `scale` parameter, you can specify a custom zoom factor from 0.1 to 5.0 of the webpage rendering.",
			"routing": {
				"send": {
					"property": "scale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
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
			"description": "The full URL address (including HTTP/HTTPS) of a web page that you want to save as PDF",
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
		{
			"displayName": "Wait Delay",
			"name": "waitDelay",
			"type": "number",
			"default": 0.5,
			"description": "Specify a wait delay (in seconds). This may be useful if certain elements of the web site need to be rendered after the initial page load.",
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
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
						"URL To PDF"
					],
					"operation": [
						"URL To PDF"
					]
				}
			}
		},
];
