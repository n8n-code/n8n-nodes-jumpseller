import type { INodeProperties } from 'n8n-workflow';

export const customerAdditionalFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					]
				}
			},
			"options": [
				{
					"name": "GET Customers Fields",
					"value": "GET Customers Fields",
					"action": "Retrieves the Customer Additional Field of a Customer.",
					"description": "Retrieves the Customer Additional Field of a Customer.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customers/{{$parameter[\"id\"]}}/fields"
						}
					}
				},
				{
					"name": "POST Customers Fields",
					"value": "POST Customers Fields",
					"action": "Adds Customer Additional Fields to a Customer.",
					"description": "Adds Customer Additional Fields to a Customer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/customers/{{$parameter[\"id\"]}}/fields"
						}
					}
				},
				{
					"name": "DELETE Customers Fields",
					"value": "DELETE Customers Fields",
					"action": "Delete a Customer Additional Field.",
					"description": "Delete a Customer Additional Field.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/customers/{{$parameter[\"id\"]}}/fields/{{$parameter[\"field_id\"]}}"
						}
					}
				},
				{
					"name": "PUT Customers Fields",
					"value": "PUT Customers Fields",
					"action": "Update a Customer Additional Field.",
					"description": "Update a Customer Additional Field.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/customers/{{$parameter[\"id\"]}}/fields/{{$parameter[\"field_id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /customers/{id}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"GET Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"GET Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"GET Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Customer",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"GET Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "POST /customers/{id}/fields",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"POST Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"POST Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"POST Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Customer",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"POST Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "Customer Additional Field",
			"name": "customer_additional_field",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "customer_additional_field",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"POST Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "DELETE /customers/{id}/fields/{field_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"DELETE Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"DELETE Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"DELETE Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Customer",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"DELETE Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "field_id",
			"required": true,
			"description": "Id of the Customer Additional Field",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"DELETE Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /customers/{id}/fields/{field_id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"PUT Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"PUT Customers Fields"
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
						"Customer Additional Fields"
					],
					"operation": [
						"PUT Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Customer",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"PUT Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "Field ID",
			"name": "field_id",
			"required": true,
			"description": "Id of the Customer Additional Field",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"PUT Customers Fields"
					]
				}
			}
		},
		{
			"displayName": "Customer Additional Field",
			"name": "customer_additional_field",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "customer_additional_field",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Additional Fields"
					],
					"operation": [
						"PUT Customers Fields"
					]
				}
			}
		},
];
