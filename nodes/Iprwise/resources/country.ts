import type { INodeProperties } from 'n8n-workflow';

export const countryDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['country'],
			},
		},
		options: [
			{
				name: 'Compare Filing Routes',
				value: 'compareFilingRoutes',
				action: 'Compare the filing routes of countries',
				description:
					'See which countries can be reached through Paris, PCT, Madrid, Hague, EU, EPO, EAPO, OAPI and ARIPO',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/filing_routes',
					},
				},
			},
			{
				name: 'Get IP Facts',
				value: 'getIpFacts',
				action: 'Get the IP facts of a country',
				description:
					'Terms, opposition and non-use periods, local agent and power of attorney rules of 191 countries, with sources',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/country',
					},
				},
			},
		],
		default: 'getIpFacts',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['country'],
				operation: ['compareFilingRoutes'],
			},
		},
	},
	{
		displayName: 'Country',
		name: 'country',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. Japan or JP',
		description: 'Country name in English or two-letter code',
		routing: {
			send: {
				type: 'query',
				property: 'q',
			},
		},
		displayOptions: {
			show: {
				resource: ['country'],
				operation: ['getIpFacts'],
			},
		},
	},
	{
		displayName: 'Countries',
		name: 'countries',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. US, DE, Japan, Nigeria',
		description: 'Up to 25 country names or codes, separated by commas',
		routing: {
			send: {
				type: 'body',
				property: 'countries',
				value:
					"={{ $value ? (Array.isArray($value) ? $value : $value.split(',')).map((v) => String(v).trim()).filter((v) => v) : undefined }}",
			},
		},
		displayOptions: {
			show: {
				resource: ['country'],
				operation: ['compareFilingRoutes'],
			},
		},
	},
];
