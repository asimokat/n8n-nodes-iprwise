import type { INodeProperties } from 'n8n-workflow';

export const pctApplicationDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['pctApplication'],
			},
		},
		options: [
			{
				name: 'Get National Phase Deadlines',
				value: 'getNationalPhaseDeadlines',
				action: 'Get PCT national phase deadlines',
				description: 'PCT applications whose national phase deadline at an office is close',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/pct_national_phase_leads',
					},
				},
			},
			{
				name: 'Track Applicant',
				value: 'trackApplicant',
				action: 'Track a PCT applicant or inventor',
				description:
					'PCT applications, Madrid marks and open refusals of a company, university or inventor',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/pct_applicant_tracker',
					},
				},
			},
		],
		default: 'getNationalPhaseDeadlines',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['pctApplication'],
				operation: ['getNationalPhaseDeadlines', 'trackApplicant'],
			},
		},
	},
	{
		displayName: 'Target Office',
		name: 'targetOffice',
		type: 'string',
		default: '',
		placeholder: 'e.g. US, EM, TR or CN',
		description: 'Office where the national phase would start',
		routing: {
			send: {
				type: 'body',
				property: 'target_office',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['pctApplication'],
				operation: ['getNationalPhaseDeadlines'],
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
				resource: ['pctApplication'],
				operation: ['getNationalPhaseDeadlines'],
			},
		},
		options: [
			{
				displayName: 'Days Ahead',
				name: 'daysAhead',
				type: 'number',
				typeOptions: {
					minValue: 15,
					maxValue: 240,
				},
				default: 120,
				description: 'Number of days to look ahead',
				routing: {
					send: {
						type: 'body',
						property: 'window_days',
					},
				},
			},
			{
				displayName: 'IPC',
				name: 'ipc',
				type: 'string',
				default: '',
				placeholder: 'e.g. A or H04',
				description: 'IPC section or class',
				routing: {
					send: {
						type: 'body',
						property: 'ipc',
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
					maxValue: 50,
				},
				default: 15,
				description: 'Number of results to return, at most 50',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Receiving Office',
				name: 'receivingOffice',
				type: 'string',
				default: '',
				placeholder: 'e.g. US, EM, TR or CN',
				description: 'Two-letter code of the PCT receiving office',
				routing: {
					send: {
						type: 'body',
						property: 'receiving_office',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Search Term',
				name: 'query',
				type: 'string',
				default: '',
				placeholder: 'e.g. battery',
				description: 'Word in the title or applicant',
				routing: {
					send: {
						type: 'body',
						property: 'query',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Skip',
				name: 'skip',
				type: 'number',
				typeOptions: {
					minValue: 0,
					maxValue: 5000,
				},
				default: 0,
				description: 'Number of results to skip, for the next page',
				routing: {
					send: {
						type: 'body',
						property: 'offset',
					},
				},
			},
		],
	},
	{
		displayName: 'Find By',
		name: 'findBy',
		type: 'options',
		options: [
			{
				name: 'Name',
				value: 'name',
			},
			{
				name: 'Slug',
				value: 'slug',
			},
		],
		default: 'name',
		description: 'How to point to the applicant',
		displayOptions: {
			show: {
				resource: ['pctApplication'],
				operation: ['trackApplicant'],
			},
		},
	},
	{
		displayName: 'Name',
		name: 'name',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. Aselsan',
		description: 'Company, university or inventor',
		routing: {
			send: {
				type: 'body',
				property: 'query',
			},
		},
		displayOptions: {
			show: {
				resource: ['pctApplication'],
				operation: ['trackApplicant'],
				findBy: ['name'],
			},
		},
	},
	{
		displayName: 'Slug',
		name: 'slug',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. aselsan',
		description: 'Slug from an earlier result',
		routing: {
			send: {
				type: 'body',
				property: 'slug',
			},
		},
		displayOptions: {
			show: {
				resource: ['pctApplication'],
				operation: ['trackApplicant'],
				findBy: ['slug'],
			},
		},
	},
];
