#!/usr/bin/env python
import argparse
import json
import os
import sys
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List

# Add local src path for imports.
LOCAL_SRC_PATH = os.path.join(os.path.dirname(__file__), "src")
if LOCAL_SRC_PATH not in sys.path:
    sys.path.insert(0, LOCAL_SRC_PATH)

from sensors.x_url_enricher import (  # noqa: E402
    enrich_tweet_urls,
    extract_status_urls_from_file,
)


def _default_output_json(input_file: Path) -> Path:
    return input_file.with_name(f"{input_file.stem}_tweet_details.json")


def _default_output_md(input_file: Path) -> Path:
    return input_file.with_name(f"{input_file.stem}_tweet_details.md")


def _render_markdown_report(payload: Dict[str, Any]) -> str:
    lines: List[str] = []
    lines.append("# X URL Enrichment Report")
    lines.append("")
    lines.append(f"- Generated at: {payload['generated_at']}")
    lines.append(f"- Source file: {payload['source_file']}")
    lines.append(f"- Total URLs: {payload['total_urls']}")
    lines.append(f"- Success: {payload['success_count']}")
    lines.append(f"- Failed: {payload['failed_count']}")
    lines.append("")
    lines.append("---")
    lines.append("")

    for idx, item in enumerate(payload["items"], start=1):
        lines.append(f"## {idx}. {item['url']}")
        if item["status"] != "ok":
            lines.append(f"- Status: error")
            lines.append(f"- Error: {item.get('error', 'unknown')}")
            lines.append("")
            continue

        tweet = item["tweet"]
        author = tweet.get("author", {})
        lines.append("- Status: ok")
        lines.append(f"- Tweet ID: {item.get('tweet_id', '')}")
        lines.append(
            f"- Author: {author.get('name', 'Unknown')} (@{author.get('screen_name', 'unknown')})"
        )
        lines.append(f"- Created at: {tweet.get('created_at', '')}")
        lines.append(
            "- Metrics: "
            f"likes={tweet.get('like_count', 0)}, "
            f"replies={tweet.get('reply_count', 0)}, "
            f"retweets={tweet.get('retweet_count', 0)}, "
            f"views={tweet.get('view_count', 0)}"
        )
        lines.append("")
        lines.append("### Text")
        lines.append("")
        text = (tweet.get("full_text") or tweet.get("text") or "").strip()
        lines.append(text if text else "(empty)")
        lines.append("")

        media = tweet.get("media", [])
        if media:
            lines.append("### Media")
            lines.append("")
            for m in media:
                media_type = m.get("type", "")
                media_url = m.get("video_url") or m.get("media_url") or m.get("url", "")
                lines.append(f"- {media_type}: {media_url}")
            lines.append("")

        quoted = tweet.get("quoted_tweet")
        if quoted:
            q_author = quoted.get("author", {})
            lines.append("### Quoted Tweet")
            lines.append("")
            lines.append(
                f"- Author: {q_author.get('name', 'Unknown')} "
                f"(@{q_author.get('screen_name', 'unknown')})"
            )
            q_text = (quoted.get("full_text") or quoted.get("text") or "").strip()
            lines.append(f"- Text: {q_text if q_text else '(empty)'}")
            lines.append("")

    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Enrich X status URLs from a pasted Grok result file."
    )
    parser.add_argument(
        "input_file",
        type=str,
        help="Input file path, e.g. reports/x/2026-02-03/clawbot.md",
    )
    parser.add_argument("--output-json", type=str, help="Output json path")
    parser.add_argument("--output-md", type=str, help="Output markdown path")
    parser.add_argument("--cookie", type=str, help="Optional full x.com cookie string")
    parser.add_argument("--timeout", type=float, default=20.0, help="Request timeout")
    parser.add_argument(
        "--extract-only",
        action="store_true",
        help="Only parse and print URLs, no network calls",
    )
    args = parser.parse_args()

    input_path = Path(args.input_file).resolve()
    if not input_path.exists():
        raise FileNotFoundError(f"Input file not found: {input_path}")

    urls = extract_status_urls_from_file(str(input_path))
    print(f"[INFO] extracted {len(urls)} url(s) from {input_path}")
    for url in urls:
        print(f"  - {url}")

    if args.extract_only:
        return

    items = enrich_tweet_urls(urls, cookie=args.cookie, timeout=args.timeout)
    success_count = sum(1 for i in items if i["status"] == "ok")
    failed_count = len(items) - success_count

    payload: Dict[str, Any] = {
        "generated_at": datetime.now().isoformat(),
        "source_file": str(input_path),
        "total_urls": len(urls),
        "success_count": success_count,
        "failed_count": failed_count,
        "items": items,
    }

    output_json = Path(args.output_json).resolve() if args.output_json else _default_output_json(input_path)
    output_md = Path(args.output_md).resolve() if args.output_md else _default_output_md(input_path)
    output_json.parent.mkdir(parents=True, exist_ok=True)
    output_md.parent.mkdir(parents=True, exist_ok=True)

    with open(output_json, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    with open(output_md, "w", encoding="utf-8") as f:
        f.write(_render_markdown_report(payload))

    print(f"[DONE] json saved: {output_json}")
    print(f"[DONE] markdown saved: {output_md}")
    print(f"[DONE] success={success_count}, failed={failed_count}")


if __name__ == "__main__":
    main()
