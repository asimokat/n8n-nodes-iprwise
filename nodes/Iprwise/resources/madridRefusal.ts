import type { INodeProperties } from 'n8n-workflow';

export const madridRefusalDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['madridRefusal'],
			},
		},
		options: [
			{
				name: 'Build Response Pack',
				value: 'buildResponsePack',
				action: 'Build a response pack for a WIPO refusal',
				description:
					'Last day to reply by the rule of the refusing office, wording check, local agent rules and attorneys. Enter a registration number or an office.',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/refusal-pack',
					},
				},
			},
			{
				name: 'Get Many',
				value: 'getMany',
				action: 'Get many WIPO provisional refusals',
				description:
					'New provisional refusals with holder, representative and the last day to reply',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_refusals',
					},
				},
			},
			{
				name: 'Get Office Scorecard',
				value: 'getOfficeScorecard',
				action: 'Get the refusal scorecard of an office',
				description:
					'How often an office refuses Madrid designations, how refusals end and how long it takes',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_office_scorecard',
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
				resource: ['madridRefusal'],
				operation: ['getMany', 'getOfficeScorecard'],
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
				resource: ['madridRefusal'],
				operation: ['getMany'],
			},
		},
		options: [
			{
				displayName: 'Include Closed',
				name: 'includeClosed',
				type: 'boolean',
				default: true,
				description: 'Whether to show refusals that ended with a final decision',
				routing: {
					send: {
						type: 'body',
						property: 'include_closed',
					},
				},
			},
			{
				displayName: 'Include Expired',
				name: 'includeExpired',
				type: 'boolean',
				default: true,
				description: 'Whether to show refusals whose reply period is over',
				routing: {
					send: {
						type: 'body',
						property: 'include_expired',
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
			{
				displayName: 'Minimum Designations',
				name: 'minDesignations',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 130,
				},
				default: 1,
				description: 'Only marks that designate at least this many countries',
				routing: {
					send: {
						type: 'body',
						property: 'min_designations',
					},
				},
			},
			{
				displayName: 'Nice Class',
				name: 'niceClass',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 45,
				},
				default: 1,
				description: 'Only marks in this Nice class',
				routing: {
					send: {
						type: 'body',
						property: 'class',
					},
				},
			},
			{
				displayName: 'Office of Origin',
				name: 'originOffice',
				type: 'string',
				default: '',
				placeholder: 'e.g. US, EM, TR or CN',
				description: 'Two-letter code of the office of origin',
				routing: {
					send: {
						type: 'body',
						property: 'origin_office',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Refusal Type',
				name: 'type',
				type: 'options',
				options: [
					{
						name: 'Partial',
						value: 'partial',
					},
					{
						name: 'Total',
						value: 'total',
					},
				],
				default: 'total',
				description: 'Whether all or some goods were refused',
				routing: {
					send: {
						type: 'body',
						property: 'type',
					},
				},
			},
			{
				displayName: 'Refusing Office',
				name: 'office',
				type: 'string',
				default: '',
				placeholder: 'e.g. US, EM, TR or CN',
				description: 'Two-letter WIPO code of the office that refused',
				routing: {
					send: {
						type: 'body',
						property: 'office',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
	{
		displayName: 'Registration Number',
		name: 'irn',
		type: 'string',
		default: '',
		placeholder: 'e.g. 1823456',
		description: 'International registration number (IRN). The refusal is found with it.',
		routing: {
			send: {
				type: 'query',
				property: 'irn',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridRefusal'],
				operation: ['buildResponsePack'],
			},
		},
	},
	{
		displayName: 'Refusing Office',
		name: 'office',
		type: 'string',
		default: '',
		placeholder: 'e.g. US, EM, TR or CN',
		description:
			'Two-letter WIPO code of the office. Needed without a registration number, or when several offices refused.',
		routing: {
			send: {
				type: 'query',
				property: 'office',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridRefusal'],
				operation: ['buildResponsePack'],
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
				resource: ['madridRefusal'],
				operation: ['buildResponsePack'],
			},
		},
		options: [
			{
				displayName: 'Notification Date',
				name: 'notificationDate',
				type: 'dateTime',
				default: '',
				description: 'WIPO notification date, replaces the date in the WIPO record',
				routing: {
					send: {
						type: 'query',
						property: 'notification_date',
						value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
					},
				},
			},
			{
				displayName: 'Refused Terms',
				name: 'refusedTerms',
				type: 'string',
				default: '',
				placeholder: 'e.g. downloadable software; cosmetics',
				description:
					'Terms to check against Nice 2027 and the WIPO goods and services manager, separated by semicolons',
				routing: {
					send: {
						type: 'query',
						property: 'refused_terms',
						value: '={{ $value || undefined }}',
					},
				},
				typeOptions: {
					rows: 3,
				},
			},
			{
				displayName: 'Target Language',
				name: 'targetLanguage',
				type: 'options',
				options: [
					{
						name: 'Arabic',
						value: 'ar',
					},
					{
						name: 'Bulgarian',
						value: 'bg',
					},
					{
						name: 'Chinese (Simplified)',
						value: 'zh',
					},
					{
						name: 'Dutch',
						value: 'nl',
					},
					{
						name: 'French',
						value: 'fr',
					},
					{
						name: 'Georgian',
						value: 'ka',
					},
					{
						name: 'German',
						value: 'de',
					},
					{
						name: 'Hebrew',
						value: 'he',
					},
					{
						name: 'Indonesian',
						value: 'id',
					},
					{
						name: 'Italian',
						value: 'it',
					},
					{
						name: 'Japanese',
						value: 'jp',
					},
					{
						name: 'Khmer',
						value: 'km',
					},
					{
						name: 'Korean',
						value: 'kr',
					},
					{
						name: 'Mongolian',
						value: 'mn',
					},
					{
						name: 'Norwegian',
						value: 'no',
					},
					{
						name: 'Persian',
						value: 'fa',
					},
					{
						name: 'Portuguese',
						value: 'pt',
					},
					{
						name: 'Portuguese (Brazil)',
						value: 'br',
					},
					{
						name: 'Russian',
						value: 'ru',
					},
					{
						name: 'Serbian',
						value: 'sr',
					},
					{
						name: 'Spanish',
						value: 'es',
					},
					{
						name: 'Turkish',
						value: 'tr',
					},
					{
						name: 'Ukrainian',
						value: 'uk',
					},
					{
						name: 'Vietnamese',
						value: 'vi',
					},
				],
				default: 'tr',
				description: 'Language of the accepted wording',
				routing: {
					send: {
						type: 'query',
						property: 'target_language',
					},
				},
			},
		],
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['madridRefusal'],
				operation: ['getOfficeScorecard'],
			},
		},
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 150,
				},
				default: 40,
				description: 'Number of results to return, at most 150',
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
				placeholder: 'e.g. US, EM, TR or CN',
				description: 'Two-letter WIPO code of the office. Leave empty to rank all offices.',
				routing: {
					send: {
						type: 'body',
						property: 'office',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
];
