import type { INodeProperties } from 'n8n-workflow';

export const attorneyDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['attorney'],
			},
		},
		options: [
			{
				name: 'Get Profile',
				value: 'getProfile',
				action: 'Get an attorney profile',
				description: 'Retrieve the public profile of an attorney found with Search',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/attorney_profile',
					},
				},
			},
			{
				name: 'Get Top Representatives',
				value: 'getTopRepresentatives',
				action: 'Get the most active WIPO representatives',
				description: 'Rank law firms by new Madrid filings and designations in the last 30 days',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_top_representatives',
					},
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search for IP attorneys',
				description:
					'Find trademark and patent attorneys in a country, verified IPRwise members first',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/attorneys',
					},
				},
			},
		],
		default: 'search',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['attorney'],
				operation: ['getProfile', 'getTopRepresentatives'],
			},
		},
	},
	{
		displayName: 'Country',
		name: 'country',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. Vietnam or VN',
		description: 'Country name in English or two-letter code',
		routing: {
			send: {
				type: 'query',
				property: 'country',
			},
		},
		displayOptions: {
			show: {
				resource: ['attorney'],
				operation: ['search'],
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
				resource: ['attorney'],
				operation: ['search'],
			},
		},
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 10,
				},
				default: 8,
				description: 'Number of results to return, at most 10',
				routing: {
					send: {
						type: 'query',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Practice',
				name: 'practice',
				type: 'options',
				options: [
					{
						name: 'Any',
						value: 'any',
					},
					{
						name: 'European Patent Attorney',
						value: 'european_patent',
					},
					{
						name: 'Patent',
						value: 'patent',
					},
					{
						name: 'Trademark',
						value: 'trademark',
					},
				],
				default: 'any',
				description: 'Field of practice',
				routing: {
					send: {
						type: 'query',
						property: 'practice',
					},
				},
			},
		],
	},
	{
		displayName: 'Profile Slug',
		name: 'slug',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. jane-doe-2',
		description: 'Last part of the profile address on iprwise.com',
		routing: {
			send: {
				type: 'body',
				property: 'slug',
			},
		},
		displayOptions: {
			show: {
				resource: ['attorney'],
				operation: ['getProfile'],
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
				resource: ['attorney'],
				operation: ['getTopRepresentatives'],
			},
		},
		options: [
			{
				displayName: 'Country',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. DE',
				description: 'Only firms in this country (two-letter code)',
				routing: {
					send: {
						type: 'body',
						property: 'country',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 100,
				},
				default: 20,
				description: 'Number of results to return, at most 100',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
		],
	},
];
