import type { INodeProperties } from 'n8n-workflow';

export const regionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					]
				}
			},
			"options": [
				{
					"name": "GET Countries Regions JSON",
					"value": "GET Countries Regions JSON",
					"action": "Retrieve all Regions from a single Country.",
					"description": "Retrieve all Regions from a single Country.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/countries/{{$parameter[\"country_code\"]}}/regions.json"
						}
					}
				},
				{
					"name": "GET Countries Regions",
					"value": "GET Countries Regions",
					"action": "Retrieve a single Region information object.",
					"description": "Retrieve a single Region information object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/countries/{{$parameter[\"country_code\"]}}/regions/{{$parameter[\"region_code\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /countries/{country_code}/regions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions JSON"
					]
				}
			}
		},
		{
			"displayName": "Login",
			"name": "login",
			"required": true,
			"description": "API OAuth login.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "login",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions JSON"
					]
				}
			}
		},
		{
			"displayName": "Authtoken",
			"name": "authtoken",
			"required": true,
			"description": "API OAuth token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "authtoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions JSON"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "country_code",
			"required": true,
			"description": "ISO3166 Country Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /countries/{country_code}/regions/{region_code}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
		{
			"displayName": "Login",
			"name": "login",
			"required": true,
			"description": "API OAuth login.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "login",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
		{
			"displayName": "Authtoken",
			"name": "authtoken",
			"required": true,
			"description": "API OAuth token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "authtoken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "country_code",
			"required": true,
			"description": "ISO3166 Country Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
		{
			"displayName": "Region Code",
			"name": "region_code",
			"required": true,
			"description": "Region Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Regions"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
];
