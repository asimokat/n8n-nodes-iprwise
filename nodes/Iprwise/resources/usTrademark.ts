import type { INodeProperties } from 'n8n-workflow';

export const usTrademarkDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['usTrademark'],
			},
		},
		options: [
			{
				name: 'Get Status',
				value: 'getStatus',
				action: 'Get the status of a US trademark',
				description:
					'Live USPTO status, owner, classes, goods and services and prosecution history',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/uspto_trademark_status',
					},
				},
			},
			{
				name: 'Search Proceedings',
				value: 'searchProceedings',
				action: 'Search US trademark proceedings',
				description:
					'Search expungement, reexamination and petition decisions of the USPTO. Fill in at least one field.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/uspto_trademark_proceedings',
					},
				},
			},
		],
		default: 'getStatus',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['usTrademark'],
				operation: ['getStatus', 'searchProceedings'],
			},
		},
	},
	{
		displayName: 'Serial or Registration Number',
		name: 'number',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 78787878',
		description: '8-digit serial number or registration number',
		routing: {
			send: {
				type: 'body',
				property: 'number',
			},
		},
		displayOptions: {
			show: {
				resource: ['usTrademark'],
				operation: ['getStatus'],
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
				resource: ['usTrademark'],
				operation: ['getStatus'],
			},
		},
		options: [
			{
				displayName: 'Max Events',
				name: 'maxEvents',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 25,
				},
				default: 8,
				description: 'Number of history events to return, at most 25',
				routing: {
					send: {
						type: 'body',
						property: 'max_events',
					},
				},
			},
			{
				displayName: 'Number Type',
				name: 'kind',
				type: 'options',
				options: [
					{
						name: 'Registration Number',
						value: 'registration',
					},
					{
						name: 'Serial Number',
						value: 'serial',
					},
				],
				default: 'serial',
				description: 'What the number is, if it is not clear',
				routing: {
					send: {
						type: 'body',
						property: 'kind',
					},
				},
			},
		],
	},
	{
		displayName: 'Keywords',
		name: 'query',
		type: 'string',
		default: '',
		placeholder: 'e.g. nonuse',
		description: 'Words in the decision',
		routing: {
			send: {
				type: 'body',
				property: 'query',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['usTrademark'],
				operation: ['searchProceedings'],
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
				resource: ['usTrademark'],
				operation: ['searchProceedings'],
			},
		},
		options: [
			{
				displayName: 'Category',
				name: 'category',
				type: 'options',
				options: [
					{
						name: 'Administrative and TTAB',
						value: 'Administrative',
					},
					{
						name: 'Expungement and Reexamination',
						value: 'ExpungReexam',
					},
					{
						name: 'Petitions to the Director',
						value: 'PetitionsToDirector',
					},
				],
				default: 'ExpungReexam',
				description: 'Kind of proceeding',
				routing: {
					send: {
						type: 'body',
						property: 'category',
					},
				},
			},
			{
				displayName: 'From Date',
				name: 'fromDate',
				type: 'dateTime',
				default: '',
				description: 'Earliest decision date',
				routing: {
					send: {
						type: 'body',
						property: 'date_from',
						value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
					},
				},
			},
			{
				displayName: 'Mark',
				name: 'mark',
				type: 'string',
				default: '',
				placeholder: 'e.g. ACME',
				description: 'Text of the mark',
				routing: {
					send: {
						type: 'body',
						property: 'mark',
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
				displayName: 'Registration Number',
				name: 'registrationNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 5123456',
				description: 'US registration number',
				routing: {
					send: {
						type: 'body',
						property: 'registration_number',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Serial Number',
				name: 'serialNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. 78787878',
				description: '8-digit serial number',
				routing: {
					send: {
						type: 'body',
						property: 'serial_number',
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
				displayName: 'To Date',
				name: 'toDate',
				type: 'dateTime',
				default: '',
				description: 'Latest decision date',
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
];
