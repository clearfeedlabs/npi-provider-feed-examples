// npm i apify-client  |  APIFY_TOKEN=... node run.mjs
import { ApifyClient } from 'apify-client';
import { readFileSync } from 'node:fs';
const client = new ApifyClient({ token: process.env.APIFY_TOKEN });
const input = JSON.parse(readFileSync(new URL('./input.json', import.meta.url)));
const run = await client.actor('clearfeedlabs/npi-provider-feed').call(input);
const { items } = await client.dataset(run.defaultDatasetId).listItems();
const rows = items.filter((i) => i.rowType === 'provider-change');
console.log(`Got ${rows.length} provider rows (${items.length - rows.length} free summary/status rows)`);
for (const r of rows.slice(0, 10)) {
  const what = r.changedFields?.length ? ' changed: ' + r.changedFields.join(', ') : '';
  console.log(`- ${r.changeType} NPI ${r.npi} ${r.name ?? ''} (${r.practiceAddress?.city ?? ''}, ${r.practiceAddress?.state ?? ''})${what}`);
}
console.log('Source: CMS NPPES');
