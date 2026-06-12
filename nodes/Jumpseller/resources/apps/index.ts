import type { INodeProperties } from 'n8n-workflow';

export const appsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					]
				}
			},
			"options": [
				{
					"name": "GET Jsapps JSON",
					"value": "GET Jsapps JSON",
					"action": "Retrieve all the Store's JSApps.",
					"description": "Retrieve all the Store's JSApps.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/jsapps.json"
						}
					}
				},
				{
					"name": "POST Jsapps JSON",
					"value": "POST Jsapps JSON",
					"action": "Create a Store JSApp.",
					"description": "Create a Store JSApp.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/jsapps.json"
						}
					}
				},
				{
					"name": "DELETE Jsapps",
					"value": "DELETE Jsapps",
					"action": "Delete an existing JSApp.",
					"description": "Delete an existing JSApp.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/jsapps/{{$parameter[\"code\"]}}.json"
						}
					}
				},
				{
					"name": "GET Jsapps",
					"value": "GET Jsapps",
					"action": "Retrieve a JSApp.",
					"description": "Retrieve a JSApp.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/jsapps/{{$parameter[\"code\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /jsapps.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					],
					"operation": [
						"GET Jsapps JSON"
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
						"Apps"
					],
					"operation": [
						"GET Jsapps JSON"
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
						"Apps"
					],
					"operation": [
						"GET Jsapps JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /jsapps.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					],
					"operation": [
						"POST Jsapps JSON"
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
						"Apps"
					],
					"operation": [
						"POST Jsapps JSON"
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
						"Apps"
					],
					"operation": [
						"POST Jsapps JSON"
					]
				}
			}
		},
		{
			"displayName": "App",
			"name": "app",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "app",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					],
					"operation": [
						"POST Jsapps JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /jsapps/{code}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					],
					"operation": [
						"DELETE Jsapps"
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
						"Apps"
					],
					"operation": [
						"DELETE Jsapps"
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
						"Apps"
					],
					"operation": [
						"DELETE Jsapps"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"required": true,
			"description": "Code of the App",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					],
					"operation": [
						"DELETE Jsapps"
					]
				}
			}
		},
		{
			"displayName": "GET /jsapps/{code}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					],
					"operation": [
						"GET Jsapps"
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
						"Apps"
					],
					"operation": [
						"GET Jsapps"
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
						"Apps"
					],
					"operation": [
						"GET Jsapps"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"required": true,
			"description": "Code of the App",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Apps"
					],
					"operation": [
						"GET Jsapps"
					]
				}
			}
		},
];
