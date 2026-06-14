import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DataflowkitApi implements ICredentialType {
        name = 'N8nDevDataflowkitApi';

        displayName = 'Dataflowkit API';

        icon: Icon = { light: 'file:../nodes/Dataflowkit/dataflowkit.svg', dark: 'file:../nodes/Dataflowkit/dataflowkit.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://api.dataflowkit.com/v1',
                        required: true,
                        placeholder: 'https://api.dataflowkit.com/v1',
                        description: 'The base URL of your Dataflowkit API server',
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
                                'api_key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
