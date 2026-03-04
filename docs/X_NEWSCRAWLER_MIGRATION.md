# NewsCrawler -> Intel_Briefing: X Tweet Enrichment Migration

This note documents what was migrated from `/Users/zhouqingyi/repos/NewsCrawler`
and how to use it with the fixed file workflow
(`reports/x/YYYY-MM-DD/clawbot.md` pasted from Grok).

## What was migrated

Source logic in NewsCrawler:

- `news_crawler/twitter_news/twitter_client.py`
- `news_crawler/twitter_news/twitter_types.py`

Migrated into this repo as:

- `src/sensors/x_url_enricher.py`
- `run_x_url_enrich.py`

Core migrated capabilities:

1. Extract tweet/status id from `x.com` / `twitter.com` URLs
2. Fetch tweet by internal GraphQL `TweetResultByRestId`
3. Guest token mode first (public tweet)
4. Optional cookie auth fallback (`auth_token` + `ct0`)
5. Parse long text (`note_tweet`), article text, media, quoted tweet
6. Output structured JSON for each URL

## Fixed-file workflow

1. Paste Grok results into:
   - `reports/x/2026-02-03/clawbot.md`
2. Run extraction only (no network), verify URLs:

```bash
python run_x_url_enrich.py reports/x/2026-02-03/clawbot.md --extract-only
```

3. Run full enrichment:

```bash
python run_x_url_enrich.py reports/x/2026-02-03/clawbot.md
```

Default outputs:

- `reports/x/2026-02-03/clawbot_tweet_details.json`
- `reports/x/2026-02-03/clawbot_tweet_details.md`

## Optional cookie auth

If guest mode cannot access some tweets, provide cookie auth.

Option A: env var with full cookie string

```bash
export TWITTER_COOKIE='guest_id=...; auth_token=...; ct0=...; ...'
```

Option B: split vars

```bash
export TWITTER_AUTH_TOKEN='...'
export TWITTER_CT0='...'
```

Option C: one-off argument

```bash
python run_x_url_enrich.py reports/x/2026-02-03/clawbot.md --cookie 'auth_token=...; ct0=...'
```

## Notes

- This does not require paid X API access.
- It relies on internal endpoints, so breakage risk exists when X changes request shape.
- Keep cookie out of git and logs.
