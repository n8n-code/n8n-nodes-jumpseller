import type { INodeProperties } from 'n8n-workflow';

export const customerCategoriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					]
				}
			},
			"options": [
				{
					"name": "GET Customer Categories JSON",
					"value": "GET Customer Categories JSON",
					"action": "Retrieve all Customer Categories.",
					"description": "Retrieve all Customer Categories.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customer_categories.json"
						}
					}
				},
				{
					"name": "POST Customer Categories JSON",
					"value": "POST Customer Categories JSON",
					"action": "Create a new CustomerCategory.",
					"description": "Create a new CustomerCategory.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/customer_categories.json"
						}
					}
				},
				{
					"name": "DELETE Customer Categories",
					"value": "DELETE Customer Categories",
					"action": "Delete an existing CustomerCategory.",
					"description": "Delete an existing CustomerCategory.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/customer_categories/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Customer Categories",
					"value": "GET Customer Categories",
					"action": "Retrieve a single CustomerCategory.",
					"description": "Retrieve a single CustomerCategory.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customer_categories/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Customer Categories",
					"value": "PUT Customer Categories",
					"action": "Update a CustomerCategory.",
					"description": "Update a CustomerCategory.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/customer_categories/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "DELETE Customer Categories Customers JSON",
					"value": "DELETE Customer Categories Customers JSON",
					"action": "Delete Customers from an existing CustomerCategory.",
					"description": "Delete Customers from an existing CustomerCategory.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/customer_categories/{{$parameter[\"id\"]}}/customers.json"
						}
					}
				},
				{
					"name": "GET Customer Categories Customers JSON",
					"value": "GET Customer Categories Customers JSON",
					"action": "Retrieves the customers in a CustomerCategory.",
					"description": "Retrieves the customers in a CustomerCategory.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customer_categories/{{$parameter[\"id\"]}}/customers.json"
						}
					}
				},
				{
					"name": "POST Customer Categories Customers JSON",
					"value": "POST Customer Categories Customers JSON",
					"action": "Adds Customers to a CustomerCategory.",
					"description": "Adds Customers to a CustomerCategory.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/customer_categories/{{$parameter[\"id\"]}}/customers.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /customer_categories.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories JSON"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories JSON"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories JSON"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories JSON"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /customer_categories.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories JSON"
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
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories JSON"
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
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories JSON"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /customer_categories/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories"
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
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories"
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
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomerCategory",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /customer_categories/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomerCategory",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories"
					]
				}
			}
		},
		{
			"displayName": "PUT /customer_categories/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"PUT Customer Categories"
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
						"Customer Categories"
					],
					"operation": [
						"PUT Customer Categories"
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
						"Customer Categories"
					],
					"operation": [
						"PUT Customer Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomerCategory",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"PUT Customer Categories"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"PUT Customer Categories"
					]
				}
			}
		},
		{
			"displayName": "DELETE /customer_categories/{id}/customers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories Customers JSON"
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
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories Customers JSON"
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
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomerCategory",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "Customers",
			"name": "customers",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "customers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"DELETE Customer Categories Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /customer_categories/{id}/customers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories Customers JSON"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories Customers JSON"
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
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomerCategory",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"GET Customer Categories Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /customer_categories/{id}/customers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories Customers JSON"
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
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories Customers JSON"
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
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomerCategory",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "Customers",
			"name": "customers",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "customers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customer Categories"
					],
					"operation": [
						"POST Customer Categories Customers JSON"
					]
				}
			}
		},
];
