import type { INodeProperties } from 'n8n-workflow';

export const productCustomFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					]
				}
			},
			"options": [
				{
					"name": "GET Products Fields JSON",
					"value": "GET Products Fields JSON",
					"action": "Retrieve all Product Custom Fields",
					"description": "Retrieve all Product Custom Fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/fields.json"
						}
					}
				},
				{
					"name": "POST Products Fields JSON",
					"value": "POST Products Fields JSON",
					"action": "Add an existing Custom Field to a Product.",
					"description": "Add an existing Custom Field to a Product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products/{{$parameter[\"id\"]}}/fields.json"
						}
					}
				},
				{
					"name": "GET Products Fields Count JSON",
					"value": "GET Products Fields Count JSON",
					"action": "Count all Product Custom Fields.",
					"description": "Count all Product Custom Fields.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/fields/count.json"
						}
					}
				},
				{
					"name": "DELETE Products Fields",
					"value": "DELETE Products Fields",
					"action": "Delete value of Product Custom Field",
					"description": "Delete value of Product Custom Field",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/products/{{$parameter[\"product_id\"]}}/fields/{{$parameter[\"field_id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Products Fields",
					"value": "PUT Products Fields",
					"action": "Update value of Product Custom Field",
					"description": "Update value of Product Custom Field",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/products/{{$parameter[\"product_id\"]}}/fields/{{$parameter[\"field_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products/{id}/fields.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /products/{id}/fields.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"POST Products Fields JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"POST Products Fields JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"POST Products Fields JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"POST Products Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "Field",
			"name": "field",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "field",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"POST Products Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/fields/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields Count JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields Count JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields Count JSON"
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
						"Product Custom Fields"
					],
					"operation": [
						"GET Products Fields Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /products/{product_id}/fields/{field_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"DELETE Products Fields"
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
						"Product Custom Fields"
					],
					"operation": [
						"DELETE Products Fields"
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
						"Product Custom Fields"
					],
					"operation": [
						"DELETE Products Fields"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "product_id",
			"required": true,
			"description": "Id of the Product.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"DELETE Products Fields"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "field_id",
			"required": true,
			"description": "Id of the Custom Field Value.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"DELETE Products Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /products/{product_id}/fields/{field_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"PUT Products Fields"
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
						"Product Custom Fields"
					],
					"operation": [
						"PUT Products Fields"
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
						"Product Custom Fields"
					],
					"operation": [
						"PUT Products Fields"
					]
				}
			}
		},
		{
			"displayName": "Product ID",
			"name": "product_id",
			"required": true,
			"description": "Id of the Product.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"PUT Products Fields"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "field_id",
			"required": true,
			"description": "Id of the Custom Field Value.",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Custom Fields"
					],
					"operation": [
						"PUT Products Fields"
					]
				}
			}
		},
];
