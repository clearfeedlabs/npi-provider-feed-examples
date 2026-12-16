# pip install apify-client  |  APIFY_TOKEN=... python run.py
import json, os, pathlib
from apify_client import ApifyClient
client = ApifyClient(os.environ["APIFY_TOKEN"])
run_input = json.loads((pathlib.Path(__file__).parent / "input.json").read_text())
run = client.actor("clearfeedlabs/npi-provider-feed").call(run_input=run_input)
items = list(client.dataset(run["defaultDatasetId"]).iterate_items())
rows = [i for i in items if i.get("rowType") == "provider-change"]
print(f"Got {len(rows)} provider rows ({len(items) - len(rows)} free summary/status rows)")
for r in rows[:10]:
    addr = r.get("practiceAddress") or {}
    what = (" changed: " + ", ".join(r["changedFields"])) if r.get("changedFields") else ""
    print(f"- {r['changeType']} NPI {r['npi']} {r.get('name') or ''} ({addr.get('city') or ''}, {addr.get('state') or ''}){what}")
print("Source: CMS NPPES")
