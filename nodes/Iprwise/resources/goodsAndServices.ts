import type { INodeProperties } from 'n8n-workflow';

export const goodsAndServicesDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['goodsAndServices'],
			},
		},
		options: [
			{
				name: 'Check Nice 2027 Changes',
				value: 'checkNice2027',
				action: 'Check goods and services terms for 2027 changes',
				description:
					'See which goods and services terms are new, deleted or reworded in the Nice Classification from 1 January 2027',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/nice2027',
					},
				},
			},
			{
				name: 'Get Refused Wording',
				value: 'getRefusedWording',
				action: 'Get wording that offices refuse',
				description:
					'List goods and services wording that an office cut or limited in Madrid designations',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/goods_services_terms',
					},
				},
			},
			{
				name: 'Get WIPO Wording',
				value: 'getWipoWording',
				action: 'Get accepted WIPO wording and translations',
				description:
					'Look up terms in the WIPO goods and services manager: class, accepted spellings, translation and office acceptance',
				routing: {
					request: {
						method: 'POST',
						url: '/api/mcp/tools/madrid_goods_services',
					},
				},
			},
		],
		default: 'checkNice2027',
	},
	{
		displayName:
			'This operation needs an IPRwise API key. Create one for free at <a href="https://www.iprwise.com/ai">iprwise.com/ai</a>.',
		name: 'apiKeyNotice',
		type: 'notice',
		default: '',
		displayOptions: {
			show: {
				resource: ['goodsAndServices'],
				operation: ['getRefusedWording', 'getWipoWording'],
			},
		},
	},
	{
		displayName: 'Terms',
		name: 'terms',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. eyeglasses; smartglasses; computer software, recorded',
		description: 'Up to 200 terms in English, separated by semicolons or line breaks',
		routing: {
			send: {
				type: 'query',
				property: 'terms',
			},
		},
		typeOptions: {
			rows: 4,
		},
		displayOptions: {
			show: {
				resource: ['goodsAndServices'],
				operation: ['checkNice2027'],
			},
		},
	},
	{
		displayName: 'Office',
		name: 'office',
		type: 'string',
		default: '',
		placeholder: 'e.g. US, EM, TR or CN',
		description: 'Two-letter WIPO code of the office. Leave empty to list the offices with data.',
		routing: {
			send: {
				type: 'body',
				property: 'office',
				value: '={{ $value || undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['goodsAndServices'],
				operation: ['getRefusedWording'],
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
				resource: ['goodsAndServices'],
				operation: ['getRefusedWording'],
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
				displayName: 'Nice Class',
				name: 'niceClass',
				type: 'number',
				typeOptions: {
					minValue: 1,
					maxValue: 45,
				},
				default: 1,
				description: 'Only this Nice class',
				routing: {
					send: {
						type: 'body',
						property: 'class',
					},
				},
			},
		],
	},
	{
		displayName: 'Terms',
		name: 'terms',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'e.g. downloadable software; 050029',
		description:
			'Up to 30 English terms or 6-digit Nice basic numbers, separated by semicolons or line breaks',
		routing: {
			send: {
				type: 'body',
				property: 'terms',
				value:
					'={{ $value ? (Array.isArray($value) ? $value : $value.split(/[;\\n]+/)).map((v) => String(v).trim()).filter((v) => v) : undefined }}',
			},
		},
		typeOptions: {
			rows: 4,
		},
		displayOptions: {
			show: {
				resource: ['goodsAndServices'],
				operation: ['getWipoWording'],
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
				resource: ['goodsAndServices'],
				operation: ['getWipoWording'],
			},
		},
		options: [
			{
				displayName: 'Language',
				name: 'language',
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
				description: 'Language of the translated wording',
				routing: {
					send: {
						type: 'body',
						property: 'language',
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
				description: 'Only match terms in this Nice class',
				routing: {
					send: {
						type: 'body',
						property: 'class',
					},
				},
			},
			{
				displayName: 'Office',
				name: 'office',
				type: 'string',
				default: '',
				placeholder: 'e.g. US, EM, TR or CN',
				description: 'Two-letter WIPO code of the office whose acceptance to show',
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
