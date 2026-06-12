import type { INodeProperties } from 'n8n-workflow';

export const taxesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Taxes"
					]
				}
			},
			"options": [
				{
					"name": "GET Taxes JSON",
					"value": "GET Taxes JSON",
					"action": "Retrieve all Taxes.",
					"description": "Retrieve all Taxes.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/taxes.json"
						}
					}
				},
				{
					"name": "POST Taxes JSON",
					"value": "POST Taxes JSON",
					"action": "Create a new Tax.",
					"description": "Create a new Tax.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/taxes.json"
						}
					}
				},
				{
					"name": "GET Taxes",
					"value": "GET Taxes",
					"action": "Retrieve a single Tax information.",
					"description": "Retrieve a single Tax information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/taxes/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /taxes.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Taxes"
					],
					"operation": [
						"GET Taxes JSON"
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
						"Taxes"
					],
					"operation": [
						"GET Taxes JSON"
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
						"Taxes"
					],
					"operation": [
						"GET Taxes JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /taxes.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Taxes"
					],
					"operation": [
						"POST Taxes JSON"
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
						"Taxes"
					],
					"operation": [
						"POST Taxes JSON"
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
						"Taxes"
					],
					"operation": [
						"POST Taxes JSON"
					]
				}
			}
		},
		{
			"displayName": "Tax",
			"name": "tax",
			"type": "json",
			"default": "{\n  \"fixed\": false,\n  \"shipping\": false\n}",
			"routing": {
				"send": {
					"property": "tax",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Taxes"
					],
					"operation": [
						"POST Taxes JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /taxes/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Taxes"
					],
					"operation": [
						"GET Taxes"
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
						"Taxes"
					],
					"operation": [
						"GET Taxes"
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
						"Taxes"
					],
					"operation": [
						"GET Taxes"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Tax",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Taxes"
					],
					"operation": [
						"GET Taxes"
					]
				}
			}
		},
];
