import type { INodeProperties } from 'n8n-workflow';

export const productOptionValuesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					]
				}
			},
			"options": [
				{
					"name": "GET Products Options Values JSON",
					"value": "GET Products Options Values JSON",
					"action": "Retrieve all Product Option Values.",
					"description": "Retrieve all Product Option Values.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}/values.json"
						}
					}
				},
				{
					"name": "POST Products Options Values JSON",
					"value": "POST Products Options Values JSON",
					"action": "Create a new Product Option Value.",
					"description": "Create a new Product Option Value.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}/values.json"
						}
					}
				},
				{
					"name": "GET Products Options Values Count JSON",
					"value": "GET Products Options Values Count JSON",
					"action": "Count all Product Option Values.",
					"description": "Count all Product Option Values.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}/values/count.json"
						}
					}
				},
				{
					"name": "DELETE Products Options Values",
					"value": "DELETE Products Options Values",
					"action": "Delete a Product Option Value.",
					"description": "Delete a Product Option Value.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}/values/{{$parameter[\"value_id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products Options Values",
					"value": "GET Products Options Values",
					"action": "Retrieve a single Product Option Value.",
					"description": "Retrieve a single Product Option Value.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}/values/{{$parameter[\"value_id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Products Options Values",
					"value": "PUT Products Options Values",
					"action": "Modify an existing Product Option Value.",
					"description": "Modify an existing Product Option Value.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}/values/{{$parameter[\"value_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products/{id}/options/{option_id}/values.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values JSON"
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
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values JSON"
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
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the Product",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values JSON"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "ID of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /products/{id}/options/{option_id}/values.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"POST Products Options Values JSON"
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
						"Product Option Values"
					],
					"operation": [
						"POST Products Options Values JSON"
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
						"Product Option Values"
					],
					"operation": [
						"POST Products Options Values JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Product",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"POST Products Options Values JSON"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "Id of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"POST Products Options Values JSON"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"POST Products Options Values JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/options/{option_id}/values/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values Count JSON"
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
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values Count JSON"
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
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values Count JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "ID of the Product",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values Count JSON"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "ID of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /products/{id}/options/{option_id}/values/{value_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"DELETE Products Options Values"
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
						"Product Option Values"
					],
					"operation": [
						"DELETE Products Options Values"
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
						"Product Option Values"
					],
					"operation": [
						"DELETE Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Product",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"DELETE Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "Id of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"DELETE Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "Value ID",
			"name": "value_id",
			"required": true,
			"description": "ID of the Product Option Value",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"DELETE Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/options/{option_id}/values/{value_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values"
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
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values"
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
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Product",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "Id of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "Value ID",
			"name": "value_id",
			"required": true,
			"description": "ID of the Product Option Value",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"GET Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "PUT /products/{id}/options/{option_id}/values/{value_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"PUT Products Options Values"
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
						"Product Option Values"
					],
					"operation": [
						"PUT Products Options Values"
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
						"Product Option Values"
					],
					"operation": [
						"PUT Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Product",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"PUT Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "Id of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"PUT Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "Value ID",
			"name": "value_id",
			"required": true,
			"description": "Id of the Product Option Value",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"PUT Products Options Values"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "value",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Option Values"
					],
					"operation": [
						"PUT Products Options Values"
					]
				}
			}
		},
];
