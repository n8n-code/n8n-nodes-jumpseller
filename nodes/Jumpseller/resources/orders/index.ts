import type { INodeProperties } from 'n8n-workflow';

export const ordersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					]
				}
			},
			"options": [
				{
					"name": "GET Orders JSON",
					"value": "GET Orders JSON",
					"action": "Retrieve all Orders.",
					"description": "Retrieve all Orders.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders.json"
						}
					}
				},
				{
					"name": "POST Orders JSON",
					"value": "POST Orders JSON",
					"action": "Create a new Order.",
					"description": "Orders created externally keep the given order product's values (bypassing internal promotion or product amounts).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders.json"
						}
					}
				},
				{
					"name": "GET Orders After",
					"value": "GET Orders After",
					"action": "Retrieve orders filtered by Order Id.",
					"description": "For example the GET /orders/after/5000 will return Order 5001, 5002, 5003, etc.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/after/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Orders Count JSON",
					"value": "GET Orders Count JSON",
					"action": "Count all Orders.",
					"description": "Count all Orders.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/count.json"
						}
					}
				},
				{
					"name": "GET Orders Status",
					"value": "GET Orders Status",
					"action": "Retrieve orders filtered by status.",
					"description": "Retrieve orders filtered by status.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/status/{{$parameter[\"status\"]}}.json"
						}
					}
				},
				{
					"name": "GET Orders",
					"value": "GET Orders",
					"action": "Retrieve a single Order.",
					"description": "Retrieve a single Order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "PUT Orders",
					"value": "PUT Orders",
					"action": "Modify an existing Order.",
					"description": "Only `status`, `shipment_status`, `tracking_number`, `tracking_company`, `tracking_url`, `additional_information` and `additional_fields` are available for update. An email is send if `shipment_status` changes.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/orders/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "GET Orders History JSON",
					"value": "GET Orders History JSON",
					"action": "Retrieve all Order History.",
					"description": "Retrieve all Order History.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/orders/{{$parameter[\"id\"]}}/history.json"
						}
					}
				},
				{
					"name": "POST Orders History JSON",
					"value": "POST Orders History JSON",
					"action": "Create a new Order History Entry.",
					"description": "Create a new Order History Entry.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/orders/{{$parameter[\"id\"]}}/history.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /orders.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /orders.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"POST Orders JSON"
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
						"Orders"
					],
					"operation": [
						"POST Orders JSON"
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
						"Orders"
					],
					"operation": [
						"POST Orders JSON"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"type": "string",
			"default": {
				"customer": {
					"billing_address": {},
					"shipping_address": {}
				},
				"products": [
					{}
				]
			},
			"routing": {
				"send": {
					"property": "order",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"POST Orders JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/after/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders After"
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
						"Orders"
					],
					"operation": [
						"GET Orders After"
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
						"Orders"
					],
					"operation": [
						"GET Orders After"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Order",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders After"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/count.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders Count JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders Count JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders Count JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/status/{status}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders Status"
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
						"Orders"
					],
					"operation": [
						"GET Orders Status"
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
						"Orders"
					],
					"operation": [
						"GET Orders Status"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"required": true,
			"description": "Status of the Order used as filter",
			"default": "Abandoned",
			"type": "options",
			"options": [
				{
					"name": "Abandoned",
					"value": "Abandoned"
				},
				{
					"name": "Canceled",
					"value": "Canceled"
				},
				{
					"name": "Pending Payment",
					"value": "Pending Payment"
				},
				{
					"name": "Paid",
					"value": "Paid"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders Status"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders"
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
						"Orders"
					],
					"operation": [
						"GET Orders"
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
						"Orders"
					],
					"operation": [
						"GET Orders"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Order",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders"
					]
				}
			}
		},
		{
			"displayName": "PUT /orders/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"PUT Orders"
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
						"Orders"
					],
					"operation": [
						"PUT Orders"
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
						"Orders"
					],
					"operation": [
						"PUT Orders"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Order",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"PUT Orders"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"type": "string",
			"default": {
				"additional_fields": [
					{}
				]
			},
			"routing": {
				"send": {
					"property": "order",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"PUT Orders"
					]
				}
			}
		},
		{
			"displayName": "GET /orders/{id}/history.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders History JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders History JSON"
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
						"Orders"
					],
					"operation": [
						"GET Orders History JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the Order",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"GET Orders History JSON"
					]
				}
			}
		},
		{
			"displayName": "POST /orders/{id}/history.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"POST Orders History JSON"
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
						"Orders"
					],
					"operation": [
						"POST Orders History JSON"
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
						"Orders"
					],
					"operation": [
						"POST Orders History JSON"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Id of the OrderHistory",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"POST Orders History JSON"
					]
				}
			}
		},
		{
			"displayName": "Order History",
			"name": "order_history",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "order_history",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Orders"
					],
					"operation": [
						"POST Orders History JSON"
					]
				}
			}
		},
];
