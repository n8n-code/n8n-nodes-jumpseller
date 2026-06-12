import type { INodeProperties } from 'n8n-workflow';

export const partnersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					]
				}
			},
			"options": [
				{
					"name": "GET Partners Stores JSON",
					"value": "GET Partners Stores JSON",
					"action": "Retrieve statistics.",
					"description": "Retrieve statistics.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/partners/stores.json"
						}
					}
				},
				{
					"name": "GET Store Check Status JSON",
					"value": "GET Store Check Status JSON",
					"action": "Retrive store creation status.",
					"description": "Retrive store creation status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/store/check_status.json"
						}
					}
				},
				{
					"name": "POST Store Create JSON",
					"value": "POST Store Create JSON",
					"action": "Create a Partnered Store",
					"description": "Create a Partnered Store",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/store/create.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /partners/stores.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Partners Stores JSON"
					]
				}
			}
		},
		{
			"displayName": "Partner Code",
			"name": "partner_code",
			"required": true,
			"description": "Partner code.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "partner_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Partners Stores JSON"
					]
				}
			}
		},
		{
			"displayName": "Auth Token",
			"name": "auth_token",
			"required": true,
			"description": "Partner authentication token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "auth_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Partners Stores JSON"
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
						"Partners"
					],
					"operation": [
						"GET Partners Stores JSON"
					]
				}
			}
		},
		{
			"displayName": "From",
			"name": "from",
			"required": true,
			"description": "Statistics start date. Should be in format 'Y-m-d'.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "from",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Partners Stores JSON"
					]
				}
			}
		},
		{
			"displayName": "To",
			"name": "to",
			"required": true,
			"description": "Statistics end date. Should be in format 'Y-m-d'.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "to",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Partners Stores JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /store/check_status.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Store Check Status JSON"
					]
				}
			}
		},
		{
			"displayName": "Partner Code",
			"name": "partner_code",
			"required": true,
			"description": "Partner code.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "partner_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Store Check Status JSON"
					]
				}
			}
		},
		{
			"displayName": "Auth Token",
			"name": "auth_token",
			"required": true,
			"description": "Partner authentication token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "auth_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Store Check Status JSON"
					]
				}
			}
		},
		{
			"displayName": "Store Code",
			"name": "store_code",
			"required": true,
			"description": "Store Code",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "store_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"GET Store Check Status JSON"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"description": "ISO 3166-2 code of the language used in the response messages.",
			"default": "en",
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
						"Partners"
					],
					"operation": [
						"GET Store Check Status JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /store/create.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Partner Code",
			"name": "partner_code",
			"required": true,
			"description": "Partner code.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "partner_code",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Auth Token",
			"name": "auth_token",
			"required": true,
			"description": "Partner authentication token.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "auth_token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Aff",
			"name": "aff",
			"type": "string",
			"default": "",
			"description": "Partner code.",
			"routing": {
				"send": {
					"property": "aff",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "New Store administrator email.",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Locale",
			"name": "locale",
			"type": "string",
			"default": "en",
			"description": "ISO3166-2 code for the store langauge.",
			"routing": {
				"send": {
					"property": "locale",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"description": "New Store administrator password.",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Plan Name",
			"name": "plan_name",
			"type": "options",
			"default": "pro",
			"description": "New Store plan name.",
			"options": [
				{
					"name": "Pro",
					"value": "pro"
				},
				{
					"name": "Plus",
					"value": "plus"
				},
				{
					"name": "Premium",
					"value": "premium"
				}
			],
			"routing": {
				"send": {
					"property": "plan_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Reject Duplicates",
			"name": "reject_duplicates",
			"type": "boolean",
			"default": false,
			"description": "Indicates whether the request should fail if the Store name provided is already in use.",
			"routing": {
				"send": {
					"property": "reject_duplicates",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
		{
			"displayName": "Store Name",
			"name": "store_name",
			"type": "string",
			"default": "",
			"description": "New Store name.",
			"routing": {
				"send": {
					"property": "store_name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Partners"
					],
					"operation": [
						"POST Store Create JSON"
					]
				}
			}
		},
];
