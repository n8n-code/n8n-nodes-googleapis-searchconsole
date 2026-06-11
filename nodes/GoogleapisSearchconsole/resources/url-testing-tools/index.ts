import type { INodeProperties } from 'n8n-workflow';

export const urlTestingToolsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"URL Testing Tools"
					]
				}
			},
			"options": [
				{
					"name": "Searchconsole URL Testing Tools Mobile Friendly Test Run",
					"value": "Searchconsole URL Testing Tools Mobile Friendly Test Run",
					"action": "Searchconsole URL Testing Tools Mobile Friendly Test Run",
					"description": "Runs Mobile-Friendly Test for a given URL.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/urlTestingTools/mobileFriendlyTest:run"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/urlTestingTools/mobileFriendlyTest:run",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"URL Testing Tools"
					],
					"operation": [
						"Searchconsole URL Testing Tools Mobile Friendly Test Run"
					]
				}
			}
		},
		{
			"displayName": "Request Screenshot",
			"name": "requestScreenshot",
			"type": "boolean",
			"default": true,
			"description": "Whether or not screenshot is requested. Default is false.",
			"routing": {
				"send": {
					"property": "requestScreenshot",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL Testing Tools"
					],
					"operation": [
						"Searchconsole URL Testing Tools Mobile Friendly Test Run"
					]
				}
			}
		},
		{
			"displayName": "URL",
			"name": "url",
			"type": "string",
			"default": "",
			"description": "URL for inspection.",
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
						"URL Testing Tools"
					],
					"operation": [
						"Searchconsole URL Testing Tools Mobile Friendly Test Run"
					]
				}
			}
		},
];
