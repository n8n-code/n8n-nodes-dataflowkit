import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { fetchDescription } from './resources/fetch';
import { serpDescription } from './resources/serp';
import { parseDescription } from './resources/parse';
import { urlToPdfDescription } from './resources/url-to-pdf';
import { urlToScreenshotDescription } from './resources/url-to-screenshot';

export class Dataflowkit implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Dataflowkit',
                name: 'N8nDevDataflowkit',
                icon: { light: 'file:./dataflowkit.svg', dark: 'file:./dataflowkit.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Render JS pages; we manage Headless Chrome and proxies.',
                defaults: { name: 'Dataflowkit' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDataflowkitApi',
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
					"name": "Fetch",
					"value": "Fetch",
					"description": ""
				},
				{
					"name": "Serp",
					"value": "Serp",
					"description": ""
				},
				{
					"name": "Parse",
					"value": "Parse",
					"description": ""
				},
				{
					"name": "URL To PDF",
					"value": "URL To PDF",
					"description": ""
				},
				{
					"name": "URL To Screenshot",
					"value": "URL To Screenshot",
					"description": ""
				}
			],
			"default": ""
		},
		...fetchDescription,
		...serpDescription,
		...parseDescription,
		...urlToPdfDescription,
		...urlToScreenshotDescription
                ],
        };
}
