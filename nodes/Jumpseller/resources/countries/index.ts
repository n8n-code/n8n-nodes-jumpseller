import type { INodeProperties } from 'n8n-workflow';

export const countriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					]
				}
			},
			"options": [
				{
					"name": "GET Countries JSON",
					"value": "GET Countries JSON",
					"action": "Retrieve all Countries.",
					"description": "Retrieve all Countries.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/countries.json"
						}
					}
				},
				{
					"name": "GET Countries",
					"value": "GET Countries",
					"action": "Retrieve a single Country information.",
					"description": "Retrieve a single Country information.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/countries/{{$parameter[\"country_code\"]}}.json"
						}
					}
				},
				{
					"name": "GET Countries Regions JSON",
					"value": "GET Countries Regions JSON",
					"action": "Retrieve all Regions from a single Country.",
					"description": "Retrieve all Regions from a single Country.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/countries/{{$parameter[\"country_code\"]}}/regions.json"
						}
					}
				},
				{
					"name": "GET Countries Regions",
					"value": "GET Countries Regions",
					"action": "Retrieve a single Region information object.",
					"description": "Retrieve a single Region information object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/countries/{{$parameter[\"country_code\"]}}/regions/{{$parameter[\"region_code\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /countries.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries JSON"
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
						"Countries"
					],
					"operation": [
						"GET Countries JSON"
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
						"Countries"
					],
					"operation": [
						"GET Countries JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /countries/{country_code}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries"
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
						"Countries"
					],
					"operation": [
						"GET Countries"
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
						"Countries"
					],
					"operation": [
						"GET Countries"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "country_code",
			"required": true,
			"description": "ISO3166 Country Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries"
					]
				}
			}
		},
		{
			"displayName": "GET /countries/{country_code}/regions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries Regions JSON"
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
						"Countries"
					],
					"operation": [
						"GET Countries Regions JSON"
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
						"Countries"
					],
					"operation": [
						"GET Countries Regions JSON"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "country_code",
			"required": true,
			"description": "ISO3166 Country Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries Regions JSON"
					]
				}
			}
		},
		{
			"displayName": "GET /countries/{country_code}/regions/{region_code}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries Regions"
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
						"Countries"
					],
					"operation": [
						"GET Countries Regions"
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
						"Countries"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
		{
			"displayName": "Country Code",
			"name": "country_code",
			"required": true,
			"description": "ISO3166 Country Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
		{
			"displayName": "Region Code",
			"name": "region_code",
			"required": true,
			"description": "Region Code",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Countries"
					],
					"operation": [
						"GET Countries Regions"
					]
				}
			}
		},
];
