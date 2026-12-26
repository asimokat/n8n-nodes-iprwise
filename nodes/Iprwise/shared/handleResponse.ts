import {
	NodeApiError,
	type IDataObject,
	type IExecuteSingleFunctions,
	type IN8nHttpFullResponse,
	type INodeExecutionData,
	type JsonObject,
} from 'n8n-workflow';

/**
 * Turns the API's error replies into n8n errors that show the reason, and keeps only the result of
 * a successful call: `content` repeats `text`, and `structuredContent` is the card for chat apps.
 */
export async function handleResponse(
	this: IExecuteSingleFunctions,
	items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	if (response.statusCode < 400) {
		return items.map((item) => {
			const json = { ...item.json };
			if (typeof json.tool === 'string') {
				delete json.content;
				delete json.structuredContent;
			}
			return { ...item, json };
		});
	}

	const body = (response.body ?? {}) as IDataObject;
	const reason = [body.message, body.error_description, body.error].find(
		(value) => typeof value === 'string' && value !== '',
	) as string | undefined;

	throw new NodeApiError(this.getNode(), body as JsonObject, {
		httpCode: String(response.statusCode),
		message:
			response.statusCode === 401
				? 'This operation needs a valid IPRwise API key'
				: (reason ?? 'IPRwise could not complete the request'),
		description:
			response.statusCode === 401
				? 'Create a key for free at https://www.iprwise.com/ai and select it as the credential of this node'
				: undefined,
	});
}
