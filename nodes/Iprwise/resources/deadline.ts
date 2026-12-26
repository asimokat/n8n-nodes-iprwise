import type { INodeProperties } from 'n8n-workflow';

export const deadlineDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: {
			show: {
				resource: ['deadline'],
			},
		},
		options: [
			{
				name: 'Calculate',
				value: 'calculate',
				action: 'Calculate an IP deadline',
				description:
					'Get the last day of a statutory period at 12 offices, moved past weekends and office closure days',
				routing: {
					request: {
						method: 'GET',
						url: '/api/ext/lookup/deadline',
					},
				},
			},
		],
		default: 'calculate',
	},
	{
		displayName: 'Office',
		name: 'office',
		type: 'options',
		options: [
			{
				name: 'Australia (IP Australia)',
				value: 'IPAU',
			},
			{
				name: 'Canada (CIPO)',
				value: 'CIPO',
			},
			{
				name: 'China (CNIPA)',
				value: 'CNIPA',
			},
			{
				name: 'European Patent Office (EPO)',
				value: 'EPO',
			},
			{
				name: 'European Union (EUIPO)',
				value: 'EUIPO',
			},
			{
				name: 'Germany (DPMA)',
				value: 'DPMA',
			},
			{
				name: 'Japan (JPO)',
				value: 'JPO',
			},
			{
				name: 'South Korea (KIPO)',
				value: 'KIPO',
			},
			{
				name: 'Türkiye (TÜRKPATENT)',
				value: 'TR',
			},
			{
				name: 'United Kingdom (UKIPO)',
				value: 'UKIPO',
			},
			{
				name: 'United States (USPTO)',
				value: 'USPTO',
			},
			{
				name: 'WIPO',
				value: 'WIPO',
			},
		],
		default: 'USPTO',
		description: 'Office where the period runs',
		routing: {
			send: {
				type: 'query',
				property: 'office',
			},
		},
		displayOptions: {
			show: {
				resource: ['deadline'],
				operation: ['calculate'],
			},
		},
	},
	{
		displayName: 'Event',
		name: 'event',
		type: 'options',
		options: [
			{
				name: 'Custom Number of Months',
				value: 'custom',
			},
			{
				name: 'EPO Rule 71(3) Communication',
				value: 'epo_r71_4',
				description: '4 months',
			},
			{
				name: 'Madrid Provisional Refusal: Reply',
				value: 'madrid_ref_2',
				description: 'Period set by the refusing office',
			},
			{
				name: 'Paris Priority: Patent',
				value: 'paris_pt',
				description: '12 months',
			},
			{
				name: 'Paris Priority: Trademark or Design',
				value: 'paris_tm',
				description: '6 months',
			},
			{
				name: 'PCT National or Regional Phase',
				value: 'pct',
				description: '30 or 31 months, set by the office',
			},
			{
				name: 'Trademark Renewal: Grace Period',
				value: 'tm_renewal_6',
				description: '6 months',
			},
			{
				name: 'USPTO Office Action: Reply',
				value: 'uspto_oa_3',
				description: '3 months',
			},
		],
		default: 'paris_tm',
		description:
			'What starts the period. If the office does not have this event, the answer lists the events it has.',
		routing: {
			send: {
				type: 'query',
				property: 'event',
			},
		},
		displayOptions: {
			show: {
				resource: ['deadline'],
				operation: ['calculate'],
			},
		},
	},
	{
		displayName: 'Start Date',
		name: 'startDate',
		type: 'dateTime',
		required: true,
		default: '',
		description:
			'First filing date for priority, priority date for PCT, notification date for a reply, expiry date for a renewal',
		routing: {
			send: {
				type: 'query',
				property: 'start_date',
				value: '={{ $value ? $value.toString().slice(0, 10) : undefined }}',
			},
		},
		displayOptions: {
			show: {
				resource: ['deadline'],
				operation: ['calculate'],
			},
		},
	},
	{
		displayName: 'Start Date Is',
		name: 'startDateType',
		type: 'options',
		options: [
			{
				name: 'Date on the Letter of the Office',
				value: 'office',
			},
			{
				name: 'WIPO Notification Date',
				value: 'wipo',
			},
		],
		default: 'wipo',
		description:
			'Some offices count from the WIPO notification, others from the date on their own letter',
		routing: {
			send: {
				type: 'query',
				property: 'date_type',
			},
		},
		displayOptions: {
			show: {
				resource: ['deadline'],
				operation: ['calculate'],
				event: ['madrid_ref_2'],
			},
		},
	},
	{
		displayName: 'Refusal Based On',
		name: 'refusalBasis',
		type: 'options',
		options: [
			{
				name: 'Examination by the Office',
				value: 'ex_officio',
			},
			{
				name: 'Opposition by a Third Party',
				value: 'opposition',
			},
		],
		default: 'ex_officio',
		description:
			'An opposition can have a different period. Without a verified period no date is returned and the answer says why.',
		routing: {
			send: {
				type: 'query',
				property: 'basis',
			},
		},
		displayOptions: {
			show: {
				resource: ['deadline'],
				operation: ['calculate'],
				event: ['madrid_ref_2'],
			},
		},
	},
	{
		displayName: 'Months',
		name: 'months',
		type: 'number',
		typeOptions: {
			minValue: 1,
			maxValue: 240,
		},
		default: 2,
		description: 'Length of the period in months',
		routing: {
			send: {
				type: 'query',
				property: 'months',
			},
		},
		displayOptions: {
			show: {
				resource: ['deadline'],
				operation: ['calculate'],
				event: ['custom'],
			},
		},
	},
];
