import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { handleResponse } from './shared/handleResponse';
import { attorneyDescription } from './resources/attorney';
import { countryDescription } from './resources/country';
import { deadlineDescription } from './resources/deadline';
import { designDescription } from './resources/design';
import { epoPatentDescription } from './resources/epoPatent';
import { goodsAndServicesDescription } from './resources/goodsAndServices';
import { madridMarkDescription } from './resources/madridMark';
import { madridRefusalDescription } from './resources/madridRefusal';
import { newsDescription } from './resources/news';
import { officialFeeDescription } from './resources/officialFee';
import { pctApplicationDescription } from './resources/pctApplication';
import { taskDescription } from './resources/task';
import { usPatentDescription } from './resources/usPatent';
import { usTrademarkDescription } from './resources/usTrademark';

export class Iprwise implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'IPRwise',
		name: 'iprwise',
		icon: 'file:iprwise.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Check IP facts, deadlines and official fees, watch WIPO Madrid refusals and search EPO and USPTO records',
		defaults: { name: 'IPRwise' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'iprwiseApi', required: false }],
		requestDefaults: {
			baseURL: 'https://www.iprwise.com',
			headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
			ignoreHttpStatusErrors: true,
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Attorney',
						value: 'attorney',
					},
					{
						name: 'Country',
						value: 'country',
					},
					{
						name: 'Deadline',
						value: 'deadline',
					},
					{
						name: 'Design',
						value: 'design',
					},
					{
						name: 'EPO Patent',
						value: 'epoPatent',
					},
					{
						name: 'Goods and Services Term',
						value: 'goodsAndServices',
					},
					{
						name: 'Madrid Mark',
						value: 'madridMark',
					},
					{
						name: 'Madrid Refusal',
						value: 'madridRefusal',
					},
					{
						name: 'News',
						value: 'news',
					},
					{
						name: 'Official Fee',
						value: 'officialFee',
					},
					{
						name: 'PCT Application',
						value: 'pctApplication',
					},
					{
						name: 'Task',
						value: 'task',
					},
					{
						name: 'US Patent',
						value: 'usPatent',
					},
					{
						name: 'US Trademark',
						value: 'usTrademark',
					},
				],
				default: 'madridRefusal',
				routing: { output: { postReceive: [handleResponse] } },
			},
			...attorneyDescription,
			...countryDescription,
			...deadlineDescription,
			...designDescription,
			...epoPatentDescription,
			...goodsAndServicesDescription,
			...madridMarkDescription,
			...madridRefusalDescription,
			...newsDescription,
			...officialFeeDescription,
			...pctApplicationDescription,
			...taskDescription,
			...usPatentDescription,
			...usTrademarkDescription,
		],
	};
}
