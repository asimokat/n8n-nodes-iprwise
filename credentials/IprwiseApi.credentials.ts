import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class IprwiseApi implements ICredentialType {
	name = 'iprwiseApi';

	displayName = 'IPRwise API';

	icon: Icon = 'file:../nodes/Iprwise/iprwise.svg';

	documentationUrl = 'https://github.com/asimokat/n8n-nodes-iprwise#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			placeholder: 'iprw_key_...',
			description:
				'Personal key that starts with iprw_key_. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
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

	// The tool list needs a valid key. The country lookup would accept any key.
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://www.iprwise.com',
			url: '/api/mcp/tools',
			method: 'GET',
		},
	};
}
