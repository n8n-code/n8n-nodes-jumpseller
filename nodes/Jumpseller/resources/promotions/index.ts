import type { INodeProperties } from 'n8n-workflow';

export const promotionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					]
				}
			},
			"options": [
				{
					"name": "GET Promotions JSON",
					"value": "GET Promotions JSON",
					"action": "Retrieve all Promotions.",
					"description": "Retrieve all Promotions.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/promotions.json"
						}
					}
				},
				{
					"name": "POST Promotions JSON",
					"value": "POST Promotions JSON",
					"action": "Create a new Promotion.",
					"description": "Create a new Promotion.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/promotions.json"
						}
					}
				},
				{
					"name": "DELETE Promotions",
					"value": "DELETE Promotions",
					"action": "Delete an existing Promotion.",
					"description": "Delete an existing Promotion.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/promotions/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Promotions",
					"value": "GET Promotions",
					"action": "Retrieve a single Promotion.",
					"description": "Retrieve a single Promotion.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/promotions/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Promotions",
					"value": "PUT Promotions",
					"action": "Update a Promotion.",
					"description": "Update a Promotion.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/promotions/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /promotions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"GET Promotions JSON"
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
						"Promotions"
					],
					"operation": [
						"GET Promotions JSON"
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
						"Promotions"
					],
					"operation": [
						"GET Promotions JSON"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Promotions' list restriction (default: 50 | max: 200).",
			"default": 0,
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
						"Promotions"
					],
					"operation": [
						"GET Promotions JSON"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Promotions' list page (default: 1).",
			"default": 0,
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
						"Promotions"
					],
					"operation": [
						"GET Promotions JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /promotions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"POST Promotions JSON"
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
						"Promotions"
					],
					"operation": [
						"POST Promotions JSON"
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
						"Promotions"
					],
					"operation": [
						"POST Promotions JSON"
					]
				}
			}
		},
		{
			"displayName": "Promotion",
			"name": "promotion",
			"type": "json",
			"default": "{\n  \"categories\": [\n    {}\n  ],\n  \"cumulative\": false,\n  \"customer_categories\": [\n    {}\n  ],\n  \"enabled\": true,\n  \"products\": [\n    {}\n  ],\n  \"products_x\": [\n    {}\n  ]\n}",
			"routing": {
				"send": {
					"property": "promotion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"POST Promotions JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /promotions/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"DELETE Promotions"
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
						"Promotions"
					],
					"operation": [
						"DELETE Promotions"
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
						"Promotions"
					],
					"operation": [
						"DELETE Promotions"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Promotion",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"DELETE Promotions"
					]
				}
			}
		},
		{
			"displayName": "GET /promotions/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"GET Promotions"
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
						"Promotions"
					],
					"operation": [
						"GET Promotions"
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
						"Promotions"
					],
					"operation": [
						"GET Promotions"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Promotion",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"GET Promotions"
					]
				}
			}
		},
		{
			"displayName": "PUT /promotions/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"PUT Promotions"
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
						"Promotions"
					],
					"operation": [
						"PUT Promotions"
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
						"Promotions"
					],
					"operation": [
						"PUT Promotions"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Promotion",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"PUT Promotions"
					]
				}
			}
		},
		{
			"displayName": "Promotion",
			"name": "promotion",
			"type": "json",
			"default": "{\n  \"categories\": [\n    {}\n  ],\n  \"cumulative\": false,\n  \"customer_categories\": [\n    {}\n  ],\n  \"enabled\": true,\n  \"products\": [\n    {}\n  ],\n  \"products_x\": [\n    {}\n  ]\n}",
			"routing": {
				"send": {
					"property": "promotion",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Promotions"
					],
					"operation": [
						"PUT Promotions"
					]
				}
			}
		},
];
