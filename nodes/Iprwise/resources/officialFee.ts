import type { INodeProperties } from 'n8n-workflow';

export const officialFeeDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['officialFee'],
			},
		},
		options: [
			{
				name: 'Audit Invoice',
				value: 'auditInvoice',
				action: 'Audit the official fee on an invoice',
				description:
					'Compare the billed official fee with the tariff of the office and get LEDES 1998B lines',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/invoice-audit',
					},
				},
			},
			{
				name: 'Estimate',
				value: 'estimate',
				action: 'Estimate official trademark fees',
				description:
					'Government filing fees of 13 offices, national and through the Madrid System in CHF',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/fees',
					},
				},
			},
		],
		default: 'estimate',
	},
	{
		displayName: 'Offices',
		name: 'offices',
		type: 'string',
		required: true,
		default: 'US, EM',
		placeholder: 'e.g. US, EM, GB',
		description:
			'Office codes, separated by commas: AU, BR, CA, CH, CN, DE, EM, GB, IN, JP, KR, TR, US',
		routing: {
			send: {
				type: 'query',
				property: 'offices',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialFee'],
				operation: ['estimate'],
			},
		},
	},
	{
		displayName: 'Number of Classes',
		name: 'classCount',
		type: 'number',
		typeOptions: {
			minValue: 1,
			maxValue: 45,
		},
		default: 1,
		description: 'Number of Nice classes',
		routing: {
			send: {
				type: 'query',
				property: 'classes',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialFee'],
				operation: ['estimate'],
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
				resource: ['officialFee'],
				operation: ['estimate'],
			},
		},
		options: [
			{
				displayName: 'Mark in Color',
				name: 'colorMark',
				type: 'boolean',
				default: true,
				description: 'Whether the Madrid application claims color, which has a higher basic fee',
				routing: {
					send: {
						type: 'query',
						property: 'color',
					},
				},
			},
			{
				displayName: 'Office of Origin',
				name: 'originOffice',
				type: 'string',
				default: '',
				placeholder: 'e.g. US, EM, TR or CN',
				description: 'Two-letter code of the home office, changes some Madrid fees',
				routing: {
					send: {
						type: 'query',
						property: 'origin',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
	{
		displayName: 'Office',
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
				name: 'European Union (EUIPO)',
				value: 'EM',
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
				name: 'Japan',
				value: 'JP',
			},
			{
				name: 'South Korea',
				value: 'KR',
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
		description: 'Office that charged the fee',
		routing: {
			send: {
				type: 'query',
				property: 'office',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialFee'],
				operation: ['auditInvoice'],
			},
		},
	},
	{
		displayName: 'Number of Classes',
		name: 'classCount',
		type: 'number',
		typeOptions: {
			minValue: 1,
			maxValue: 45,
		},
		default: 1,
		description: 'Number of Nice classes on the invoice',
		routing: {
			send: {
				type: 'query',
				property: 'classes',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialFee'],
				operation: ['auditInvoice'],
			},
		},
	},
	{
		displayName: 'Billed Official Fee',
		name: 'billedFee',
		type: 'number',
		required: true,
		typeOptions: {
			minValue: 0,
			numberPrecision: 2,
		},
		default: 0,
		description: 'Official fee on the invoice, in the currency of the office',
		routing: {
			send: {
				type: 'query',
				property: 'billed_official_fee',
			},
		},
		displayOptions: {
			show: {
				resource: ['officialFee'],
				operation: ['auditInvoice'],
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
				resource: ['officialFee'],
				operation: ['auditInvoice'],
			},
		},
		options: [
			{
				displayName: 'Agent Reference',
				name: 'agentReference',
				type: 'string',
				default: '',
				placeholder: 'e.g. A-2041',
				description: 'Reference of the foreign associate',
				routing: {
					send: {
						type: 'query',
						property: 'agent_ref',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Client Reference',
				name: 'clientReference',
				type: 'string',
				default: '',
				placeholder: 'e.g. C-118',
				description: 'Your own reference',
				routing: {
					send: {
						type: 'query',
						property: 'client_ref',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Currency',
				name: 'currency',
				type: 'string',
				default: '',
				placeholder: 'e.g. EUR',
				description: 'Three-letter currency code, if not the currency of the office',
				routing: {
					send: {
						type: 'query',
						property: 'currency',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Disbursements',
				name: 'disbursements',
				type: 'number',
				typeOptions: {
					minValue: 0,
					numberPrecision: 2,
				},
				default: 0,
				description: 'Other expenses on the invoice',
				routing: {
					send: {
						type: 'query',
						property: 'disbursements',
					},
				},
			},
			{
				displayName: 'Invoice Date',
				name: 'invoiceDate',
				type: 'dateTime',
				default: '',
				description: 'Date of the invoice',
				routing: {
					send: {
						type: 'query',
						property: 'invoice_date',
						value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
					},
				},
			},
			{
				displayName: 'Invoice Number',
				name: 'invoiceNumber',
				type: 'string',
				default: '',
				placeholder: 'e.g. INV-7',
				description: 'Number of the invoice',
				routing: {
					send: {
						type: 'query',
						property: 'invoice_number',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Mark or Title',
				name: 'markOrTitle',
				type: 'string',
				default: '',
				placeholder: 'e.g. ACME',
				description: 'Trademark or patent title for the billing line',
				routing: {
					send: {
						type: 'query',
						property: 'mark_or_title',
						value: '={{ $value || undefined }}',
					},
				},
			},
			{
				displayName: 'Professional Fee',
				name: 'professionalFee',
				type: 'number',
				typeOptions: {
					minValue: 0,
					numberPrecision: 2,
				},
				default: 0,
				description: 'Fee of the foreign associate, written as its own line',
				routing: {
					send: {
						type: 'query',
						property: 'professional_fee',
					},
				},
			},
			{
				displayName: 'Tariff Option',
				name: 'tariffOption',
				type: 'string',
				default: '',
				placeholder: 'e.g. base',
				description: 'Filing option of the office tariff',
				routing: {
					send: {
						type: 'query',
						property: 'tariff_option',
						value: '={{ $value || undefined }}',
					},
				},
			},
		],
	},
];
