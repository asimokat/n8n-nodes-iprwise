import type { INodeProperties } from 'n8n-workflow';

export const usPatentDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['usPatent'],
			},
		},
		options: [
			{
				name: 'Format IDS Citations',
				value: 'formatIdsCitations',
				action: 'Format citations for a USPTO IDS',
				description:
					'Sort, clean and format up to 50 citations into the sections of form PTO/SB/08',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/uspto_ids_sb08',
					},
				},
			},
			{
				name: 'Get Dossier',
				value: 'getDossier',
				action: 'Get a US patent dossier',
				description:
					'Metadata, recorded assignments, continuity and prosecution history of a US patent or application',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/uspto_patent_dossier',
					},
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search US patents and applications',
				description: 'Search the Patent File Wrapper of the USPTO. Fill in at least one field.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/uspto_patent_search',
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
				resource: ['usPatent'],
				operation: ['formatIdsCitations', 'getDossier', 'search'],
			},
		},
	},
	{
		displayName: 'Keywords',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. autonomous vehicle',
		description: 'Words in the title or file data',
		routing: {
			send: {
				type: 'body',
				property: 'query',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['usPatent'],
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
				resource: ['usPatent'],
				operation: ['search'],
			},
		},
		options: [
			{
				displayName: 'Applicant',
				name: 'applicant',
				type: 'string',
				default: '',
				placeholder: 'e.g. Ford',
				description: 'First applicant or company',
				routing: {
					send: {
						type: 'body',
						property: 'applicant',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Application Number',
				name: 'applicationNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 16123456',
				description: 'US application number',
				routing: {
					send: {
						type: 'body',
						property: 'application_number',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'CPC',
				name: 'cpc',
				type: 'string',
				default: '',
				placeholder: 'e.g. G06N',
				description: 'Start of the CPC symbol',
				routing: {
					send: {
						type: 'body',
						property: 'cpc',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'From Date',
				name: 'fromDate',
				type: 'dateTime',
				default: '',
				description: 'Earliest filing date',
				routing: {
					send: {
						type: 'body',
						property: 'date_from',
						value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
					},
				},
			},
			{
				displayName: 'Inventor',
				name: 'inventor',
				type: 'string',
				default: '',
				placeholder: 'e.g. Smith',
				description: 'First inventor',
				routing: {
					send: {
						type: 'body',
						property: 'inventor',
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
				default: 10,
				description: 'Number of results to return, at most 25',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Patent Number',
				name: 'patentNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 10123456',
				description: 'Granted patent number',
				routing: {
					send: {
						type: 'body',
						property: 'patent_number',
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
					maxValue: 1000,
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
			{
				displayName: 'Status',
				name: 'status',
				type: 'string',
				default: '',
				placeholder: 'e.g. Patented Case',
				description: 'Status text of the USPTO',
				routing: {
					send: {
						type: 'body',
						property: 'status',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'To Date',
				name: 'toDate',
				type: 'dateTime',
				default: '',
				description: 'Latest filing date',
				routing: {
					send: {
						type: 'body',
						property: 'date_to',
						value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
					},
				},
			},
		],
	},
	{
		displayName: 'Application or Patent Number',
		name: 'number',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 16/123,456 or US10123456B2',
		description: 'US application number or granted patent number',
		routing: {
			send: {
				type: 'body',
				property: 'number',
			},
		},
		displayOptions: {
			show: {
				resource: ['usPatent'],
				operation: ['getDossier'],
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
				resource: ['usPatent'],
				operation: ['getDossier'],
			},
		},
		options: [
			{
				displayName: 'Include Assignments',
				name: 'includeAssignments',
				type: 'boolean',
				default: true,
				description: 'Whether to include recorded assignments',
				routing: {
					send: {
						type: 'body',
						property: 'include_assignments',
					},
				},
			},
			{
				displayName: 'Include Continuity',
				name: 'includeContinuity',
				type: 'boolean',
				default: true,
				description: 'Whether to include parent and child applications',
				routing: {
					send: {
						type: 'body',
						property: 'include_continuity',
					},
				},
			},
			{
				displayName: 'Include Documents',
				name: 'includeDocuments',
				type: 'boolean',
				default: true,
				description: 'Whether to include the list of recent file documents',
				routing: {
					send: {
						type: 'body',
						property: 'include_documents',
					},
				},
			},
			{
				displayName: 'Include Transactions',
				name: 'includeTransactions',
				type: 'boolean',
				default: true,
				description: 'Whether to include the prosecution history',
				routing: {
					send: {
						type: 'body',
						property: 'include_transactions',
					},
				},
			},
			{
				displayName: 'Max Transactions',
				name: 'maxTransactions',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 25,
				},
				default: 10,
				description: 'Number of transactions to return, at most 25',
				routing: {
					send: {
						type: 'body',
						property: 'max_transactions',
					},
				},
			},
		],
	},
	{
		displayName: 'Citations',
		name: 'citations',
		type: 'json',
		required: true,
		default:
			'[\n  { "document_number": "US 10,846,129 B2", "date": "2020-11-24", "name": "Smith" }\n]',
		description:
			'List of citations. Each needs a document_number (patent number or literature citation); date, name, country_code, kind_code, type and relevant_passages are optional.',
		routing: {
			send: {
				type: 'body',
				property: 'citations',
				value: "={{ typeof $value === 'string' ? JSON.parse($value) : $value }}",
			},
		},
		displayOptions: {
			show: {
				resource: ['usPatent'],
				operation: ['formatIdsCitations'],
			},
		},
	},
];
