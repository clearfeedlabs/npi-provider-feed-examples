# NPI Provider Registry Feed: examples

New, updated, reactivated and deactivated US healthcare providers every week from the official CMS NPPES data dissemination files, with field-level before-and-after changes: practice address, specialty (taxonomy), name, credential, license, phone, mailing address, other names, authorized official and organization structure. Schedule changes mode to get only weeks you have not seen, and add an NPI watchlist for daily checks.

This repo shows how to call the [NPI Provider Registry Feed](https://apify.com/clearfeedlabs/npi-provider-feed) Apify Actor from JavaScript or Python, and what the output looks like.

**Data: CMS NPPES** weekly and monthly FOIA-disclosable dissemination files plus the public NPI Registry API. Following CMS guidance, deactivated NPIs are shown with only the NPI and the deactivation date. Issuing an NPI does not validate licensing or credentialing. Outreach must follow TCPA, CAN-SPAM, HIPAA and other laws that apply to you.

## Use cases
- Healthcare sales and recruiting: newly enumerated providers and practices by state, ZIP and specialty
- Provider data, credentialing and payer network teams: address, specialty and license changes
- Medical device, pharma and health IT territory teams: new practices and relocations
- Compliance: deactivated NPIs in your provider lists

## Quick start
1. Create a free Apify account and copy your API token from Settings > Integrations.
2. Set it as an environment variable: `export APIFY_TOKEN=...` (never commit it).
3. Edit `input.json`, then run one of:
   - JavaScript: `npm i apify-client && node run.mjs`
   - Python: `pip install apify-client && python run.py`

In changes mode each run returns only the weekly files not reported before. A weekly Apify Schedule (Tuesday or Wednesday) works well.

## Files
- `input.json`: changes mode for new and changed dentists in Texas
- `run.mjs`, `run.py`: call the Actor and print provider changes
- `sample-output.json`: a week-summary row and provider rows from a real run

## Pricing
$3.00 per 1,000 provider rows (pay per event) plus $0.00005 per run start. Summary, no-change, not-found and error rows are free. See the [Actor page](https://apify.com/clearfeedlabs/npi-provider-feed) for details.

## Related
- [Company Contact & Enrichment](https://apify.com/clearfeedlabs/company-contact-enrichment)
- [New Business Formation Feed](https://apify.com/clearfeedlabs/new-business-formation-feed)
- [Form D Funding Feed](https://apify.com/clearfeedlabs/form-d-funding-feed)
- [SEC EDGAR Filings Monitor](https://apify.com/clearfeedlabs/sec-filings-monitor)

Questions or bugs: open an issue in the Actor's Issues tab on Apify.
