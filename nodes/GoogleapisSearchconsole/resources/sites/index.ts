import type { INodeProperties } from 'n8n-workflow';

export const sitesDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					]
				}
			},
			"options": [
				{
					"name": "Webmasters Sites List",
					"value": "Webmasters Sites List",
					"action": "Webmasters Sites List",
					"description": " Lists the user's Search Console sites.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webmasters/v3/sites"
						}
					}
				},
				{
					"name": "Webmasters Sites Delete",
					"value": "Webmasters Sites Delete",
					"action": "Webmasters Sites Delete",
					"description": " Removes a site from the set of the user's Search Console sites.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}"
						}
					}
				},
				{
					"name": "Webmasters Sites Get",
					"value": "Webmasters Sites Get",
					"action": "Webmasters Sites Get",
					"description": " Retrieves information about specific site.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}"
						}
					}
				},
				{
					"name": "Webmasters Sites Add",
					"value": "Webmasters Sites Add",
					"action": "Webmasters Sites Add",
					"description": " Adds a site to the set of the user's sites in Search Console.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /webmasters/v3/sites",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					],
					"operation": [
						"Webmasters Sites List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /webmasters/v3/sites/{siteUrl}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					],
					"operation": [
						"Webmasters Sites Delete"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"required": true,
			"description": "The URI of the property as defined in Search Console. **Examples:** `http://www.example.com/` or `sc-domain:example.com`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					],
					"operation": [
						"Webmasters Sites Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /webmasters/v3/sites/{siteUrl}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					],
					"operation": [
						"Webmasters Sites Get"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"required": true,
			"description": "The URI of the property as defined in Search Console. **Examples:** `http://www.example.com/` or `sc-domain:example.com`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					],
					"operation": [
						"Webmasters Sites Get"
					]
				}
			}
		},
		{
			"displayName": "PUT /webmasters/v3/sites/{siteUrl}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					],
					"operation": [
						"Webmasters Sites Add"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"required": true,
			"description": "The URL of the site to add.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sites"
					],
					"operation": [
						"Webmasters Sites Add"
					]
				}
			}
		},
];
