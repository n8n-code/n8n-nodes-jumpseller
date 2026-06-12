import type { INodeProperties } from 'n8n-workflow';

export const storesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Stores"
					]
				}
			},
			"options": [
				{
					"name": "GET Store Info JSON",
					"value": "GET Store Info JSON",
					"action": "Retrieve Store Information.",
					"description": "Retrieve Store Information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/store/info.json"
						}
					}
				},
				{
					"name": "GET Store Languages JSON",
					"value": "GET Store Languages JSON",
					"action": "Retrieve Store Languages.",
					"description": "Retrieve Store Languages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/store/languages.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /store/info.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stores"
					],
					"operation": [
						"GET Store Info JSON"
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
						"Stores"
					],
					"operation": [
						"GET Store Info JSON"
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
						"Stores"
					],
					"operation": [
						"GET Store Info JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /store/languages.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Stores"
					],
					"operation": [
						"GET Store Languages JSON"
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
						"Stores"
					],
					"operation": [
						"GET Store Languages JSON"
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
						"Stores"
					],
					"operation": [
						"GET Store Languages JSON"
					]
				}
			}
		},
];
