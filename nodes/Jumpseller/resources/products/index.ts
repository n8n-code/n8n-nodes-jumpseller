import type { INodeProperties } from 'n8n-workflow';

export const productsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					]
				}
			},
			"options": [
				{
					"name": "GET Products JSON",
					"value": "GET Products JSON",
					"action": "Retrieve all Products.",
					"description": "Retrieve all Products.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products.json"
						}
					}
				},
				{
					"name": "POST Products JSON",
					"value": "POST Products JSON",
					"action": "Create a new Product.",
					"description": "Create a new Product.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products.json"
						}
					}
				},
				{
					"name": "GET Products After",
					"value": "GET Products After",
					"action": "Retrieves Products after the given id.",
					"description": "Retrieves Products after the given id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/after/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products Category",
					"value": "GET Products Category",
					"action": "Retrieve Products filtered by category.",
					"description": "Retrieve Products filtered by category.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/category/{{$parameter[\"category_id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products Category Count JSON",
					"value": "GET Products Category Count JSON",
					"action": "Count Products filtered by category.",
					"description": "Count Products filtered by category.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/category/{{$parameter[\"category_id\"]}}/count.json"
						}
					}
				},
				{
					"name": "GET Products Count JSON",
					"value": "GET Products Count JSON",
					"action": "Count all Products.",
					"description": "Count all Products.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/count.json"
						}
					}
				},
				{
					"name": "GET Products Search JSON",
					"value": "GET Products Search JSON",
					"action": "Retrieve a Product List from a query.",
					"description": "Endpoint example: \n\n```text\nhttps://api.jumpseller.com/v1/products/search.json?login=XXXXXX&authtoken=XXXXX&query=test&fields=name,description \n```",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/search.json"
						}
					}
				},
				{
					"name": "GET Products Status",
					"value": "GET Products Status",
					"action": "Retrieve Products filtered by status.",
					"description": "Retrieve Products filtered by status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/status/{{$parameter[\"status\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products Status Count JSON",
					"value": "GET Products Status Count JSON",
					"action": "Count Products filtered by status.",
					"description": "Count Products filtered by status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/status/{{$parameter[\"status\"]}}/count.json"
						}
					}
				},
				{
					"name": "DELETE Products",
					"value": "DELETE Products",
					"action": "Delete an existing Product.",
					"description": "Delete an existing Product.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/products/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products",
					"value": "GET Products",
					"action": "Retrieve a single Product.",
					"description": "Retrieve a single Product.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Products",
					"value": "PUT Products",
					"action": "Modify an existing Product.",
					"description": "Modify an existing Product.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/products/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products JSON"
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
						"Products"
					],
					"operation": [
						"GET Products JSON"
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
						"Products"
					],
					"operation": [
						"GET Products JSON"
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
						"Products"
					],
					"operation": [
						"GET Products JSON"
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
						"Products"
					],
					"operation": [
						"GET Products JSON"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /products.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"POST Products JSON"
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
						"Products"
					],
					"operation": [
						"POST Products JSON"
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
						"Products"
					],
					"operation": [
						"POST Products JSON"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"POST Products JSON"
					]
				}
			}
		},
		{
			"displayName": "Product",
			"name": "product",
			"type": "json",
			"default": "{\n  \"categories\": [\n    {}\n  ],\n  \"featured\": false,\n  \"package_format\": \"box\",\n  \"shipping_required\": true,\n  \"status\": \"available\",\n  \"stock\": 100,\n  \"weight\": 1\n}",
			"routing": {
				"send": {
					"property": "product",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"POST Products JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/after/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products After"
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
						"Products"
					],
					"operation": [
						"GET Products After"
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
						"Products"
					],
					"operation": [
						"GET Products After"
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
						"Products"
					],
					"operation": [
						"GET Products After"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products After"
					]
				}
			}
		},
		{
			"displayName": "GET /products/category/{category_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Category"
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
						"Products"
					],
					"operation": [
						"GET Products Category"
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
						"Products"
					],
					"operation": [
						"GET Products Category"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Category"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "category_id",
			"required": true,
			"description": "Category ID of the Product used as filter",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Category"
					]
				}
			}
		},
		{
			"displayName": "GET /products/category/{category_id}/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Category Count JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Category Count JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Category Count JSON"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Category Count JSON"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "category_id",
			"required": true,
			"description": "Category ID of the Product used as filter",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Category Count JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Count JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Count JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Count JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/search.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Search JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Search JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Search JSON"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Search JSON"
					]
				}
			}
		},
		{
			"displayName": "Query",
			"name": "query",
			"required": true,
			"description": "Text to query for the Product",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "query",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Search JSON"
					]
				}
			}
		},
		{
			"displayName": "Fields",
			"name": "fields",
			"description": "Comma separated values of the fields to query for the Product",
			"default": "sku",
			"type": "options",
			"options": [
				{
					"name": "Sku",
					"value": "sku"
				},
				{
					"name": "Barcode",
					"value": "barcode"
				},
				{
					"name": "Brand",
					"value": "brand"
				},
				{
					"name": "Name",
					"value": "name"
				},
				{
					"name": "Description",
					"value": "description"
				},
				{
					"name": "Variants",
					"value": "variants"
				},
				{
					"name": "Option Name",
					"value": "option_name"
				},
				{
					"name": "Custom Fields",
					"value": "custom_fields"
				},
				{
					"name": "Custom Fields Selects",
					"value": "custom_fields_selects"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "fields",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Search JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/status/{status}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Status"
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
						"Products"
					],
					"operation": [
						"GET Products Status"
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
						"Products"
					],
					"operation": [
						"GET Products Status"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Status"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"required": true,
			"description": "Status of the Product used as filter",
			"default": "available",
			"type": "options",
			"options": [
				{
					"name": "Available",
					"value": "available"
				},
				{
					"name": "Not Available",
					"value": "not-available"
				},
				{
					"name": "Disabled",
					"value": "disabled"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Status"
					]
				}
			}
		},
		{
			"displayName": "GET /products/status/{status}/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Status Count JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Status Count JSON"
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
						"Products"
					],
					"operation": [
						"GET Products Status Count JSON"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Status Count JSON"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"required": true,
			"description": "Status of the Product used as filter",
			"default": "available",
			"type": "options",
			"options": [
				{
					"name": "Available",
					"value": "available"
				},
				{
					"name": "Not Available",
					"value": "not-available"
				},
				{
					"name": "Disabled",
					"value": "disabled"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products Status Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /products/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"DELETE Products"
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
						"Products"
					],
					"operation": [
						"DELETE Products"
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
						"Products"
					],
					"operation": [
						"DELETE Products"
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
						"Products"
					],
					"operation": [
						"DELETE Products"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products"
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
						"Products"
					],
					"operation": [
						"GET Products"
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
						"Products"
					],
					"operation": [
						"GET Products"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"GET Products"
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
						"Products"
					],
					"operation": [
						"GET Products"
					]
				}
			}
		},
		{
			"displayName": "PUT /products/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"PUT Products"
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
						"Products"
					],
					"operation": [
						"PUT Products"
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
						"Products"
					],
					"operation": [
						"PUT Products"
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
						"Products"
					],
					"operation": [
						"PUT Products"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "Locale code of the translation",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "locale",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"PUT Products"
					]
				}
			}
		},
		{
			"displayName": "Product",
			"name": "product",
			"type": "json",
			"default": "{\n  \"categories\": [\n    {}\n  ],\n  \"featured\": false,\n  \"package_format\": \"box\",\n  \"shipping_required\": true,\n  \"status\": \"available\",\n  \"stock\": 100,\n  \"weight\": 1\n}",
			"routing": {
				"send": {
					"property": "product",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Products"
					],
					"operation": [
						"PUT Products"
					]
				}
			}
		},
];
