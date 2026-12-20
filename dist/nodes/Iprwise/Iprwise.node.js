"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Iprwise = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class Iprwise {
    description = {
        displayName: 'IPRwise Global IP & WIPO',
        name: 'iprwise',
        icon: 'file:iprwise.svg',
        group: ['transform'],
        version: 1,
        subtitle: '={{$parameter["operation"]}}',
        description: '191-country IP facts & treaties, 12-office statutory deadlines, trademark & WIPO Madrid fees, Nice 2027 audit, WIPO provisional refusals, USPTO/EPO & IP attorneys.',
        defaults: {
            name: 'IPRwise',
        },
        usableAsTool: true,
        inputs: [n8n_workflow_1.NodeConnectionTypes.Main],
        outputs: [n8n_workflow_1.NodeConnectionTypes.Main],
        credentials: [
            {
                name: 'iprwiseApi',
                required: false,
            },
        ],
        requestDefaults: {
            baseURL: 'https://www.iprwise.com',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        },
        properties: [
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                options: [
                    {
                        name: 'Country IP Facts & Treaties (191 Jurisdictions)',
                        value: 'countryFacts',
                        action: 'Get sourced country IP facts and treaty memberships',
                        description: 'Sourced statutory terms, opposition/non-use windows, local agent & POA rules',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/api/ext/lookup/country',
                            },
                        },
                    },
                    {
                        name: 'Calculate Statutory IP Deadline (12 Offices)',
                        value: 'calculateDeadline',
                        action: 'Calculate statutory IP due date skipping weekends and closures',
                        description: 'USPTO, EPO, EUIPO, TR, WIPO, UKIPO, DPMA, JPO, CNIPA, KIPO, CIPO, IPAU',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/api/ext/lookup/deadline',
                            },
                        },
                    },
                    {
                        name: 'Estimate Official Trademark & WIPO Madrid Fees',
                        value: 'estimateFees',
                        action: 'Estimate national trademark fees and WIPO Madrid CHF total',
                        description: 'Official tariffs across 13 IP offices plus WIPO Madrid CHF breakdown',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/api/ext/lookup/fees',
                            },
                        },
                    },
                    {
                        name: 'Check Nice Classification 2027 (NCL 13-2027)',
                        value: 'checkNice2027',
                        action: 'Audit goods and services terms for Nice 2027 changes',
                        description: 'Flags deleted, reworded, or added WIPO NCL(13-2027) entries',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/api/ext/lookup/nice2027',
                            },
                        },
                    },
                    {
                        name: 'Look Up WIPO Madrid Registration (IRN / Brand)',
                        value: 'lookupMadrid',
                        action: 'Look up WIPO Madrid international registration by IRN or mark',
                        description: 'Holder, classes, designations, and provisional refusal records',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/api/ext/lookup/madrid',
                            },
                        },
                    },
                    {
                        name: 'Find Verified IP Attorneys (25,000+ Directory)',
                        value: 'findAttorneys',
                        action: 'Search verified trademark and patent attorneys by country',
                        description: 'KYC-verified IPRwise members listed first with iprwise.com profile links',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/api/ext/lookup/attorneys',
                            },
                        },
                    },
                    {
                        name: 'Invoke Any MCP Tool (32-Tool Bridge)',
                        value: 'callMcpTool',
                        action: 'Call any of the 32 IPRwise read only MCP tools',
                        description: 'Query Madrid provisional refusals, PCT leads, USPTO TSDR/Patent Center, EPO INPADOC dossiers, domain gaps, or renewals (requires IPRwise API Key)',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '=/api/mcp/tools/{{$parameter["mcpToolName"]}}',
                            },
                        },
                    },
                ],
                default: 'countryFacts',
            },
            {
                displayName: 'Query (Country / ISO Code / IRN / Mark)',
                name: 'query',
                type: 'string',
                required: true,
                default: 'Japan',
                placeholder: 'Japan, DE, TR, US — or IRN 1784512',
                displayOptions: {
                    show: {
                        operation: ['countryFacts', 'lookupMadrid'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'q',
                    },
                },
            },
            {
                displayName: 'IP Office',
                name: 'office',
                type: 'options',
                default: 'USPTO',
                options: [
                    { name: 'USPTO (United States)', value: 'USPTO' },
                    { name: 'EPO (European Patent Office)', value: 'EPO' },
                    { name: 'EUIPO (European Union)', value: 'EUIPO' },
                    { name: 'WIPO (Geneva / Madrid)', value: 'WIPO' },
                    { name: 'TÜRKPATENT (TR)', value: 'TR' },
                    { name: 'UKIPO (United Kingdom)', value: 'UKIPO' },
                    { name: 'DPMA (Germany)', value: 'DPMA' },
                    { name: 'JPO (Japan)', value: 'JPO' },
                    { name: 'CNIPA (China)', value: 'CNIPA' },
                    { name: 'KIPO (South Korea)', value: 'KIPO' },
                    { name: 'CIPO (Canada)', value: 'CIPO' },
                    { name: 'IP Australia (IPAU)', value: 'IPAU' },
                ],
                displayOptions: {
                    show: {
                        operation: ['calculateDeadline'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'office',
                    },
                },
            },
            {
                displayName: 'Statutory Event',
                name: 'event',
                type: 'options',
                default: 'paris_tm',
                options: [
                    { name: 'Paris Priority — Trademark / Design (6 Months)', value: 'paris_tm' },
                    { name: 'Paris Priority — Patent (12 Months)', value: 'paris_pat' },
                    { name: 'PCT National Phase (30 Months)', value: 'pct_30' },
                    { name: 'PCT National / Regional Phase (31 Months)', value: 'pct_31' },
                    { name: 'Madrid Provisional Refusal / Opposition (2 Months)', value: 'tm_opposition' },
                    { name: 'Trademark Renewal Grace Period (6 Months)', value: 'tm_renewal' },
                ],
                displayOptions: {
                    show: {
                        operation: ['calculateDeadline'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'event',
                    },
                },
            },
            {
                displayName: 'Trigger / Priority Date (YYYY-MM-DD)',
                name: 'startDate',
                type: 'string',
                required: true,
                default: '',
                placeholder: '2026-12-20',
                displayOptions: {
                    show: {
                        operation: ['calculateDeadline'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'start_date',
                    },
                },
            },
            {
                displayName: 'Target Offices (Comma-Separated ISO Codes)',
                name: 'offices',
                type: 'string',
                required: true,
                default: 'US,EM,GB,TR,JP',
                placeholder: 'US,EM,GB,DE,TR,JP,CN,KR,IN,AU,CA,BR,CH',
                displayOptions: {
                    show: {
                        operation: ['estimateFees'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'offices',
                    },
                },
            },
            {
                displayName: 'Number of Nice Classes (1–45)',
                name: 'classes',
                type: 'number',
                typeOptions: { minValue: 1, maxValue: 45 },
                default: 3,
                displayOptions: {
                    show: {
                        operation: ['estimateFees'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'classes',
                    },
                },
            },
            {
                displayName: 'Madrid Mark in Color',
                name: 'color',
                type: 'boolean',
                default: false,
                displayOptions: {
                    show: {
                        operation: ['estimateFees'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'color',
                    },
                },
            },
            {
                displayName: 'Goods & Services Terms (Comma-Separated)',
                name: 'terms',
                type: 'string',
                required: true,
                default: 'eyeglasses, smartglasses, essential oils',
                displayOptions: {
                    show: {
                        operation: ['checkNice2027'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'terms',
                    },
                },
            },
            {
                displayName: 'Country',
                name: 'attorneyCountry',
                type: 'string',
                required: true,
                default: 'Turkey',
                placeholder: 'Turkey, Japan, DE, US, VN',
                displayOptions: {
                    show: {
                        operation: ['findAttorneys'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'country',
                    },
                },
            },
            {
                displayName: 'Practice Area',
                name: 'practice',
                type: 'options',
                default: 'any',
                options: [
                    { name: 'Any (Trademark & Patent)', value: 'any' },
                    { name: 'Trademark', value: 'trademark' },
                    { name: 'Patent', value: 'patent' },
                ],
                displayOptions: {
                    show: {
                        operation: ['findAttorneys'],
                    },
                },
                routing: {
                    send: {
                        type: 'query',
                        property: 'practice',
                    },
                },
            },
            {
                displayName: 'MCP Tool Name',
                name: 'mcpToolName',
                type: 'options',
                default: 'madrid_refusals',
                options: [
                    { name: 'madrid_refusals — WIPO Madrid Provisional Refusals Watch', value: 'madrid_refusals' },
                    { name: 'pct_national_phase_leads — Upcoming 30/31m PCT Entries', value: 'pct_national_phase_leads' },
                    { name: 'competitor_filings — Competitor WIPO Filings Watch', value: 'competitor_filings' },
                    { name: 'uspto_trademark_status — Official USPTO TSDR Status', value: 'uspto_trademark_status' },
                    { name: 'uspto_trademark_proceedings — USPTO TTAB & TMA Proceedings', value: 'uspto_trademark_proceedings' },
                    { name: 'uspto_patent_search — USPTO Patent File Wrapper Search', value: 'uspto_patent_search' },
                    { name: 'uspto_patent_dossier — USPTO Patent Prosecution Dossier', value: 'uspto_patent_dossier' },
                    { name: 'epo_patent_search — EPO OPS Worldwide Patent Search', value: 'epo_patent_search' },
                    { name: 'epo_patent_dossier — EPO INPADOC Family & Legal Status', value: 'epo_patent_dossier' },
                    { name: 'madrid_goods_services — WIPO MGS Translation & Office Acceptance', value: 'madrid_goods_services' },
                    { name: 'madrid_office_scorecard — Office Refusal Rates & Top Classes', value: 'madrid_office_scorecard' },
                    { name: 'filing_routes — Batch Treaty Route Verification (Up to 25 Countries)', value: 'filing_routes' },
                    { name: 'hague_designs — WIPO Hague International Industrial Designs', value: 'hague_designs' },
                    { name: 'non_use_candidates — Non-Use Cancellation Candidates', value: 'non_use_candidates' },
                    { name: 'madrid_renewals — Upcoming WIPO Madrid Renewals', value: 'madrid_renewals' },
                    { name: 'domain_gaps — Brand Domain Gap Watch', value: 'domain_gaps' },
                    { name: 'open_tasks — Open Reciprocity & IP Tasks on IPRwise', value: 'open_tasks' },
                ],
                displayOptions: {
                    show: {
                        operation: ['callMcpTool'],
                    },
                },
            },
            {
                displayName: 'Tool Arguments (JSON Object)',
                name: 'toolArguments',
                type: 'json',
                default: '{"office":"US","limit":10}',
                description: 'JSON object matching the selected IPRwise MCP tool input schema',
                displayOptions: {
                    show: {
                        operation: ['callMcpTool'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        value: '={{JSON.parse($value)}}',
                    },
                },
            },
        ],
    };
}
exports.Iprwise = Iprwise;
