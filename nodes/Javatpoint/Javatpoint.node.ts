import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { projectsDescription } from './resources/projects';

export class Javatpoint implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Javatpoint',
                name: 'N8nDevJavatpoint',
                icon: { light: 'file:./javatpoint.svg', dark: 'file:./javatpoint.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'FCM cross-platform messaging API for reliable, free message delivery.',
                defaults: { name: 'Javatpoint' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevJavatpointApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Projects",
					"value": "Projects",
					"description": ""
				}
			],
			"default": ""
		},
		...projectsDescription
                ],
        };
}
