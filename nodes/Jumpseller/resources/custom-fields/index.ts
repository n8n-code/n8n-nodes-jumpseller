import type { INodeProperties } from 'n8n-workflow';

export const customFieldsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					]
				}
			},
			"options": [
				{
					"name": "GET Custom Fields JSON",
					"value": "GET Custom Fields JSON",
					"action": "Retrieve all Store's Custom Fields.",
					"description": "Retrieve all Store's Custom Fields.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/custom_fields.json"
						}
					}
				},
				{
					"name": "POST Custom Fields JSON",
					"value": "POST Custom Fields JSON",
					"action": "Create a new Custom Field.",
					"description": "Create a new Custom Field.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/custom_fields.json"
						}
					}
				},
				{
					"name": "DELETE Custom Fields",
					"value": "DELETE Custom Fields",
					"action": "Delete an existing CustomField.",
					"description": "Delete an existing CustomField.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Custom Fields",
					"value": "GET Custom Fields",
					"action": "Retrieve a single CustomField.",
					"description": "Retrieve a single CustomField.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Custom Fields",
					"value": "PUT Custom Fields",
					"action": "Update a CustomField.",
					"description": "Update a CustomField.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "DELETE Custom Fields Select Options",
					"value": "DELETE Custom Fields Select Options",
					"action": "Delete an existing CustomFieldSelectOption.",
					"description": "Delete an existing CustomFieldSelectOption.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}/select_options/{{$parameter[\"custom_field_select_option_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /custom_fields.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"GET Custom Fields JSON"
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
						"Custom Fields"
					],
					"operation": [
						"GET Custom Fields JSON"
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
						"Custom Fields"
					],
					"operation": [
						"GET Custom Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /custom_fields.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"POST Custom Fields JSON"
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
						"Custom Fields"
					],
					"operation": [
						"POST Custom Fields JSON"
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
						"Custom Fields"
					],
					"operation": [
						"POST Custom Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "Custom Field",
			"name": "custom_field",
			"type": "json",
			"default": "{\n  \"values\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "custom_field",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"POST Custom Fields JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /custom_fields/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields"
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
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields"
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
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomField",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "GET /custom_fields/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"GET Custom Fields"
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
						"Custom Fields"
					],
					"operation": [
						"GET Custom Fields"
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
						"Custom Fields"
					],
					"operation": [
						"GET Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomField",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"GET Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "PUT /custom_fields/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"PUT Custom Fields"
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
						"Custom Fields"
					],
					"operation": [
						"PUT Custom Fields"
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
						"Custom Fields"
					],
					"operation": [
						"PUT Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomField",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"PUT Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "Custom Field",
			"name": "custom_field",
			"type": "json",
			"default": "{\n  \"values\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "custom_field",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"PUT Custom Fields"
					]
				}
			}
		},
		{
			"displayName": "DELETE /custom_fields/{id}/select_options/{custom_field_select_option_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields Select Options"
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
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields Select Options"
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
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields Select Options"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the CustomField",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields Select Options"
					]
				}
			}
		},
		{
			"displayName": "Custom Field Select Option ID",
			"name": "custom_field_select_option_id",
			"required": true,
			"description": "Id of the CustomFieldSelectOption",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Fields"
					],
					"operation": [
						"DELETE Custom Fields Select Options"
					]
				}
			}
		},
];
