import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class JavatpointApi implements ICredentialType {
        name = 'N8nDevJavatpointApi';

        displayName = 'Javatpoint API';

        icon: Icon = { light: 'file:../nodes/Javatpoint/javatpoint.svg', dark: 'file:../nodes/Javatpoint/javatpoint.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://fcm.googleapis.com/',
                        required: true,
                        placeholder: 'https://fcm.googleapis.com/',
                        description: 'The base URL of your Javatpoint API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
