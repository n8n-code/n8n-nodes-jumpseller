import type { INodeProperties } from 'n8n-workflow';

export const productVariantsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					]
				}
			},
			"options": [
				{
					"name": "GET Products Variants JSON",
					"value": "GET Products Variants JSON",
					"action": "Retrieve all Product Variants.",
					"description": "Retrieve all Product Variants.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/variants.json"
						}
					}
				},
				{
					"name": "POST Products Variants JSON",
					"value": "POST Products Variants JSON",
					"action": "Create a new Product Variant.",
					"description": "Create a new Product Variant.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products/{{$parameter[\"id\"]}}/variants.json"
						}
					}
				},
				{
					"name": "GET Products Variants Count JSON",
					"value": "GET Products Variants Count JSON",
					"action": "Count all Product Variants.",
					"description": "Count all Product Variants.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/variants/count.json"
						}
					}
				},
				{
					"name": "GET Products Variants",
					"value": "GET Products Variants",
					"action": "Retrieve a single Product Variant.",
					"description": "Retrieve a single Product Variant.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/variants/{{$parameter[\"variant_id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Products Variants",
					"value": "PUT Products Variants",
					"action": "Modify an existing Product Variant.",
					"description": "Modify an existing Product Variant.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/products/{{$parameter[\"id\"]}}/variants/{{$parameter[\"variant_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products/{id}/variants.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"GET Products Variants JSON"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants JSON"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants JSON"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /products/{id}/variants.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"POST Products Variants JSON"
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
						"Product Variants"
					],
					"operation": [
						"POST Products Variants JSON"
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
						"Product Variants"
					],
					"operation": [
						"POST Products Variants JSON"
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
						"Product Variants"
					],
					"operation": [
						"POST Products Variants JSON"
					]
				}
			}
		},
		{
			"displayName": "Variant",
			"name": "variant",
			"type": "json",
			"default": "{\n  \"options\": [\n    {}\n  ],\n  \"stock\": 100\n}",
			"routing": {
				"send": {
					"property": "variant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"POST Products Variants JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/variants/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"GET Products Variants Count JSON"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants Count JSON"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants Count JSON"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants Count JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/variants/{variant_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"GET Products Variants"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants"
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
						"Product Variants"
					],
					"operation": [
						"GET Products Variants"
					]
				}
			}
		},
		{
			"displayName": "Variant ID",
			"name": "variant_id",
			"required": true,
			"description": "Id of the Product Variant",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"GET Products Variants"
					]
				}
			}
		},
		{
			"displayName": "PUT /products/{id}/variants/{variant_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"PUT Products Variants"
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
						"Product Variants"
					],
					"operation": [
						"PUT Products Variants"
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
						"Product Variants"
					],
					"operation": [
						"PUT Products Variants"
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
						"Product Variants"
					],
					"operation": [
						"PUT Products Variants"
					]
				}
			}
		},
		{
			"displayName": "Variant ID",
			"name": "variant_id",
			"required": true,
			"description": "Id of the Product Variant",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"PUT Products Variants"
					]
				}
			}
		},
		{
			"displayName": "Variant",
			"name": "variant",
			"type": "json",
			"default": "{\n  \"options\": [\n    {}\n  ],\n  \"stock\": 100\n}",
			"routing": {
				"send": {
					"property": "variant",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Variants"
					],
					"operation": [
						"PUT Products Variants"
					]
				}
			}
		},
];
