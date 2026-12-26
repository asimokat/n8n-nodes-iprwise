import type { INodeProperties } from 'n8n-workflow';

export const newsDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['news'],
			},
		},
		options: [
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get IP office news',
				description:
					'Fee changes, new laws, treaty accessions and practice changes of IP offices, with official sources',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/ip_news',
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
				resource: ['news'],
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
				resource: ['news'],
				operation: ['getMany'],
			},
		},
		options: [
			{
				displayName: 'Language',
				name: 'language',
				type: 'options',
				options: [
					{
						name: 'Chinese (Simplified)',
						value: 'zh-Hans',
					},
					{
						name: 'Chinese (Traditional)',
						value: 'zh-Hant',
					},
					{
						name: 'English',
						value: 'en',
					},
					{
						name: 'French',
						value: 'fr',
					},
					{
						name: 'German',
						value: 'de',
					},
					{
						name: 'Italian',
						value: 'it',
					},
					{
						name: 'Portuguese',
						value: 'pt',
					},
					{
						name: 'Spanish',
						value: 'es',
					},
					{
						name: 'Turkish',
						value: 'tr',
					},
				],
				default: 'en',
				description: 'Language of titles and summaries',
				routing: {
					send: {
						type: 'body',
						property: 'language',
					},
				},
			},
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 20,
				},
				default: 10,
				description: 'Number of results to return, at most 20',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Office',
				name: 'office',
				type: 'string',
				default: '',
				placeholder: 'e.g. EUIPO',
				description: 'Country name or code, or WIPO, EUIPO or EPO',
				routing: {
					send: {
						type: 'body',
						property: 'office',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Type',
				name: 'type',
				type: 'options',
				options: [
					{
						name: 'Any',
						value: 'any',
					},
					{
						name: 'Decision',
						value: 'decision',
					},
					{
						name: 'Event',
						value: 'event',
					},
					{
						name: 'Fee Change',
						value: 'fee_change',
					},
					{
						name: 'Law',
						value: 'law',
					},
					{
						name: 'Membership',
						value: 'membership',
					},
					{
						name: 'Other',
						value: 'other',
					},
					{
						name: 'Practice',
						value: 'practice',
					},
					{
						name: 'Systems',
						value: 'systems',
					},
					{
						name: 'Warning',
						value: 'warning',
					},
				],
				default: 'any',
				description: 'Kind of announcement',
				routing: {
					send: {
						type: 'body',
						property: 'type',
					},
				},
			},
			{
				displayName: 'Upcoming Only',
				name: 'upcomingOnly',
				type: 'boolean',
				default: true,
				description: 'Whether to show only changes that take effect today or later',
				routing: {
					send: {
						type: 'body',
						property: 'upcoming_only',
					},
				},
			},
		],
	},
];
