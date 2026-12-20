"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IprwiseApi = void 0;
class IprwiseApi {
    name = 'iprwiseApi';
    displayName = 'IPRwise API';
    documentationUrl = 'https://www.iprwise.com/ai';
    properties = [
        {
            displayName: 'Personal MCP API Key (iprw_key_...)',
            name: 'apiKey',
            type: 'string',
            typeOptions: { password: true },
            default: '',
            placeholder: 'iprw_key_...',
            description: 'Generate a free Personal MCP API Key at https://www.iprwise.com/ai (required for the 32-tool MCP REST bridge; instant lookup operations work even without a key).',
        },
    ];
    authenticate = {
        type: 'generic',
        properties: {
            headers: {
                Authorization: '=Bearer {{$credentials.apiKey}}',
            },
        },
    };
    test = {
        request: {
            baseURL: 'https://www.iprwise.com',
            url: '/api/ext/lookup/country',
            method: 'GET',
            qs: {
                q: 'US',
            },
        },
    };
}
exports.IprwiseApi = IprwiseApi;
