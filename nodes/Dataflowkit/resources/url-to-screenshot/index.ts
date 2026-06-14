import type { INodeProperties } from 'n8n-workflow';

export const urlToScreenshotDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					]
				}
			},
			"options": [
				{
					"name": "URL To Screenshot",
					"value": "URL To Screenshot",
					"action": "Capture web page Screenshots.",
					"description": "Automate URL to Screenshot Conversion right in your application.\n\nSpecify request parameters like URL, Proxy, and actions to convert web pages to screenshots using Headless Chrome.\n\nGet resulted pictures in JPG or PNG formats even from websites blocked in your area for some reason utilizing our worldwide pool of proxies.\n\nSimulate real-world human interaction with the page. For example, before capturing a web page, you may need to scroll it.\n\nGenerate ready-to-run code for your favorite language at [https://dataflowkit.com/url-to-screenshot](https://dataflowkit.com/url-to-screenshot)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/convert/url/screenshot"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /convert/url/screenshot",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Clip Selector",
			"name": "clipSelector",
			"type": "string",
			"default": "#css-element",
			"description": "Captures a screenshot of specified CSS element on a web page.",
			"routing": {
				"send": {
					"property": "clipSelector",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Format",
			"name": "format",
			"type": "options",
			"default": "png",
			"description": "Sets the Format of output image",
			"options": [
				{
					"name": "Png",
					"value": "png"
				},
				{
					"name": "Jpeg",
					"value": "jpeg"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Full Page",
			"name": "fullPage",
			"type": "boolean",
			"default": false,
			"description": "takes a screenshot of a full web page. It ignores offsetX, offsety, width and height argument values.",
			"routing": {
				"send": {
					"property": "fullPage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Height",
			"name": "height",
			"type": "number",
			"default": 600,
			"description": "Rectangle height in device independent pixels (dip).",
			"routing": {
				"send": {
					"property": "height",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Offsetx",
			"name": "offsetx",
			"type": "number",
			"default": 0,
			"description": "X offset in device independent pixels (dip).",
			"routing": {
				"send": {
					"property": "offsetx",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Offsety",
			"name": "offsety",
			"type": "number",
			"default": 0,
			"description": "Y offset in device independent pixels (dip).",
			"routing": {
				"send": {
					"property": "offsety",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Output",
			"name": "output",
			"type": "options",
			"default": "buffer",
			"description": "If set to _file_, the resulted screenshot is uploaded to Dataflow Kit Storage first. Then the link to this file is returned. Overwise, web site screenshot is returned in the response body.",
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Quality",
			"name": "quality",
			"type": "number",
			"default": 80,
			"description": "Sets the Quality of output image. Compression quality from range [0..100] (jpeg only).",
			"routing": {
				"send": {
					"property": "quality",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Scale",
			"name": "scale",
			"type": "number",
			"default": 1,
			"description": "Image scale factor. range [0.1 .. 3]",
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
			"description": "The full URL address (including HTTP/HTTPS) of a web page that you want to capture",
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
		{
			"displayName": "Width",
			"name": "width",
			"type": "number",
			"default": 800,
			"description": "Rectangle width in device independent pixels (dip).",
			"routing": {
				"send": {
					"property": "width",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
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
						"URL To Screenshot"
					],
					"operation": [
						"URL To Screenshot"
					]
				}
			}
		},
];
