import type { INodeProperties } from 'n8n-workflow';

export const taskDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['task'],
			},
		},
		options: [
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get open cross border IP tasks',
				description: 'Open instructions on IPRwise that attorneys can bid for',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/open_tasks',
					},
				},
			},
		],
		default: 'getMany',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['task'],
				operation: ['getMany'],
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
				resource: ['task'],
				operation: ['getMany'],
			},
		},
		options: [
			{
				displayName: 'Category',
				name: 'category',
				type: 'options',
				options: [
					{
						name: 'Design',
						value: 'design',
					},
					{
						name: 'Litigation',
						value: 'litigation',
					},
					{
						name: 'Other',
						value: 'other',
					},
					{
						name: 'Patent',
						value: 'patent',
					},
					{
						name: 'Search',
						value: 'search',
					},
					{
						name: 'Trademark',
						value: 'trademark',
					},
				],
				default: 'trademark',
				description: 'Kind of work',
				routing: {
					send: {
						type: 'body',
						property: 'category',
					},
				},
			},
			{
				displayName: 'Country',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. Germany or DE',
				description: 'Target country name or two-letter code',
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
					maxValue: 25,
				},
				default: 15,
				description: 'Number of results to return, at most 25',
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
