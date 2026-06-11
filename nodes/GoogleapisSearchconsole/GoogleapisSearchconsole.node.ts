import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { searchanalyticsDescription } from './resources/searchanalytics';
import { sitemapsDescription } from './resources/sitemaps';
import { sitesDescription } from './resources/sites';
import { urlInspectionDescription } from './resources/url-inspection';
import { urlTestingToolsDescription } from './resources/url-testing-tools';

export class GoogleapisSearchconsole implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Googleapis Searchconsole',
		name: 'N8nDevGoogleapisSearchconsole',
		icon: { light: 'file:./googleapis-searchconsole.png', dark: 'file:./googleapis-searchconsole.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Search Console API offers verified user data and public URL information.',
		defaults: { name: 'Googleapis Searchconsole' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevGoogleapisSearchconsoleApi',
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
					"name": "Searchanalytics",
					"value": "Searchanalytics",
					"description": ""
				},
				{
					"name": "Sitemaps",
					"value": "Sitemaps",
					"description": ""
				},
				{
					"name": "Sites",
					"value": "Sites",
					"description": ""
				},
				{
					"name": "URL Inspection",
					"value": "URL Inspection",
					"description": ""
				},
				{
					"name": "URL Testing Tools",
					"value": "URL Testing Tools",
					"description": ""
				}
			],
			"default": ""
		},
		...searchanalyticsDescription,
		...sitemapsDescription,
		...sitesDescription,
		...urlInspectionDescription,
		...urlTestingToolsDescription
		],
	};
}
