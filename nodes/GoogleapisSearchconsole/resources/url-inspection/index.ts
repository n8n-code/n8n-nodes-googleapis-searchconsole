import type { INodeProperties } from 'n8n-workflow';

export const urlInspectionDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"URL Inspection"
					]
				}
			},
			"options": [
				{
					"name": "Searchconsole URL Inspection Index Inspect",
					"value": "Searchconsole URL Inspection Index Inspect",
					"action": "Searchconsole URL Inspection Index Inspect",
					"description": "Index inspection.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/urlInspection/index:inspect"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/urlInspection/index:inspect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"URL Inspection"
					],
					"operation": [
						"Searchconsole URL Inspection Index Inspect"
					]
				}
			}
		},
		{
			"displayName": "Inspection URL",
			"name": "inspectionUrl",
			"type": "string",
			"default": "",
			"description": "Required. URL to inspect. Must be under the property specified in \"site_url\".",
			"routing": {
				"send": {
					"property": "inspectionUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL Inspection"
					],
					"operation": [
						"Searchconsole URL Inspection Index Inspect"
					]
				}
			}
		},
		{
			"displayName": "Language Code",
			"name": "languageCode",
			"type": "string",
			"default": "",
			"description": "Optional. An [IETF BCP-47](https://en.wikipedia.org/wiki/IETF_language_tag) language code representing the requested language for translated issue messages, e.g. \"en-US\", \"or \"de-CH\". Default value is \"en-US\".",
			"routing": {
				"send": {
					"property": "languageCode",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL Inspection"
					],
					"operation": [
						"Searchconsole URL Inspection Index Inspect"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"type": "string",
			"default": "",
			"description": "Required. The URL of the property as defined in Search Console. **Examples:** `http://www.example.com/` for a URL-prefix property, or `sc-domain:example.com` for a Domain property.",
			"routing": {
				"send": {
					"property": "siteUrl",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"URL Inspection"
					],
					"operation": [
						"Searchconsole URL Inspection Index Inspect"
					]
				}
			}
		},
];
