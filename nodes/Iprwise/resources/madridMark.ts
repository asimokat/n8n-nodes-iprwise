import type { INodeProperties } from 'n8n-workflow';

export const madridMarkDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['madridMark'],
			},
		},
		options: [
			{
				name: 'Get by Holder',
				value: 'getByHolder',
				action: 'Get the WIPO filings of a company',
				description:
					'New registrations, new designations and the Madrid portfolio of a company or brand',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/competitor_filings',
					},
				},
			},
			{
				name: 'Get by Representative',
				value: 'getByRepresentative',
				action: 'Get the WIPO portfolio of a representative',
				description:
					'Marks, open refusals and renewals of a law firm. Shows the office of your IPRwise profile country.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_portfolio',
					},
				},
			},
			{
				name: 'Get Domain Gaps',
				value: 'getDomainGaps',
				action: 'Get new marks without a local domain',
				description:
					'New Madrid designations whose local country domain looks free. Shows the office of your IPRwise profile country.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/domain_gaps',
					},
				},
			},
			{
				name: 'Get Expansions',
				value: 'getExpansions',
				action: 'Get brands that expand to new countries',
				description:
					'New international registrations and subsequent designations, by designated office or word',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/brand_expansions',
					},
				},
			},
			{
				name: 'Get Non-Use Candidates',
				value: 'getNonUseCandidates',
				action: 'Get marks open to cancellation for non use',
				description:
					'Registrations old enough to be attacked for non-use in a jurisdiction. A candidate is not proof of non-use.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/non_use_candidates',
					},
				},
			},
			{
				name: 'Get Office List',
				value: 'getOfficeList',
				action: 'Get a daily WIPO list for your office',
				description:
					'Daily lists such as lapsed marks, transformations and declarations due. Shows the office of your IPRwise profile country.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_office_leads',
					},
				},
			},
			{
				name: 'Get Renewals Due',
				value: 'getRenewalsDue',
				action: 'Get WIPO renewals due',
				description:
					'Registrations that expire in the next months or are in the grace period. Shows the office of your IPRwise profile country.',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_renewals',
					},
				},
			},
			{
				name: 'Get Watch Matches',
				value: 'getWatchMatches',
				action: 'Get matches of your trademark watch',
				description:
					'New Madrid marks similar to the terms on your IPRwise watch list, with opposition deadlines',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/mark_watch_matches',
					},
				},
			},
			{
				name: 'Look Up',
				value: 'lookUp',
				action: 'Look up an international trademark registration',
				description:
					'Get an international registration by its number, or find registrations by the start of the mark',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/madrid',
					},
				},
			},
			{
				name: 'Search by Logo',
				value: 'searchByLogo',
				action: 'Search WIPO marks by logo',
				description: 'Find figurative marks by Vienna Classification codes',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_logo_search',
					},
				},
			},
		],
		default: 'lookUp',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: [
					'getByHolder',
					'getByRepresentative',
					'getDomainGaps',
					'getExpansions',
					'getNonUseCandidates',
					'getOfficeList',
					'getRenewalsDue',
					'getWatchMatches',
					'searchByLogo',
				],
			},
		},
	},
	{
		displayName: 'Registration Number or Mark',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 1823456',
		description: 'International registration number (IRN) or the first letters of the mark',
		routing: {
			send: {
				type: 'query',
				property: 'q',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['lookUp'],
			},
		},
	},
	{
		displayName: 'Holder or Brand',
		name: 'query',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. Siemens',
		description: 'Company or brand name',
		routing: {
			send: {
				type: 'body',
				property: 'query',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getByHolder'],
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
				resource: ['madridMark'],
				operation: ['getByHolder'],
			},
		},
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 100,
				},
				default: 25,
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
	{
		displayName: 'Representative',
		name: 'representative',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. Example IP Law Firm',
		description: 'Name of the firm as WIPO records it',
		routing: {
			send: {
				type: 'body',
				property: 'representative',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getByRepresentative'],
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
				resource: ['madridMark'],
				operation: ['getByRepresentative'],
			},
		},
		options: [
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
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getDomainGaps'],
			},
		},
		options: [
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
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getExpansions'],
			},
		},
		options: [
			{
				displayName: 'Kind',
				name: 'kind',
				type: 'options',
				options: [
					{
						name: 'All',
						value: 'all',
					},
					{
						name: 'New Registrations',
						value: 'new_registration',
					},
					{
						name: 'Subsequent Designations',
						value: 'subsequent_designation',
					},
				],
				default: 'all',
				description: 'Which filings to list',
				routing: {
					send: {
						type: 'body',
						property: 'kind',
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
				default: 20,
				description: 'Number of results to return, at most 50',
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
				description: 'Two-letter WIPO code of the office designated in the filing',
				routing: {
					send: {
						type: 'body',
						property: 'office',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Search Term',
				name: 'query',
				type: 'string',
				default: '',
				placeholder: 'e.g. solar',
				description: 'Word in the mark, holder or registration number',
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
		displayName: 'Jurisdiction',
		name: 'office',
		type: 'options',
		options: [
			{
				name: 'Australia',
				value: 'AU',
			},
			{
				name: 'Brazil',
				value: 'BR',
			},
			{
				name: 'Canada',
				value: 'CA',
			},
			{
				name: 'China',
				value: 'CN',
			},
			{
				name: 'European Union',
				value: 'EM',
			},
			{
				name: 'France',
				value: 'FR',
			},
			{
				name: 'Germany',
				value: 'DE',
			},
			{
				name: 'India',
				value: 'IN',
			},
			{
				name: 'Italy',
				value: 'IT',
			},
			{
				name: 'Japan',
				value: 'JP',
			},
			{
				name: 'Mexico',
				value: 'MX',
			},
			{
				name: 'South Korea',
				value: 'KR',
			},
			{
				name: 'Spain',
				value: 'ES',
			},
			{
				name: 'Switzerland',
				value: 'CH',
			},
			{
				name: 'Türkiye',
				value: 'TR',
			},
			{
				name: 'United Kingdom',
				value: 'GB',
			},
			{
				name: 'United States',
				value: 'US',
			},
		],
		default: 'EM',
		description: 'Where the mark would be attacked',
		routing: {
			send: {
				type: 'body',
				property: 'office',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getNonUseCandidates'],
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
				resource: ['madridMark'],
				operation: ['getNonUseCandidates'],
			},
		},
		options: [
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
				displayName: 'Minimum Age in Years',
				name: 'minAge',
				type: 'number',
				typeOptions: {
					minValue: 3,
					maxValue: 50,
				},
				default: 5,
				description: 'Minimum years of protection',
				routing: {
					send: {
						type: 'body',
						property: 'min_age_years',
					},
				},
			},
			{
				displayName: 'Nice Classes',
				name: 'niceClasses',
				type: 'string',
				default: '',
				placeholder: 'e.g. 9, 35, 42',
				description: 'Up to 10 classes, separated by commas',
				routing: {
					send: {
						type: 'body',
						property: 'classes',
						value:
							"={{ $value ? (Array.isArray($value) ? $value : $value.split(',')).map((v) => String(v).trim()).filter((v) => v).map(Number) : undefined }}",
					},
				},
			},
			{
				displayName: 'Search Term',
				name: 'query',
				type: 'string',
				default: '',
				placeholder: 'e.g. solar',
				description: 'Mark or holder name',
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
		displayName: 'List',
		name: 'list',
		type: 'options',
		options: [
			{
				name: 'Declarations of Use Due',
				value: 'declarations',
			},
			{
				name: 'Foreign Firms Filing Here',
				value: 'inbound_firms',
			},
			{
				name: 'Marks That Lost Protection',
				value: 'lapsed',
			},
			{
				name: 'Not Yet Designated Here',
				value: 'priority',
				description: 'New registrations that can still designate the office with priority',
			},
			{
				name: 'Ownership Changes',
				value: 'ownership_changes',
			},
			{
				name: 'Transformation Possible',
				value: 'transformation',
				description: 'Cancelled after the basic mark fell, 3 months to file nationally',
			},
		],
		default: 'lapsed',
		description: 'Which list to get',
		routing: {
			send: {
				type: 'body',
				property: 'list',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getOfficeList'],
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
				resource: ['madridMark'],
				operation: ['getOfficeList'],
			},
		},
		options: [
			{
				displayName: 'Change Type',
				name: 'changeType',
				type: 'options',
				options: [
					{
						name: 'Holder',
						value: 'holder',
					},
					{
						name: 'Representative',
						value: 'representative',
					},
				],
				default: 'holder',
				description: 'Only for ownership changes',
				routing: {
					send: {
						type: 'body',
						property: 'change_type',
					},
				},
			},
			{
				displayName: 'Declaration Window',
				name: 'status',
				type: 'options',
				options: [
					{
						name: 'Grace Period',
						value: 'grace',
					},
					{
						name: 'Open',
						value: 'open',
					},
					{
						name: 'Opens Soon',
						value: 'soon',
					},
				],
				default: 'open',
				description: 'Only for declarations of use',
				routing: {
					send: {
						type: 'body',
						property: 'status',
					},
				},
			},
			{
				displayName: 'Loss Reason',
				name: 'kind',
				type: 'options',
				options: [
					{
						name: 'Basic Mark Fell',
						value: 'CBNT',
					},
					{
						name: 'Cancelled by the Holder',
						value: 'RAN',
					},
					{
						name: 'Dropped at Renewal',
						value: 'REN3',
					},
					{
						name: 'Final Refusal',
						value: 'FINT',
					},
					{
						name: 'Invalidated',
						value: 'INNT',
					},
					{
						name: 'Not Renewed',
						value: 'REN2',
					},
					{
						name: 'Refusal Confirmed',
						value: 'R18NT',
					},
					{
						name: 'Refused by a Later Decision',
						value: 'FDNT',
					},
					{
						name: 'Renounced',
						value: 'RNN',
					},
				],
				default: 'REN2',
				description: 'Only for marks that lost protection',
				routing: {
					send: {
						type: 'body',
						property: 'kind',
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
				displayName: 'Search Term',
				name: 'query',
				type: 'string',
				default: '',
				placeholder: 'e.g. Siemens',
				description: 'Only for ownership changes: firm or holder name, searches all offices',
				routing: {
					send: {
						type: 'body',
						property: 'query',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
	{
		displayName: 'Window',
		name: 'window',
		type: 'options',
		options: [
			{
				name: 'Grace Period',
				value: 'grace',
			},
			{
				name: 'Next 12 Months',
				value: 'next12',
			},
			{
				name: 'Next 6 Months',
				value: 'next6',
			},
		],
		default: 'next6',
		description: 'When the registration expires',
		routing: {
			send: {
				type: 'body',
				property: 'window',
			},
		},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getRenewalsDue'],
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
				resource: ['madridMark'],
				operation: ['getRenewalsDue'],
			},
		},
		options: [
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
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['getWatchMatches'],
			},
		},
		options: [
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
	{
		displayName: 'Vienna Codes',
		name: 'viennaCodes',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. 26.01.03, 03.01',
		description: 'Up to 12 codes, separated by commas',
		routing: {
			send: {
				type: 'body',
				property: 'vienna_codes',
				value:
					"={{ $value ? (Array.isArray($value) ? $value : $value.split(',')).map((v) => String(v).trim()).filter((v) => v) : undefined }}",
			},
		},
		displayOptions: {
			show: {
				resource: ['madridMark'],
				operation: ['searchByLogo'],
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
				resource: ['madridMark'],
				operation: ['searchByLogo'],
			},
		},
		options: [
			{
				displayName: 'Max Results',
				name: 'maxResults',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 50,
				},
				default: 20,
				description: 'Number of results to return, at most 50',
				routing: {
					send: {
						type: 'body',
						property: 'limit',
					},
				},
			},
			{
				displayName: 'Nice Classes',
				name: 'niceClasses',
				type: 'string',
				default: '',
				placeholder: 'e.g. 9, 35',
				description: 'Up to 20 classes, separated by commas',
				routing: {
					send: {
						type: 'body',
						property: 'classes',
						value:
							"={{ $value ? (Array.isArray($value) ? $value : $value.split(',')).map((v) => String(v).trim()).filter((v) => v).map(Number) : undefined }}",
					},
				},
			},
			{
				displayName: 'Offices',
				name: 'offices',
				type: 'string',
				default: '',
				placeholder: 'e.g. US, EM',
				description: 'Up to 20 two-letter office codes, separated by commas',
				routing: {
					send: {
						type: 'body',
						property: 'offices',
						value:
							"={{ $value ? (Array.isArray($value) ? $value : $value.split(',')).map((v) => String(v).trim()).filter((v) => v) : undefined }}",
					},
				},
			},
			{
				displayName: 'Period',
				name: 'scope',
				type: 'options',
				options: [
					{
						name: 'All Registrations',
						value: 'archive',
					},
					{
						name: 'Last 210 Days',
						value: '210d',
					},
					{
						name: 'Last 35 Days',
						value: '35d',
					},
				],
				default: '210d',
				description: 'How far back to search',
				routing: {
					send: {
						type: 'body',
						property: 'scope',
					},
				},
			},
		],
	},
];
