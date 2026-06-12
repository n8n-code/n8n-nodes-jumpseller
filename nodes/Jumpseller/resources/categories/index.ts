import type { INodeProperties } from 'n8n-workflow';

export const categoriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					]
				}
			},
			"options": [
				{
					"name": "GET Categories JSON",
					"value": "GET Categories JSON",
					"action": "Retrieve all Categories.",
					"description": "Retrieve all Categories.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories.json"
						}
					}
				},
				{
					"name": "POST Categories JSON",
					"value": "POST Categories JSON",
					"action": "Create a new Category.",
					"description": "Category's permalink is automatically generated from the given category's name.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/categories.json"
						}
					}
				},
				{
					"name": "GET Categories Count JSON",
					"value": "GET Categories Count JSON",
					"action": "Count all Categories.",
					"description": "Count all Categories.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories/count.json"
						}
					}
				},
				{
					"name": "DELETE Categories",
					"value": "DELETE Categories",
					"action": "Delete an existing Category.",
					"description": "Delete an existing Category.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/categories/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Categories",
					"value": "GET Categories",
					"action": "Retrieve a single Category.",
					"description": "Retrieve a single Category.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Categories",
					"value": "PUT Categories",
					"action": "Modify an existing Category.",
					"description": "Modify an existing Category.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/categories/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /categories.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories JSON"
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
						"Categories"
					],
					"operation": [
						"GET Categories JSON"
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
						"Categories"
					],
					"operation": [
						"GET Categories JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /categories.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"POST Categories JSON"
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
						"Categories"
					],
					"operation": [
						"POST Categories JSON"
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
						"Categories"
					],
					"operation": [
						"POST Categories JSON"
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
						"Categories"
					],
					"operation": [
						"POST Categories JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /categories/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories Count JSON"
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
						"Categories"
					],
					"operation": [
						"GET Categories Count JSON"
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
						"Categories"
					],
					"operation": [
						"GET Categories Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /categories/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"DELETE Categories"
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
						"Categories"
					],
					"operation": [
						"DELETE Categories"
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
						"Categories"
					],
					"operation": [
						"DELETE Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Category",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"DELETE Categories"
					]
				}
			}
		},
		{
			"displayName": "GET /categories/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories"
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
						"Categories"
					],
					"operation": [
						"GET Categories"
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
						"Categories"
					],
					"operation": [
						"GET Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Category",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"GET Categories"
					]
				}
			}
		},
		{
			"displayName": "PUT /categories/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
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
						"Categories"
					],
					"operation": [
						"PUT Categories"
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
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Category",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"PUT Categories"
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
						"Categories"
					],
					"operation": [
						"PUT Categories"
					]
				}
			}
		},
];
