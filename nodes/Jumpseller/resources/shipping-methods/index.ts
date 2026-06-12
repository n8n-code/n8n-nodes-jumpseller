import type { INodeProperties } from 'n8n-workflow';

export const shippingMethodsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					]
				}
			},
			"options": [
				{
					"name": "GET Shipping Methods JSON",
					"value": "GET Shipping Methods JSON",
					"action": "Retrieve all Store's Shipping Methods.",
					"description": "Retrieve all Store's Shipping Methods.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/shipping_methods.json"
						}
					}
				},
				{
					"name": "POST Shipping Methods JSON",
					"value": "POST Shipping Methods JSON",
					"action": "Creates a Shipping Method.",
					"description": "Creates a Shipping Method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/shipping_methods.json"
						}
					}
				},
				{
					"name": "DELETE Shipping Methods",
					"value": "DELETE Shipping Methods",
					"action": "Delete an existing Shipping Method.",
					"description": "Delete an existing Shipping Method.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/shipping_methods/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Shipping Methods",
					"value": "GET Shipping Methods",
					"action": "Retrieve a single Shipping Method.",
					"description": "Retrieve a single Shipping Method.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/shipping_methods/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Shipping Methods",
					"value": "PUT Shipping Methods",
					"action": "Update a Shipping Method.",
					"description": "Update a Shipping Method.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/shipping_methods/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /shipping_methods.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"GET Shipping Methods JSON"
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
						"Shipping Methods"
					],
					"operation": [
						"GET Shipping Methods JSON"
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
						"Shipping Methods"
					],
					"operation": [
						"GET Shipping Methods JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /shipping_methods.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"POST Shipping Methods JSON"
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
						"Shipping Methods"
					],
					"operation": [
						"POST Shipping Methods JSON"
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
						"Shipping Methods"
					],
					"operation": [
						"POST Shipping Methods JSON"
					]
				}
			}
		},
		{
			"displayName": "Shipping Method",
			"name": "shipping_method",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "shipping_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"POST Shipping Methods JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /shipping_methods/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"DELETE Shipping Methods"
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
						"Shipping Methods"
					],
					"operation": [
						"DELETE Shipping Methods"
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
						"Shipping Methods"
					],
					"operation": [
						"DELETE Shipping Methods"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Shipping Method",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"DELETE Shipping Methods"
					]
				}
			}
		},
		{
			"displayName": "GET /shipping_methods/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"GET Shipping Methods"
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
						"Shipping Methods"
					],
					"operation": [
						"GET Shipping Methods"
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
						"Shipping Methods"
					],
					"operation": [
						"GET Shipping Methods"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Shipping Method",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"GET Shipping Methods"
					]
				}
			}
		},
		{
			"displayName": "PUT /shipping_methods/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"PUT Shipping Methods"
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
						"Shipping Methods"
					],
					"operation": [
						"PUT Shipping Methods"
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
						"Shipping Methods"
					],
					"operation": [
						"PUT Shipping Methods"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Shipping Method",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"PUT Shipping Methods"
					]
				}
			}
		},
		{
			"displayName": "Shipping Method",
			"name": "shipping_method",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "shipping_method",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Shipping Methods"
					],
					"operation": [
						"PUT Shipping Methods"
					]
				}
			}
		},
];
