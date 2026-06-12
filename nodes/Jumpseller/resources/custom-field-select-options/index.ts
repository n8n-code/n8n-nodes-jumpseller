import type { INodeProperties } from 'n8n-workflow';

export const customFieldSelectOptionsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					]
				}
			},
			"options": [
				{
					"name": "GET Custom Fields Select Options JSON",
					"value": "GET Custom Fields Select Options JSON",
					"action": "Retrieve all Store's Custom Fields.",
					"description": "Retrieve all Store's Custom Fields.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}/select_options.json"
						}
					}
				},
				{
					"name": "POST Custom Fields Select Options JSON",
					"value": "POST Custom Fields Select Options JSON",
					"action": "Create a new Custom Field Select Option.",
					"description": "Create a new Custom Field Select Option.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}/select_options.json"
						}
					}
				},
				{
					"name": "GET Custom Fields Select Options",
					"value": "GET Custom Fields Select Options",
					"action": "Retrieve a single SelectOption from a CustomField.",
					"description": "Retrieve a single SelectOption from a CustomField.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}/select_options/{{$parameter[\"custom_field_select_option_id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Custom Fields Select Options",
					"value": "PUT Custom Fields Select Options",
					"action": "Update a SelectOption from a CustomField.",
					"description": "Update a SelectOption from a CustomField.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/custom_fields/{{$parameter[\"id\"]}}/select_options/{{$parameter[\"custom_field_select_option_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /custom_fields/{id}/select_options.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options JSON"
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
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options JSON"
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
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options JSON"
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
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /custom_fields/{id}/select_options.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					],
					"operation": [
						"POST Custom Fields Select Options JSON"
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
						"Custom Field Select Options"
					],
					"operation": [
						"POST Custom Fields Select Options JSON"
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
						"Custom Field Select Options"
					],
					"operation": [
						"POST Custom Fields Select Options JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Automatically added",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					],
					"operation": [
						"POST Custom Fields Select Options JSON"
					]
				}
			}
		},
		{
			"displayName": "Custom Field Select Option",
			"name": "custom_field_select_option",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_field_select_option",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					],
					"operation": [
						"POST Custom Fields Select Options JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /custom_fields/{id}/select_options/{custom_field_select_option_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"GET Custom Fields Select Options"
					]
				}
			}
		},
		{
			"displayName": "PUT /custom_fields/{id}/select_options/{custom_field_select_option_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					],
					"operation": [
						"PUT Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"PUT Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"PUT Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"PUT Custom Fields Select Options"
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
						"Custom Field Select Options"
					],
					"operation": [
						"PUT Custom Fields Select Options"
					]
				}
			}
		},
		{
			"displayName": "Custom Field Select Option",
			"name": "custom_field_select_option",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "custom_field_select_option",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Custom Field Select Options"
					],
					"operation": [
						"PUT Custom Fields Select Options"
					]
				}
			}
		},
];
