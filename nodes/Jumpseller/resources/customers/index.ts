import type { INodeProperties } from 'n8n-workflow';

export const customersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					]
				}
			},
			"options": [
				{
					"name": "GET Customers JSON",
					"value": "GET Customers JSON",
					"action": "Retrieve all Customers.",
					"description": "Retrieve all Customers.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customers.json"
						}
					}
				},
				{
					"name": "POST Customers JSON",
					"value": "POST Customers JSON",
					"action": "Create a new Customer.",
					"description": "Create a new Customer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/customers.json"
						}
					}
				},
				{
					"name": "GET Customers Count JSON",
					"value": "GET Customers Count JSON",
					"action": "Count all Customers.",
					"description": "Count all Customers.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customers/count.json"
						}
					}
				},
				{
					"name": "GET Customers Email",
					"value": "GET Customers Email",
					"action": "Retrieve a single Customer by email.",
					"description": "Retrieve a single Customer by email.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customers/email/{{$parameter[\"email\"]}}.json"
						}
					}
				},
				{
					"name": "DELETE Customers",
					"value": "DELETE Customers",
					"action": "Delete an existing Customer.",
					"description": "Delete an existing Customer.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/customers/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Customers",
					"value": "GET Customers",
					"action": "Retrieve a single Customer by id.",
					"description": "Retrieve a single Customer by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/customers/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Customers",
					"value": "PUT Customers",
					"action": "Update a new Customer.",
					"description": "Update a new Customer.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/customers/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /customers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"GET Customers JSON"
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
						"Customers"
					],
					"operation": [
						"GET Customers JSON"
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
						"Customers"
					],
					"operation": [
						"GET Customers JSON"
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
						"Customers"
					],
					"operation": [
						"GET Customers JSON"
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
						"Customers"
					],
					"operation": [
						"GET Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /customers.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"POST Customers JSON"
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
						"Customers"
					],
					"operation": [
						"POST Customers JSON"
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
						"Customers"
					],
					"operation": [
						"POST Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "Customer",
			"name": "customer",
			"type": "json",
			"default": "{\n  \"billing_address\": {},\n  \"customer_category\": [\n    null\n  ],\n  \"shipping_address\": {}\n}",
			"routing": {
				"send": {
					"property": "customer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"POST Customers JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /customers/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"GET Customers Count JSON"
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
						"Customers"
					],
					"operation": [
						"GET Customers Count JSON"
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
						"Customers"
					],
					"operation": [
						"GET Customers Count JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /customers/email/{email}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"GET Customers Email"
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
						"Customers"
					],
					"operation": [
						"GET Customers Email"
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
						"Customers"
					],
					"operation": [
						"GET Customers Email"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"required": true,
			"description": "Email of the Customer",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"GET Customers Email"
					]
				}
			}
		},
		{
			"displayName": "DELETE /customers/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"DELETE Customers"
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
						"Customers"
					],
					"operation": [
						"DELETE Customers"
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
						"Customers"
					],
					"operation": [
						"DELETE Customers"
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
						"Customers"
					],
					"operation": [
						"DELETE Customers"
					]
				}
			}
		},
		{
			"displayName": "GET /customers/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"GET Customers"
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
						"Customers"
					],
					"operation": [
						"GET Customers"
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
						"Customers"
					],
					"operation": [
						"GET Customers"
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
						"Customers"
					],
					"operation": [
						"GET Customers"
					]
				}
			}
		},
		{
			"displayName": "PUT /customers/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"PUT Customers"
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
						"Customers"
					],
					"operation": [
						"PUT Customers"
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
						"Customers"
					],
					"operation": [
						"PUT Customers"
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
						"Customers"
					],
					"operation": [
						"PUT Customers"
					]
				}
			}
		},
		{
			"displayName": "Customer",
			"name": "customer",
			"type": "json",
			"default": "{\n  \"billing_address\": {},\n  \"customer_category\": [\n    null\n  ],\n  \"shipping_address\": {}\n}",
			"routing": {
				"send": {
					"property": "customer",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Customers"
					],
					"operation": [
						"PUT Customers"
					]
				}
			}
		},
];
