import type { INodeProperties } from 'n8n-workflow';

export const checkoutCustomFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					]
				}
			},
			"options": [
				{
					"name": "GET Checkout Custom Fields JSON",
					"value": "GET Checkout Custom Fields JSON",
					"action": "Retrieve all Checkout Custom Fields.",
					"description": "Retrieve all Checkout Custom Fields.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/checkout_custom_fields.json"
						}
					}
				},
				{
					"name": "POST Checkout Custom Fields JSON",
					"value": "POST Checkout Custom Fields JSON",
					"action": "Create a new CheckoutCustomField.",
					"description": "Type values can be: input, selection, checkbox, date or text. Area values can be: contact, billing_shipping or other.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/checkout_custom_fields.json"
						}
					}
				},
				{
					"name": "DELETE Checkout Custom Fields",
					"value": "DELETE Checkout Custom Fields",
					"action": "Delete an existing CheckoutCustomField.",
					"description": "Delete an existing CheckoutCustomField.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/checkout_custom_fields/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Checkout Custom Fields",
					"value": "GET Checkout Custom Fields",
					"action": "Retrieve a single CheckoutCustomField.",
					"description": "Retrieve a single CheckoutCustomField.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/checkout_custom_fields/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Checkout Custom Fields",
					"value": "PUT Checkout Custom Fields",
					"action": "Update a CheckoutCustomField.",
					"description": "Update a CheckoutCustomField.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/checkout_custom_fields/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /checkout_custom_fields.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields JSON"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields JSON"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields JSON"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields JSON"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /checkout_custom_fields.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"POST Checkout Custom Fields JSON"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"POST Checkout Custom Fields JSON"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"POST Checkout Custom Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "Checkout Custom Field",
			"name": "checkout_custom_field",
			"type": "json",
			"default": "{\n  \"custom_field_select_options\": [\n    null\n  ],\n  \"deletable\": false,\n  \"required\": false\n}",
			"routing": {
				"send": {
					"property": "checkout_custom_field",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"POST Checkout Custom Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /checkout_custom_fields/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"DELETE Checkout Custom Fields"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"DELETE Checkout Custom Fields"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"DELETE Checkout Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CheckoutCustomField",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"DELETE Checkout Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "GET /checkout_custom_fields/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CheckoutCustomField",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"GET Checkout Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /checkout_custom_fields/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"PUT Checkout Custom Fields"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"PUT Checkout Custom Fields"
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
						"Checkout Custom Fields"
					],
					"operation": [
						"PUT Checkout Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CheckoutCustomField",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"PUT Checkout Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Checkout Custom Field",
			"name": "checkout_custom_field",
			"type": "json",
			"default": "{\n  \"custom_field_select_options\": [\n    null\n  ],\n  \"deletable\": false,\n  \"required\": false\n}",
			"routing": {
				"send": {
					"property": "checkout_custom_field",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Checkout Custom Fields"
					],
					"operation": [
						"PUT Checkout Custom Fields"
					]
				}
			}
		},
];
