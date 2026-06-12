import type { INodeProperties } from 'n8n-workflow';

export const paymentMethodsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Methods"
					]
				}
			},
			"options": [
				{
					"name": "GET Payment Methods JSON",
					"value": "GET Payment Methods JSON",
					"action": "Retrieve all Store's Payment Methods.",
					"description": "Retrieve all Store's Payment Methods.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payment_methods.json"
						}
					}
				},
				{
					"name": "GET Payment Methods",
					"value": "GET Payment Methods",
					"action": "Retrieve a single Payment Method.",
					"description": "Retrieve a single Payment Method.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/payment_methods/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /payment_methods.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Methods"
					],
					"operation": [
						"GET Payment Methods JSON"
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
						"Payment Methods"
					],
					"operation": [
						"GET Payment Methods JSON"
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
						"Payment Methods"
					],
					"operation": [
						"GET Payment Methods JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /payment_methods/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Methods"
					],
					"operation": [
						"GET Payment Methods"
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
						"Payment Methods"
					],
					"operation": [
						"GET Payment Methods"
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
						"Payment Methods"
					],
					"operation": [
						"GET Payment Methods"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Payment Method",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Payment Methods"
					],
					"operation": [
						"GET Payment Methods"
					]
				}
			}
		},
];
