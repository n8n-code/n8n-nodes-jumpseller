import type { INodeProperties } from 'n8n-workflow';

export const hooksDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					]
				}
			},
			"options": [
				{
					"name": "GET Hooks JSON",
					"value": "GET Hooks JSON",
					"action": "Retrieve all Hooks.",
					"description": "Retrieve all Hooks.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/hooks.json"
						}
					}
				},
				{
					"name": "POST Hooks JSON",
					"value": "POST Hooks JSON",
					"action": "Create a new Hook.",
					"description": "Create a new Hook.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/hooks.json"
						}
					}
				},
				{
					"name": "DELETE Hooks",
					"value": "DELETE Hooks",
					"action": "Delete an existing Hook.",
					"description": "Delete an existing Hook.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/hooks/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Hooks",
					"value": "GET Hooks",
					"action": "Retrieve a single Hook.",
					"description": "Retrieve a single Hook.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/hooks/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Hooks",
					"value": "PUT Hooks",
					"action": "Update a Hook.",
					"description": "Update a Hook.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/hooks/{{$parameter[\"id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /hooks.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"GET Hooks JSON"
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
						"Hooks"
					],
					"operation": [
						"GET Hooks JSON"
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
						"Hooks"
					],
					"operation": [
						"GET Hooks JSON"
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
						"Hooks"
					],
					"operation": [
						"GET Hooks JSON"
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
						"Hooks"
					],
					"operation": [
						"GET Hooks JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /hooks.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"POST Hooks JSON"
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
						"Hooks"
					],
					"operation": [
						"POST Hooks JSON"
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
						"Hooks"
					],
					"operation": [
						"POST Hooks JSON"
					]
				}
			}
		},
		{
			"displayName": "Hook",
			"name": "hook",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "hook",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"POST Hooks JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /hooks/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"DELETE Hooks"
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
						"Hooks"
					],
					"operation": [
						"DELETE Hooks"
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
						"Hooks"
					],
					"operation": [
						"DELETE Hooks"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Hook",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"DELETE Hooks"
					]
				}
			}
		},
		{
			"displayName": "GET /hooks/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"GET Hooks"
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
						"Hooks"
					],
					"operation": [
						"GET Hooks"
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
						"Hooks"
					],
					"operation": [
						"GET Hooks"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Hook",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"GET Hooks"
					]
				}
			}
		},
		{
			"displayName": "PUT /hooks/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"PUT Hooks"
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
						"Hooks"
					],
					"operation": [
						"PUT Hooks"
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
						"Hooks"
					],
					"operation": [
						"PUT Hooks"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Hook",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"PUT Hooks"
					]
				}
			}
		},
		{
			"displayName": "Hook",
			"name": "hook",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "hook",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Hooks"
					],
					"operation": [
						"PUT Hooks"
					]
				}
			}
		},
];
