import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Apply Yara Rules",
					"value": "Apply Yara Rules",
					"action": "Apply Yara Rules",
					"description": "apply given YARA rules to the given executable. (upto 10 rules)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/apply-yara-rules"
						}
					}
				},
				{
					"name": "Clean",
					"value": "Clean",
					"action": "Clean",
					"description": "clean up the uploaded files",
					"routing": {
						"request": {
							"method": "HEAD",
							"url": "=/clean"
						}
					}
				},
				{
					"name": "Emulation Output",
					"value": "Emulation Output",
					"action": "Emulation Output",
					"description": "try to get the emulation output after unpacking the file",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/emulation-output"
						}
					}
				},
				{
					"name": "Generate Partial Yara Rule",
					"value": "Generate Partial Yara Rule",
					"action": "Generate Partial Yara Rule",
					"description": "generate partial YARA rules for give executable. (Rule without the condition section)",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/generate-partial-yara-rules"
						}
					}
				},
				{
					"name": "Unpack",
					"value": "Unpack",
					"action": "Unpack",
					"description": "try to unpack the given file",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/unpack"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /apply-yara-rules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Yara Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /apply-yara-rules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Apply Yara Rules"
					]
				}
			}
		},
		{
			"displayName": "HEAD /clean",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Clean"
					]
				}
			}
		},
		{
			"displayName": "POST /emulation-output",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Emulation Output"
					]
				}
			}
		},
		{
			"displayName": "POST /emulation-output<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Emulation Output"
					]
				}
			}
		},
		{
			"displayName": "POST /generate-partial-yara-rules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Partial Yara Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /generate-partial-yara-rules<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Partial Yara Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /unpack",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unpack"
					]
				}
			}
		},
		{
			"displayName": "POST /unpack<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Unpack"
					]
				}
			}
		},
];
