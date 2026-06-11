import type { INodeProperties } from 'n8n-workflow';

export const searchanalyticsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					]
				}
			},
			"options": [
				{
					"name": "Webmasters Searchanalytics Query",
					"value": "Webmasters Searchanalytics Query",
					"action": "Webmasters Searchanalytics Query",
					"description": "Query your data with filters and parameters that you define. Returns zero or more rows grouped by the row keys that you define. You must define a date range of one or more days. When date is one of the group by values, any days without data are omitted from the result list. If you need to know which days have data, issue a broad date range query grouped by date for any metric, and see which day rows are returned.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/webmasters/v3/sites/{{$parameter[\"siteUrl\"]}}/searchAnalytics/query"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /webmasters/v3/sites/{siteUrl}/searchAnalytics/query",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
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
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Aggregation Type",
			"name": "aggregationType",
			"type": "options",
			"default": "AUTO",
			"description": "[Optional; Default is \\\"auto\\\"] How data is aggregated. If aggregated by property, all data for the same property is aggregated; if aggregated by page, all data is aggregated by canonical URI. If you filter or group by page, choose AUTO; otherwise you can aggregate either by property or by page, depending on how you want your data calculated; see the help documentation to learn how data is calculated differently by site versus by page. **Note:** If you group or filter by page, you cannot aggregate by property. If you specify any value other than AUTO, the aggregation type in the result will match the requested type, or if you request an invalid type, you will get an error. The API will never change your aggregation type if the requested type is invalid.",
			"options": [
				{
					"name": "AUTO",
					"value": "AUTO"
				},
				{
					"name": "BY PROPERTY",
					"value": "BY_PROPERTY"
				},
				{
					"name": "BY PAGE",
					"value": "BY_PAGE"
				}
			],
			"routing": {
				"send": {
					"property": "aggregationType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Data State",
			"name": "dataState",
			"type": "options",
			"default": "DATA_STATE_UNSPECIFIED",
			"description": "The data state to be fetched, can be full or all, the latter including full and partial data.",
			"options": [
				{
					"name": "DATA STATE UNSPECIFIED",
					"value": "DATA_STATE_UNSPECIFIED"
				},
				{
					"name": "FINAL",
					"value": "FINAL"
				},
				{
					"name": "ALL",
					"value": "ALL"
				}
			],
			"routing": {
				"send": {
					"property": "dataState",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Dimension Filter Groups",
			"name": "dimensionFilterGroups",
			"type": "json",
			"default": "[\n  {\n    \"filters\": [\n      {}\n    ]\n  }\n]",
			"description": "[Optional] Zero or more filters to apply to the dimension grouping values; for example, 'query contains \\\"buy\\\"' to see only data where the query string contains the substring \\\"buy\\\" (not case-sensitive). You can filter by a dimension without grouping by it.",
			"routing": {
				"send": {
					"property": "dimensionFilterGroups",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Dimensions",
			"name": "dimensions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "[Optional] Zero or more dimensions to group results by. Dimensions are the group-by values in the Search Analytics page. Dimensions are combined to create a unique row key for each row. Results are grouped in the order that you supply these dimensions.",
			"routing": {
				"send": {
					"property": "dimensions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "End Date",
			"name": "endDate",
			"type": "string",
			"default": "",
			"description": "[Required] End date of the requested date range, in YYYY-MM-DD format, in PST (UTC - 8:00). Must be greater than or equal to the start date. This value is included in the range.",
			"routing": {
				"send": {
					"property": "endDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Row Limit",
			"name": "rowLimit",
			"type": "number",
			"default": 0,
			"description": "[Optional; Default is 1000] The maximum number of rows to return. Must be a number from 1 to 25,000 (inclusive).",
			"routing": {
				"send": {
					"property": "rowLimit",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Search Type",
			"name": "searchType",
			"type": "options",
			"default": "WEB",
			"description": "[Optional; Default is \\\"web\\\"] The search type to filter for.",
			"options": [
				{
					"name": "WEB",
					"value": "WEB"
				},
				{
					"name": "IMAGE",
					"value": "IMAGE"
				},
				{
					"name": "VIDEO",
					"value": "VIDEO"
				},
				{
					"name": "NEWS",
					"value": "NEWS"
				},
				{
					"name": "DISCOVER",
					"value": "DISCOVER"
				},
				{
					"name": "GOOGLE NEWS",
					"value": "GOOGLE_NEWS"
				}
			],
			"routing": {
				"send": {
					"property": "searchType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Start Date",
			"name": "startDate",
			"type": "string",
			"default": "",
			"description": " [Required] Start date of the requested date range, in YYYY-MM-DD format, in PST time (UTC - 8:00). Must be less than or equal to the end date. This value is included in the range.",
			"routing": {
				"send": {
					"property": "startDate",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Start Row",
			"name": "startRow",
			"type": "number",
			"default": 0,
			"description": "[Optional; Default is 0] Zero-based index of the first row in the response. Must be a non-negative number.",
			"routing": {
				"send": {
					"property": "startRow",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
		{
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "WEB",
			"description": "Optional. [Optional; Default is \\\"web\\\"] Type of report: search type, or either Discover or Gnews.",
			"options": [
				{
					"name": "WEB",
					"value": "WEB"
				},
				{
					"name": "IMAGE",
					"value": "IMAGE"
				},
				{
					"name": "VIDEO",
					"value": "VIDEO"
				},
				{
					"name": "NEWS",
					"value": "NEWS"
				},
				{
					"name": "DISCOVER",
					"value": "DISCOVER"
				},
				{
					"name": "GOOGLE NEWS",
					"value": "GOOGLE_NEWS"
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
						"Searchanalytics"
					],
					"operation": [
						"Webmasters Searchanalytics Query"
					]
				}
			}
		},
];
