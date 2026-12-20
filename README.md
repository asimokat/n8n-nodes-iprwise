# n8n-nodes-iprwise

Official [n8n](https://n8n.io/) community node for **[IPRwise Global IP & WIPO Intelligence](https://www.iprwise.com/ai)** — read-only IP reference data across **191 jurisdictions**, deterministic statutory deadlines (**12 IP offices**), official trademark fees & WIPO Madrid CHF calculator (**13 offices**), **Nice Classification 2027 (NCL 13-2027)** compliance checks, **WIPO Madrid Gazette & provisional refusals**, **USPTO TSDR / Patent Center**, **EPO OPS / INPADOC**, and **25,000+ IP attorneys**.

Built with **zero runtime dependencies** and n8n's declarative `routing` specification (`usableAsTool: true` for n8n AI Agent workflows) to meet all **n8n Verified Community Nodes** requirements.

> *Reference information backed by official IP office sources — not legal advice.*

## Example Automation Workflows

1. **Daily WIPO Madrid Provisional Refusal Alert:** Cron (08:30) → `IPRwise (Invoke MCP Tool: madrid_refusals)` → Filter by designated office (`US`, `EM`, `TR`, `JP`) → Push to Slack / Teams / HubSpot CRM.
2. **Pre-Filing Nice 2027 Goods & Services Gate:** Webhook / Form → `IPRwise (Check Nice Classification 2027)` → Flag deleted or reworded NCL(13-2027) terms before filing.
3. **Automated Statutory Deadline Calculation:** Clio / Email Webhook → `IPRwise (Calculate Statutory IP Deadline)` → Create Outlook / Google Calendar deadline reminder.

## Credentials

Instant lookup operations work out of the box. For the 32-tool MCP bridge (`madrid_refusals`, `pct_national_phase_leads`, `uspto_*`, `epo_*`), generate a free Personal MCP API Key (`iprw_key_...`) at [https://www.iprwise.com/ai](https://www.iprwise.com/ai).

## License

[MIT](LICENSE)
