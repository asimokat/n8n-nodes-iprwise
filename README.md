# n8n-nodes-iprwise

This is the official n8n community node for [IPRwise](https://www.iprwise.com/ai), a global network of IP attorneys.
It brings checked intellectual property data into your workflows: IP facts of 191 countries, statutory deadlines, official
trademark fees, WIPO Madrid refusals and renewals, Hague designs, PCT deadlines, and EPO and USPTO records.

The node has no runtime dependencies, works as a tool for n8n AI agents and only reads data. Eight operations work without an account.

[Installation](#installation) | [Credentials](#credentials) | [Operations](#operations) | [Example workflows](#example-workflows) | [Output](#output) | [Madrid refusal periods](#madrid-refusal-periods) | [Limits](#limits) | [Privacy and support](#privacy-and-support) | [Version history](CHANGELOG.md)

## Installation

In n8n open **Settings > Community Nodes > Install** and enter `n8n-nodes-iprwise`. See the
[n8n guide](https://docs.n8n.io/integrations/community-nodes/installation/) for other ways to install community nodes.

## Credentials

Operations marked **No** in the table below work without a credential. For the others:

1. Sign in at [iprwise.com/ai](https://www.iprwise.com/ai) and create a personal key for free. It starts with `iprw_key_`.
2. In n8n create an **IPRwise API** credential and paste the key. The connection test does not use your daily limit.

## Operations

| Resource                | Operation                    | What it does                                                                                                                                    | Key |
| ----------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | --- |
| Attorney                | Get Profile                  | Retrieve the public profile of an attorney found with Search                                                                                    | Yes |
|                         | Get Top Representatives      | Rank law firms by new Madrid filings and designations in the last 30 days                                                                       | Yes |
|                         | Search                       | Find trademark and patent attorneys in a country, verified IPRwise members first                                                                | No  |
| Country                 | Compare Filing Routes        | See which countries can be reached through Paris, PCT, Madrid, Hague, EU, EPO, EAPO, OAPI and ARIPO                                             | Yes |
|                         | Get IP Facts                 | Terms, opposition and non-use periods, local agent and power of attorney rules of 191 countries, with sources                                   | No  |
| Deadline                | Calculate                    | Get the last day of a statutory period at 12 offices, moved past weekends and office closure days                                               | No  |
| Design                  | Get Hague Designs            | List international designs that designate an office: newest, expiring, refused or without a representative                                      | Yes |
| EPO Patent              | Get Dossier                  | Bibliographic data, worldwide INPADOC family and legal status events of a publication                                                           | Yes |
|                         | Search                       | Search published patents of 100+ authorities through EPO Open Patent Services. Fill in at least one field.                                      | Yes |
| Goods and Services Term | Check Nice 2027 Changes      | See which goods and services terms are new, deleted or reworded in the Nice Classification from 1 January 2027                                  | No  |
|                         | Get Refused Wording          | List goods and services wording that an office cut or limited in Madrid designations                                                            | Yes |
|                         | Get WIPO Wording             | Look up terms in the WIPO goods and services manager: class, accepted spellings, translation and office acceptance                              | Yes |
| Madrid Mark             | Get Domain Gaps              | New Madrid designations whose local country domain looks free. Shows the office of your IPRwise profile country.                                | Yes |
|                         | Get Expansions               | New international registrations and subsequent designations, by designated office or word                                                       | Yes |
|                         | Get Non-Use Candidates       | Registrations old enough to be attacked for non-use in a jurisdiction. A candidate is not proof of non-use.                                     | Yes |
|                         | Get Office List              | Daily lists such as lapsed marks, transformations and declarations due. Shows the office of your IPRwise profile country.                       | Yes |
|                         | Get Renewals Due             | Registrations that expire in the next months or are in the grace period. Shows the office of your IPRwise profile country.                      | Yes |
|                         | Get Watch Matches            | New Madrid marks similar to the terms on your IPRwise watch list, with opposition deadlines                                                     | Yes |
|                         | Get by Holder                | New registrations, new designations and the Madrid portfolio of a company or brand                                                              | Yes |
|                         | Get by Representative        | Marks, open refusals and renewals of a law firm. Shows the office of your IPRwise profile country.                                              | Yes |
|                         | Look Up                      | Get an international registration by its number, or find registrations by the start of the mark                                                 | No  |
|                         | Search by Logo               | Find figurative marks by Vienna Classification codes                                                                                            | Yes |
| Madrid Refusal          | Build Response Pack          | Last day to reply by the rule of the refusing office, wording check, local agent rules and attorneys. Enter a registration number or an office. | No  |
|                         | Get Many                     | New provisional refusals with holder, representative and the last day to reply                                                                  | Yes |
|                         | Get Office Scorecard         | How often an office refuses Madrid designations, how refusals end and how long it takes                                                         | Yes |
| News                    | Get Many                     | Fee changes, new laws, treaty accessions and practice changes of IP offices, with official sources                                              | Yes |
| Official Fee            | Audit Invoice                | Compare the billed official fee with the tariff of the office and get LEDES 1998B lines                                                         | No  |
|                         | Estimate                     | Government filing fees of 13 offices, national and through the Madrid System in CHF                                                             | No  |
| PCT Application         | Get National Phase Deadlines | PCT applications whose national phase deadline at an office is close                                                                            | Yes |
|                         | Track Applicant              | PCT applications, Madrid marks and open refusals of a company, university or inventor                                                           | Yes |
| Task                    | Get Many                     | Open instructions on IPRwise that attorneys can bid for                                                                                         | Yes |
| US Patent               | Format IDS Citations         | Sort, clean and format up to 50 citations into the sections of form PTO/SB/08                                                                   | Yes |
|                         | Get Dossier                  | Metadata, recorded assignments, continuity and prosecution history of a US patent or application                                                | Yes |
|                         | Search                       | Search the Patent File Wrapper of the USPTO. Fill in at least one field.                                                                        | Yes |
| US Trademark            | Get Status                   | Live USPTO status, owner, classes, goods and services and prosecution history                                                                   | Yes |
|                         | Search Proceedings           | Search expungement, reexamination and petition decisions of the USPTO. Fill in at least one field.                                              | Yes |

Office codes are the two-letter codes of WIPO, for example `US`, `EM` (European Union), `GB`, `CN` or `TR`.

## Example workflows

**Refusal alert.** Schedule Trigger (daily) > IPRwise (_Madrid Refusal: Get Many_, refusing office = your office) > Slack. You see new provisional refusals with the last day to reply.

**Refusal triage.** Email Trigger > IPRwise (_Madrid Refusal: Build Response Pack_, registration number from the email) > your case system. The pack holds the deadline, the wording check, local agent rules and attorneys.

**Nice 2027 check before filing.** Form Trigger > IPRwise (_Goods and Services Term: Check Nice 2027 Changes_) > If (`{{ $json.counts.deleted + $json.counts.reworded > 0 }}`) > Send Email.

**Invoice check.** Google Drive Trigger (new invoice) > Extract From File > IPRwise (_Official Fee: Audit Invoice_) > Google Sheets. The answer flags fees above the official tariff and adds LEDES 1998B lines.

**IP assistant.** Connect the node to the Tool input of an AI Agent and let it look up country rules, deadlines and patents with their official sources.

## Output

Operations without a key return structured fields. Operations with a key return `text`, a readable result with official source links, and `tool`, the name of the IPRwise tool.

## Madrid refusal periods

There is no single reply period for a Madrid provisional refusal. China gives 15 days, the EUIPO 2 months, the USPTO 6 months, and the day the period starts also differs.
The node therefore asks which date you have and whether the refusal is based on an opposition. Where no verified period exists, it returns no date and says why.
Always check the last day against the refusal document.

## Limits

Operations without a key: 120 requests in 15 minutes from one address, 30 for Madrid lookups and response packs. Operations with a key use the daily limit of your IPRwise account, which resets at 00:00 UTC.

This is reference information, not legal advice.

## Privacy and support

The node sends only the fields you fill in to `https://www.iprwise.com`, together with your key if you use one.
[Privacy](https://www.iprwise.com/privacy) | [Terms](https://www.iprwise.com/terms) | [Report an issue](https://github.com/asimokat/n8n-nodes-iprwise/issues) | info@iprwise.com

## Compatibility

Tested with n8n 2.50.

## License

[MIT](LICENSE)
