import type { INodeProperties } from 'n8n-workflow';

export const designDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['design'],
			},
		},
		options: [
			{
				name: 'Get Hague Designs',
				value: 'getHagueDesigns',
				action: 'Get international designs for an office',
				description:
					'List international designs that designate an office: newest, expiring, refused or without a representative',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/hague_designs',
					},
				},
			},
		],
		default: 'getHagueDesigns',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['design'],
				operation: ['getHagueDesigns'],
			},
		},
	},
	{
		displayName: 'Office',
		name: 'office',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. US, EM, TR or CN',
		description: 'Two-letter WIPO code of the office designated in the registration',
		routing: {
			send: {
				type: 'body',
				property: 'office',
			},
		},
		displayOptions: {
			show: {
				resource: ['design'],
				operation: ['getHagueDesigns'],
			},
		},
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['design'],
				operation: ['getHagueDesigns'],
			},
		},
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 60,
				},
				default: 20,
				description: 'Number of results to return, at most 60',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'View',
				name: 'view',
				type: 'options',
				options: [
					{
						name: 'Expiring Within 90 Days',
						value: 'expiring',
					},
					{
						name: 'Newest Registrations',
						value: 'recent',
					},
					{
						name: 'Refused',
						value: 'refused',
					},
					{
						name: 'Without a Representative',
						value: 'unrepresented',
					},
				],
				default: 'recent',
				description: 'Which registrations to list',
				routing: {
					send: {
						type: 'body',
						property: 'view',
					},
				},
			},
		],
	},
];
