import type { INodeProperties } from 'n8n-workflow';

export const epoPatentDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['epoPatent'],
			},
		},
		options: [
			{
				name: 'Get Dossier',
				value: 'getDossier',
				action: 'Get an EPO patent dossier',
				description:
					'Bibliographic data, worldwide INPADOC family and legal status events of a publication',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/epo_patent_dossier',
					},
				},
			},
			{
				name: 'Search',
				value: 'search',
				action: 'Search patents worldwide at the EPO',
				description:
					'Search published patents of 100+ authorities through EPO Open Patent Services. Fill in at least one field.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/epo_patent_search',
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
				resource: ['epoPatent'],
				operation: ['getDossier', 'search'],
			},
		},
	},
	{
		displayName: 'Keywords',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. solid state battery',
		description: 'Words in the title or abstract',
		routing: {
			send: {
				type: 'body',
				property: 'query',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['epoPatent'],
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
				resource: ['epoPatent'],
				operation: ['search'],
			},
		},
		options: [
			{
				displayName: 'Applicant',
				name: 'applicant',
				type: 'string',
				default: '',
				placeholder: 'e.g. Siemens',
				description: 'Applicant, company or assignee',
				routing: {
					send: {
						type: 'body',
						property: 'applicant',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'CQL Query',
				name: 'cql',
				type: 'string',
				default: '',
				placeholder: 'e.g. pa=siemens and ic=H04W',
				description: 'Search in the query language of the EPO, instead of the other fields',
				routing: {
					send: {
						type: 'body',
						property: 'cql',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'From Date',
				name: 'fromDate',
				type: 'dateTime',
				default: '',
				description: 'Earliest publication date',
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
				placeholder: 'e.g. Curie',
				description: 'Surname or full name',
				routing: {
					send: {
						type: 'body',
						property: 'inventor',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'IPC or CPC',
				name: 'classification',
				type: 'string',
				default: '',
				placeholder: 'e.g. H04W or A61K 31/00',
				description: 'Classification symbol',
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
				displayName: 'Publication Authority',
				name: 'country',
				type: 'string',
				default: '',
				placeholder: 'e.g. EP, WO or US',
				description: 'Two-letter prefix of the publication number',
				routing: {
					send: {
						type: 'body',
						property: 'country',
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
					maxValue: 1975,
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
				displayName: 'To Date',
				name: 'toDate',
				type: 'dateTime',
				default: '',
				description: 'Latest publication date',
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
		displayName: 'Publication Number',
		name: 'publicationNumber',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. EP1000000A1',
		description: 'Publication number with country code',
		routing: {
			send: {
				type: 'body',
				property: 'publication_number',
			},
		},
		displayOptions: {
			show: {
				resource: ['epoPatent'],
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
				resource: ['epoPatent'],
				operation: ['getDossier'],
			},
		},
		options: [
			{
				displayName: 'Include Family',
				name: 'includeFamily',
				type: 'boolean',
				default: true,
				description: 'Whether to include the worldwide patent family',
				routing: {
					send: {
						type: 'body',
						property: 'include_family',
					},
				},
			},
			{
				displayName: 'Include Legal Status',
				name: 'includeLegal',
				type: 'boolean',
				default: true,
				description: 'Whether to include legal status events',
				routing: {
					send: {
						type: 'body',
						property: 'include_legal',
					},
				},
			},
			{
				displayName: 'Max Legal Events',
				name: 'maxLegalEvents',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 40,
				},
				default: 12,
				description: 'Number of legal events to return, at most 40',
				routing: {
					send: {
						type: 'body',
						property: 'max_legal_events',
					},
				},
			},
		],
	},
];
