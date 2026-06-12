import type { INodeProperties } from 'n8n-workflow';

export const productOptionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					]
				}
			},
			"options": [
				{
					"name": "GET Products Options JSON",
					"value": "GET Products Options JSON",
					"action": "Retrieve all Product Options.",
					"description": "Retrieve all Product Options.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/options.json"
						}
					}
				},
				{
					"name": "POST Products Options JSON",
					"value": "POST Products Options JSON",
					"action": "Create a new Product Option.",
					"description": "Create a new Product Option.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products/{{$parameter[\"id\"]}}/options.json"
						}
					}
				},
				{
					"name": "GET Products Options Count JSON",
					"value": "GET Products Options Count JSON",
					"action": "Count all Product Options.",
					"description": "Count all Product Options.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/options/count.json"
						}
					}
				},
				{
					"name": "DELETE Products Options",
					"value": "DELETE Products Options",
					"action": "Delete a Product Option.",
					"description": "Delete a Product Option.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products Options",
					"value": "GET Products Options",
					"action": "Retrieve a single Product Option.",
					"description": "Retrieve a single Product Option.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Products Options",
					"value": "PUT Products Options",
					"action": "Modify an existing Product Option.",
					"description": "Modify an existing Product Option.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/products/{{$parameter[\"id\"]}}/options/{{$parameter[\"option_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products/{id}/options.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"GET Products Options JSON"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options JSON"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options JSON"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /products/{id}/options.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"POST Products Options JSON"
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
						"Product Options"
					],
					"operation": [
						"POST Products Options JSON"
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
						"Product Options"
					],
					"operation": [
						"POST Products Options JSON"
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
						"Product Options"
					],
					"operation": [
						"POST Products Options JSON"
					]
				}
			}
		},
		{
			"displayName": "Option",
			"name": "option",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "option",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"POST Products Options JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/options/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"GET Products Options Count JSON"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options Count JSON"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options Count JSON"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /products/{id}/options/{option_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"DELETE Products Options"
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
						"Product Options"
					],
					"operation": [
						"DELETE Products Options"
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
						"Product Options"
					],
					"operation": [
						"DELETE Products Options"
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
						"Product Options"
					],
					"operation": [
						"DELETE Products Options"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "Id of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"DELETE Products Options"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/options/{option_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"GET Products Options"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options"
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
						"Product Options"
					],
					"operation": [
						"GET Products Options"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "Id of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"GET Products Options"
					]
				}
			}
		},
		{
			"displayName": "PUT /products/{id}/options/{option_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"PUT Products Options"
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
						"Product Options"
					],
					"operation": [
						"PUT Products Options"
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
						"Product Options"
					],
					"operation": [
						"PUT Products Options"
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
						"Product Options"
					],
					"operation": [
						"PUT Products Options"
					]
				}
			}
		},
		{
			"displayName": "Option ID",
			"name": "option_id",
			"required": true,
			"description": "Id of the Product Option",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"PUT Products Options"
					]
				}
			}
		},
		{
			"displayName": "Option",
			"name": "option",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "option",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Options"
					],
					"operation": [
						"PUT Products Options"
					]
				}
			}
		},
];
