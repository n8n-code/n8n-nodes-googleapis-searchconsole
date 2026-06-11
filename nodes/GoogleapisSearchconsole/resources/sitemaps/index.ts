import type { INodeProperties } from 'n8n-workflow';

export const sitemapsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					]
				}
			},
			"options": [
				{
					"name": "Webmasters Sitemaps List",
					"value": "Webmasters Sitemaps List",
					"action": "Webmasters Sitemaps List",
					"description": " Lists the [sitemaps-entries](/webmaster-tools/v3/sitemaps) submitted for this site, or included in the sitemap index file (if `sitemapIndex` is specified in the request).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}/sitemaps"
						}
					}
				},
				{
					"name": "Webmasters Sitemaps Delete",
					"value": "Webmasters Sitemaps Delete",
					"action": "Webmasters Sitemaps Delete",
					"description": "Deletes a sitemap from the Sitemaps report. Does not stop Google from crawling this sitemap or the URLs that were previously crawled in the deleted sitemap.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}/sitemaps/{{$parameter[\"feedpath\"]}}"
						}
					}
				},
				{
					"name": "Webmasters Sitemaps Get",
					"value": "Webmasters Sitemaps Get",
					"action": "Webmasters Sitemaps Get",
					"description": "Retrieves information about a specific sitemap.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}/sitemaps/{{$parameter[\"feedpath\"]}}"
						}
					}
				},
				{
					"name": "Webmasters Sitemaps Submit",
					"value": "Webmasters Sitemaps Submit",
					"action": "Webmasters Sitemaps Submit",
					"description": "Submits a sitemap for a site.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}/sitemaps/{{$parameter[\"feedpath\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /webmasters/v3/sites/{siteUrl}/sitemaps",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps List"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"required": true,
			"description": "The site's URL, including protocol. For example: `http://www.example.com/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps List"
					]
				}
			}
		},
		{
			"displayName": "Sitemap Index",
			"name": "sitemapIndex",
			"description": " A URL of a site's sitemap index. For example: `http://www.example.com/sitemapindex.xml`.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "sitemapIndex",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps List"
					]
				}
			}
		},
		{
			"displayName": "DELETE /webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Delete"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"required": true,
			"description": "The site's URL, including protocol. For example: `http://www.example.com/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Delete"
					]
				}
			}
		},
		{
			"displayName": "Feedpath",
			"name": "feedpath",
			"required": true,
			"description": "The URL of the actual sitemap. For example: `http://www.example.com/sitemap.xml`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Delete"
					]
				}
			}
		},
		{
			"displayName": "GET /webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Get"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"required": true,
			"description": "The site's URL, including protocol. For example: `http://www.example.com/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Get"
					]
				}
			}
		},
		{
			"displayName": "Feedpath",
			"name": "feedpath",
			"required": true,
			"description": "The URL of the actual sitemap. For example: `http://www.example.com/sitemap.xml`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Get"
					]
				}
			}
		},
		{
			"displayName": "PUT /webmasters/v3/sites/{siteUrl}/sitemaps/{feedpath}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Submit"
					]
				}
			}
		},
		{
			"displayName": "Site URL",
			"name": "siteUrl",
			"required": true,
			"description": "The site's URL, including protocol. For example: `http://www.example.com/`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Submit"
					]
				}
			}
		},
		{
			"displayName": "Feedpath",
			"name": "feedpath",
			"required": true,
			"description": "The URL of the actual sitemap. For example: `http://www.example.com/sitemap.xml`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Sitemaps"
					],
					"operation": [
						"Webmasters Sitemaps Submit"
					]
				}
			}
		},
];
