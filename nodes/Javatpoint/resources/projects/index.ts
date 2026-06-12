import type { INodeProperties } from 'n8n-workflow';

export const projectsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					]
				}
			},
			"options": [
				{
					"name": "Fcm Projects Messages Send",
					"value": "Fcm Projects Messages Send",
					"action": "Fcm Projects Messages Send",
					"description": "Send a message to specified target (a registration token, topic or condition).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/v1/{{$parameter[\"parent\"]}}/messages:send"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /v1/{parent}/messages:send",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Fcm Projects Messages Send"
					]
				}
			}
		},
		{
			"displayName": "Parent",
			"name": "parent",
			"required": true,
			"description": "Required. It contains the Firebase project id (i.e. the unique identifier for your Firebase project), in the format of `projects/{project_id}`. For legacy support, the numeric project number with no padding is also supported in the format of `projects/{project_number}`.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Fcm Projects Messages Send"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "json",
			"default": "{\n  \"android\": {\n    \"fcmOptions\": {},\n    \"notification\": {\n      \"bodyLocArgs\": [\n        null\n      ],\n      \"lightSettings\": {\n        \"color\": {}\n      },\n      \"titleLocArgs\": [\n        null\n      ],\n      \"vibrateTimings\": [\n        null\n      ]\n    }\n  },\n  \"apns\": {\n    \"fcmOptions\": {}\n  },\n  \"fcmOptions\": {},\n  \"notification\": {},\n  \"webpush\": {\n    \"fcmOptions\": {}\n  }\n}",
			"description": "Message to send by Firebase Cloud Messaging Service.",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Fcm Projects Messages Send"
					]
				}
			}
		},
		{
			"displayName": "Validate Only",
			"name": "validateOnly",
			"type": "boolean",
			"default": true,
			"description": "Flag for testing the request without actually delivering the message.",
			"routing": {
				"send": {
					"property": "validateOnly",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Projects"
					],
					"operation": [
						"Fcm Projects Messages Send"
					]
				}
			}
		},
];
