import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class JumpsellerApi implements ICredentialType {
        name = 'N8nDevJumpsellerApi';

        displayName = 'Jumpseller API';

        icon: Icon = { light: 'file:../nodes/Jumpseller/jumpseller.png', dark: 'file:../nodes/Jumpseller/jumpseller.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.jumpseller.com/v1',
                        required: true,
                        placeholder: 'https://api.jumpseller.com/v1',
                        description: 'The base URL of your Jumpseller API server',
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
