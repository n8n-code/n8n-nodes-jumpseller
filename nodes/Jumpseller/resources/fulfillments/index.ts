import type { INodeProperties } from 'n8n-workflow';

export const fulfillmentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					]
				}
			},
			"options": [
				{
					"name": "GET Fulfillments JSON",
					"value": "GET Fulfillments JSON",
					"action": "Retrieve all Fulfillments.",
					"description": "Retrieve all Fulfillments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fulfillments.json"
						}
					}
				},
				{
					"name": "GET Fulfillments Count JSON",
					"value": "GET Fulfillments Count JSON",
					"action": "Count all Fulfillments.",
					"description": "Count all Fulfillments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fulfillments/count.json"
						}
					}
				},
				{
					"name": "GET Fulfillments",
					"value": "GET Fulfillments",
					"action": "Retrieve a single Fulfillment.",
					"description": "Retrieve a single Fulfillment.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/fulfillments/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Order Fulfillments JSON",
					"value": "GET Order Fulfillments JSON",
					"action": "Retrieve the Fulfillments associated with the Order.",
					"description": "Retrieve the Fulfillments associated with the Order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/order/{{$parameter[\"id\"]}}/fulfillments.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /fulfillments.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments JSON"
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
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments JSON"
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
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments JSON"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "List restriction",
			"default": 50,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments JSON"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "List page",
			"default": 1,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /fulfillments/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments Count JSON"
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
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments Count JSON"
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
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments Count JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /fulfillments/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments"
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
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments"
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
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Fulfillment",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Fulfillments"
					]
				}
			}
		},
		{
			"displayName": "GET /order/{id}/fulfillments.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Order Fulfillments JSON"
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
						"Fulfillments"
					],
					"operation": [
						"GET Order Fulfillments JSON"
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
						"Fulfillments"
					],
					"operation": [
						"GET Order Fulfillments JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Order",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Fulfillments"
					],
					"operation": [
						"GET Order Fulfillments JSON"
					]
				}
			}
		},
];
