import type { INodeProperties } from 'n8n-workflow';

export const pagesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					]
				}
			},
			"options": [
				{
					"name": "GET Pages JSON",
					"value": "GET Pages JSON",
					"action": "Retrieve all Pages.",
					"description": "Retrieve all Pages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pages.json"
						}
					}
				},
				{
					"name": "POST Pages JSON",
					"value": "POST Pages JSON",
					"action": "Create a new Page.",
					"description": "Create a new Page.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/pages.json"
						}
					}
				},
				{
					"name": "GET Pages Count JSON",
					"value": "GET Pages Count JSON",
					"action": "Count all Pages.",
					"description": "Count all Pages.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pages/count.json"
						}
					}
				},
				{
					"name": "DELETE Pages",
					"value": "DELETE Pages",
					"action": "Delete an existing Page.",
					"description": "Delete an existing Page.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/pages/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Pages",
					"value": "GET Pages",
					"action": "Retrieve a single Page by id.",
					"description": "Retrieve a single Page by id.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pages/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Pages",
					"value": "PUT Pages",
					"action": "Update a Page.",
					"description": "Update a Page.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/pages/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /pages.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"GET Pages JSON"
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
						"Pages"
					],
					"operation": [
						"GET Pages JSON"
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
						"Pages"
					],
					"operation": [
						"GET Pages JSON"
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
						"Pages"
					],
					"operation": [
						"GET Pages JSON"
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
						"Pages"
					],
					"operation": [
						"GET Pages JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /pages.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"POST Pages JSON"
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
						"Pages"
					],
					"operation": [
						"POST Pages JSON"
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
						"Pages"
					],
					"operation": [
						"POST Pages JSON"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"type": "json",
			"default": "{\n  \"categories\": [\n    {}\n  ],\n  \"image\": {}\n}",
			"routing": {
				"send": {
					"property": "page",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"POST Pages JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /pages/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"GET Pages Count JSON"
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
						"Pages"
					],
					"operation": [
						"GET Pages Count JSON"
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
						"Pages"
					],
					"operation": [
						"GET Pages Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /pages/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"DELETE Pages"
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
						"Pages"
					],
					"operation": [
						"DELETE Pages"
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
						"Pages"
					],
					"operation": [
						"DELETE Pages"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Page",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"DELETE Pages"
					]
				}
			}
		},
		{
			"displayName": "GET /pages/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"GET Pages"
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
						"Pages"
					],
					"operation": [
						"GET Pages"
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
						"Pages"
					],
					"operation": [
						"GET Pages"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Page",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"GET Pages"
					]
				}
			}
		},
		{
			"displayName": "PUT /pages/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"PUT Pages"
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
						"Pages"
					],
					"operation": [
						"PUT Pages"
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
						"Pages"
					],
					"operation": [
						"PUT Pages"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Page",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"PUT Pages"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"type": "json",
			"default": "{\n  \"categories\": [\n    {}\n  ],\n  \"image\": {}\n}",
			"routing": {
				"send": {
					"property": "page",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Pages"
					],
					"operation": [
						"PUT Pages"
					]
				}
			}
		},
];
