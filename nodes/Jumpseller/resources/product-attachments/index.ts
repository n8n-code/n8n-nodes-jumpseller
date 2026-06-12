import type { INodeProperties } from 'n8n-workflow';

export const productAttachmentsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					]
				}
			},
			"options": [
				{
					"name": "GET Products Attachments JSON",
					"value": "GET Products Attachments JSON",
					"action": "Retrieve all Product Attachments.",
					"description": "Retrieve all Product Attachments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/attachments.json"
						}
					}
				},
				{
					"name": "POST Products Attachments JSON",
					"value": "POST Products Attachments JSON",
					"action": "Create a new Product Attachment.",
					"description": "Create a new Product Attachment.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/products/{{$parameter[\"id\"]}}/attachments.json"
						}
					}
				},
				{
					"name": "GET Products Attachments Count JSON",
					"value": "GET Products Attachments Count JSON",
					"action": "Count all Product Attachments.",
					"description": "Count all Product Attachments.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/attachments/count.json"
						}
					}
				},
				{
					"name": "DELETE Products Attachments",
					"value": "DELETE Products Attachments",
					"action": "Delete a Product Attachment.",
					"description": "Delete a Product Attachment.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/products/{{$parameter[\"id\"]}}/attachments/{{$parameter[\"attachment_id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Products Attachments",
					"value": "GET Products Attachments",
					"action": "Retrieve a single Product Attachment.",
					"description": "Retrieve a single Product Attachment.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/products/{{$parameter[\"id\"]}}/attachments/{{$parameter[\"attachment_id\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /products/{id}/attachments.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments JSON"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments JSON"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments JSON"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /products/{id}/attachments.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"POST Products Attachments JSON"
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
						"Product Attachments"
					],
					"operation": [
						"POST Products Attachments JSON"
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
						"Product Attachments"
					],
					"operation": [
						"POST Products Attachments JSON"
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
						"Product Attachments"
					],
					"operation": [
						"POST Products Attachments JSON"
					]
				}
			}
		},
		{
			"displayName": "Attachment",
			"name": "attachment",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "attachment",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"POST Products Attachments JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/attachments/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments Count JSON"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments Count JSON"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments Count JSON"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments Count JSON"
					]
				}
			}
		},
		{
			"displayName": "DELETE /products/{id}/attachments/{attachment_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"DELETE Products Attachments"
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
						"Product Attachments"
					],
					"operation": [
						"DELETE Products Attachments"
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
						"Product Attachments"
					],
					"operation": [
						"DELETE Products Attachments"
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
						"Product Attachments"
					],
					"operation": [
						"DELETE Products Attachments"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachment_id",
			"required": true,
			"description": "Id of the Product Attachment",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"DELETE Products Attachments"
					]
				}
			}
		},
		{
			"displayName": "GET /products/{id}/attachments/{attachment_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments"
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
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments"
					]
				}
			}
		},
		{
			"displayName": "Attachment ID",
			"name": "attachment_id",
			"required": true,
			"description": "Id of the Product Attachment",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Product Attachments"
					],
					"operation": [
						"GET Products Attachments"
					]
				}
			}
		},
];
