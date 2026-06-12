import type { INodeProperties } from 'n8n-workflow';

export const productDigitalProductsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					]
				}
			},
			"options": [
				{
					"name": "GET Products Digital Products JSON",
					"value": "GET Products Digital Products JSON",
					"action": "Retrieve all Product DigitalProducts.",
					"description": "Retrieve all Product DigitalProducts.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/digital_products.json"
						}
					}
				},
				{
					"name": "POST Products Digital Products JSON",
					"value": "POST Products Digital Products JSON",
					"action": "Create a new Product DigitalProduct.",
					"description": "Create a new Product DigitalProduct.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products/{{$parameter[\"id\"]}}/digital_products.json"
						}
					}
				},
				{
					"name": "GET Products Digital Products Count JSON",
					"value": "GET Products Digital Products Count JSON",
					"action": "Count all Product DigitalProducts.",
					"description": "Count all Product DigitalProducts.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/digital_products/count.json"
						}
					}
				},
				{
					"name": "DELETE Products Digital Products",
					"value": "DELETE Products Digital Products",
					"action": "Delete a Product DigitalProduct.",
					"description": "Delete a Product DigitalProduct.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/products/{{$parameter[\"id\"]}}/digital_products/{{$parameter[\"digital_product_id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products Digital Products",
					"value": "GET Products Digital Products",
					"action": "Retrieve a single Product DigitalProduct.",
					"description": "Retrieve a single Product DigitalProduct.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/digital_products/{{$parameter[\"digital_product_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products/{id}/digital_products.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /products/{id}/digital_products.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"POST Products Digital Products JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"POST Products Digital Products JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"POST Products Digital Products JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"POST Products Digital Products JSON"
					]
				}
			}
		},
		{
			"displayName": "Digital Product",
			"name": "digital_product",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "digital_product",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"POST Products Digital Products JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/digital_products/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products Count JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products Count JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products Count JSON"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /products/{id}/digital_products/{digital_product_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"DELETE Products Digital Products"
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
						"Product Digital Products"
					],
					"operation": [
						"DELETE Products Digital Products"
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
						"Product Digital Products"
					],
					"operation": [
						"DELETE Products Digital Products"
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
						"Product Digital Products"
					],
					"operation": [
						"DELETE Products Digital Products"
					]
				}
			}
		},
		{
			"displayName": "Digital Product ID",
			"name": "digital_product_id",
			"required": true,
			"description": "Id of the Product DigitalProduct",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"DELETE Products Digital Products"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/digital_products/{digital_product_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products"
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
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products"
					]
				}
			}
		},
		{
			"displayName": "Digital Product ID",
			"name": "digital_product_id",
			"required": true,
			"description": "Id of the Product DigitalProduct",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Digital Products"
					],
					"operation": [
						"GET Products Digital Products"
					]
				}
			}
		},
];
