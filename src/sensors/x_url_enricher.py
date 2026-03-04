import json
import os
import re
from dataclasses import asdict, dataclass, field
from typing import Any, Dict, List, Optional
from urllib.parse import quote, urlsplit, urlunsplit

import httpx

# X internal bearer token used by web clients.
BEARER_TOKEN = (
    "AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D"
    "1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA"
)

# GraphQL endpoint and query id for TweetResultByRestId.
BASE_URL = "https://x.com/i/api/graphql"
GUEST_TOKEN_URL = "https://api.x.com/1.1/guest/activate.json"
TWEET_RESULT_QUERY_ID = "Xl5pC_lBk_gcO2ItU39DQw"

# Feature flags copied from working NewsCrawler implementation.
FEATURES = {
    "creator_subscriptions_tweet_preview_api_enabled": True,
    "communities_web_enable_tweet_community_results_fetch": True,
    "c9s_tweet_anatomy_moderator_badge_enabled": True,
    "articles_preview_enabled": True,
    "responsive_web_edit_tweet_api_enabled": True,
    "graphql_is_translatable_rweb_tweet_is_translatable_enabled": True,
    "view_counts_everywhere_api_enabled": True,
    "longform_notetweets_consumption_enabled": True,
    "responsive_web_twitter_article_tweet_consumption_enabled": True,
    "tweet_awards_web_tipping_enabled": False,
    "creator_subscriptions_quote_tweet_preview_enabled": False,
    "freedom_of_speech_not_reach_fetch_enabled": True,
    "standardized_nudges_misinfo": True,
    "tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled": True,
    "rweb_video_timestamps_enabled": True,
    "longform_notetweets_rich_text_read_enabled": True,
    "longform_notetweets_inline_media_enabled": True,
    "rweb_tipjar_consumption_enabled": True,
    "responsive_web_graphql_exclude_directive_enabled": True,
    "verified_phone_label_enabled": False,
    "responsive_web_graphql_skip_user_profile_image_extensions_enabled": False,
    "responsive_web_graphql_timeline_navigation_enabled": True,
    "responsive_web_enhance_cards_enabled": False,
    "responsive_web_jetfuel_frame": False,
    "responsive_web_grok_analysis_button_from_backend": False,
    "responsive_web_profile_redirect_enabled": False,
    "rweb_video_screen_enabled": False,
    "responsive_web_grok_show_grok_translated_post": False,
    "responsive_web_grok_analyze_post_followups_enabled": False,
    "responsive_web_grok_imagine_annotation_enabled": False,
    "responsive_web_grok_share_attachment_enabled": False,
    "responsive_web_grok_image_annotation_enabled": False,
    "premium_content_api_read_enabled": False,
    "responsive_web_grok_analyze_button_fetch_trends_enabled": False,
    "responsive_web_grok_community_note_auto_translation_is_enabled": False,
    "profile_label_improvements_pcf_label_in_post_enabled": False,
    "tweetypie_unmention_optimization_enabled": True,
}


@dataclass
class TwitterCredentials:
    auth_token: str
    ct0: str
    full_cookie: str = ""

    @classmethod
    def from_cookie_string(cls, cookie_str: str) -> "TwitterCredentials":
        cookies: Dict[str, str] = {}
        for item in cookie_str.split(";"):
            item = item.strip()
            if "=" in item:
                key, value = item.split("=", 1)
                cookies[key.strip()] = value.strip()

        auth_token = cookies.get("auth_token", "")
        ct0 = cookies.get("ct0", "")
        if not auth_token or not ct0:
            raise ValueError("Cookie must include auth_token and ct0.")

        return cls(auth_token=auth_token, ct0=ct0, full_cookie=cookie_str)

    @classmethod
    def from_env(cls) -> Optional["TwitterCredentials"]:
        cookie_str = os.getenv("TWITTER_COOKIE", "").strip()
        if cookie_str:
            try:
                return cls.from_cookie_string(cookie_str)
            except ValueError:
                pass

        auth_token = os.getenv("TWITTER_AUTH_TOKEN", "").strip()
        ct0 = os.getenv("TWITTER_CT0", "").strip()
        if auth_token and ct0:
            return cls(auth_token=auth_token, ct0=ct0)

        return None


@dataclass
class TweetAuthor:
    id: str = ""
    name: str = ""
    screen_name: str = ""
    profile_image_url: str = ""
    verified: bool = False

    @classmethod
    def from_user_result(cls, user_data: Dict[str, Any]) -> "TweetAuthor":
        result = user_data.get("result", {})
        legacy = result.get("legacy", {})
        return cls(
            id=result.get("rest_id", ""),
            name=legacy.get("name", ""),
            screen_name=legacy.get("screen_name", ""),
            profile_image_url=legacy.get("profile_image_url_https", ""),
            verified=legacy.get("verified", False),
        )


@dataclass
class TweetMedia:
    type: str = ""
    url: str = ""
    media_url: str = ""
    video_url: str = ""
    alt_text: str = ""
    width: int = 0
    height: int = 0

    @classmethod
    def from_media_entity(cls, media: Dict[str, Any]) -> "TweetMedia":
        media_type = media.get("type", "")
        video_url = ""
        if media_type in ("video", "animated_gif"):
            variants = media.get("video_info", {}).get("variants", [])
            mp4_variants = [v for v in variants if v.get("content_type") == "video/mp4"]
            if mp4_variants:
                best = max(mp4_variants, key=lambda v: v.get("bitrate", 0))
                video_url = best.get("url", "")

        original_info = media.get("original_info", {})
        return cls(
            type=media_type,
            url=media.get("expanded_url", ""),
            media_url=media.get("media_url_https", ""),
            video_url=video_url,
            alt_text=media.get("ext_alt_text", ""),
            width=original_info.get("width", 0),
            height=original_info.get("height", 0),
        )


@dataclass
class TweetData:
    id: str = ""
    text: str = ""
    full_text: str = ""
    created_at: str = ""
    author: TweetAuthor = field(default_factory=TweetAuthor)
    media: List[TweetMedia] = field(default_factory=list)
    quoted_tweet: Optional["TweetData"] = None
    retweet_count: int = 0
    like_count: int = 0
    reply_count: int = 0
    view_count: int = 0
    raw_data: Dict[str, Any] = field(default_factory=dict)

    @classmethod
    def from_tweet_result(cls, tweet_result: Dict[str, Any]) -> "TweetData":
        result = tweet_result.get("result", {})
        typename = result.get("__typename", "")
        if typename == "TweetWithVisibilityResults":
            result = result.get("tweet", {})
        elif typename == "TweetUnavailable":
            return cls()

        legacy = result.get("legacy", {})
        core = result.get("core", {})
        full_text = legacy.get("full_text", "")

        note_tweet = result.get("note_tweet", {})
        note_result = note_tweet.get("note_tweet_results", {}).get("result", {})
        if note_result.get("text"):
            full_text = note_result["text"]

        article_result = (
            result.get("article", {})
            .get("article_results", {})
            .get("result", {})
        )
        if article_result.get("text"):
            full_text = article_result["text"]

        author = TweetAuthor.from_user_result(core.get("user_results", {}))
        media_entities = legacy.get("extended_entities", {}).get("media", [])
        media = [TweetMedia.from_media_entity(m) for m in media_entities]

        quoted_tweet = None
        quoted_result = result.get("quoted_status_result", {})
        if quoted_result:
            quoted_tweet = cls.from_tweet_result(quoted_result)

        view_count = int(result.get("views", {}).get("count", 0) or 0)

        return cls(
            id=legacy.get("id_str", "") or result.get("rest_id", ""),
            text=legacy.get("full_text", ""),
            full_text=full_text,
            created_at=legacy.get("created_at", ""),
            author=author,
            media=media,
            quoted_tweet=quoted_tweet,
            retweet_count=legacy.get("retweet_count", 0),
            like_count=legacy.get("favorite_count", 0),
            reply_count=legacy.get("reply_count", 0),
            view_count=view_count,
            raw_data=result,
        )

    def to_dict(self) -> Dict[str, Any]:
        data = asdict(self)
        data["raw_data"] = {}
        return data


def extract_tweet_id(url: str) -> str:
    patterns = [
        r"(?:twitter|x)\.com/[A-Za-z0-9_]{1,15}/status/(\d+)",
        r"(?:twitter|x)\.com/i/web/status/(\d+)",
        r"(?:twitter|x)\.com/i/status/(\d+)",
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    raise ValueError(f"Cannot extract tweet id from url: {url}")


def normalize_status_url(url: str) -> str:
    parsed = urlsplit(url.strip())
    host = parsed.netloc.lower()
    host = host.replace("www.", "")
    if host == "twitter.com":
        host = "x.com"
    clean = urlunsplit((parsed.scheme or "https", host, parsed.path, "", ""))
    return clean


def extract_status_urls_from_text(text: str) -> List[str]:
    pattern = (
        r"https?://(?:www\.)?(?:x|twitter)\.com/"
        r"(?:[A-Za-z0-9_]{1,15}/status/\d+|i/(?:web/)?status/\d+)"
    )
    urls = re.findall(pattern, text)
    seen = set()
    ordered: List[str] = []
    for raw_url in urls:
        url = normalize_status_url(raw_url)
        if url not in seen:
            seen.add(url)
            ordered.append(url)
    return ordered


def extract_status_urls_from_file(path: str) -> List[str]:
    with open(path, "r", encoding="utf-8") as f:
        content = f.read()

    urls: List[str] = []

    # If the file is JSON (common for Grok outputs), grab "url" fields first.
    try:
        payload = json.loads(content)
        if isinstance(payload, list):
            for item in payload:
                if isinstance(item, dict) and isinstance(item.get("url"), str):
                    urls.append(item["url"])
        elif isinstance(payload, dict) and isinstance(payload.get("url"), str):
            urls.append(payload["url"])
    except json.JSONDecodeError:
        pass

    urls.extend(extract_status_urls_from_text(content))

    seen = set()
    deduped: List[str] = []
    for raw_url in urls:
        url = normalize_status_url(raw_url)
        if url not in seen:
            seen.add(url)
            deduped.append(url)
    return deduped


class XGraphQLClient:
    def __init__(
        self,
        credentials: Optional[TwitterCredentials] = None,
        timeout: float = 20.0,
    ):
        self.credentials = credentials
        self.timeout = timeout
        self._guest_token: Optional[str] = None

    def _client(self) -> httpx.Client:
        return httpx.Client(timeout=self.timeout, follow_redirects=True)

    def _get_guest_token(self) -> str:
        if self._guest_token:
            return self._guest_token

        with self._client() as client:
            resp = client.post(
                GUEST_TOKEN_URL,
                headers={"authorization": f"Bearer {BEARER_TOKEN}"},
            )
            resp.raise_for_status()
            token = resp.json().get("guest_token", "")
            if not token:
                raise RuntimeError("Guest token not found in response.")
            self._guest_token = token
            return token

    def _guest_headers(self) -> Dict[str, str]:
        return {
            "authorization": f"Bearer {BEARER_TOKEN}",
            "x-guest-token": self._get_guest_token(),
            "user-agent": (
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/120.0.0.0 Safari/537.36"
            ),
            "origin": "https://x.com",
            "referer": "https://x.com/",
            "accept": "*/*",
            "accept-language": "en-US,en;q=0.9",
        }

    def _auth_headers(self) -> Dict[str, str]:
        if not self.credentials:
            raise ValueError("Credentials required for auth mode.")
        cookie = (
            self.credentials.full_cookie
            if self.credentials.full_cookie
            else f"auth_token={self.credentials.auth_token}; ct0={self.credentials.ct0}"
        )
        return {
            "authorization": f"Bearer {BEARER_TOKEN}",
            "x-csrf-token": self.credentials.ct0,
            "x-twitter-auth-type": "OAuth2Session",
            "x-twitter-active-user": "yes",
            "x-twitter-client-language": "en",
            "cookie": cookie,
            "user-agent": (
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
                "AppleWebKit/537.36 (KHTML, like Gecko) "
                "Chrome/120.0.0.0 Safari/537.36"
            ),
            "origin": "https://x.com",
            "referer": "https://x.com/",
            "accept": "*/*",
            "accept-language": "en-US,en;q=0.9",
        }

    def _tweet_result_url(self, tweet_id: str) -> str:
        variables = {
            "tweetId": tweet_id,
            "withCommunity": False,
            "includePromotedContent": False,
            "withVoice": False,
        }
        params = {
            "variables": json.dumps(variables, separators=(",", ":")),
            "features": json.dumps(FEATURES, separators=(",", ":")),
        }
        query = "&".join(f"{k}={quote(v)}" for k, v in params.items())
        return f"{BASE_URL}/{TWEET_RESULT_QUERY_ID}/TweetResultByRestId?{query}"

    @staticmethod
    def _extract_tweet_data(payload: Dict[str, Any]) -> Optional[TweetData]:
        tweet_result = payload.get("data", {}).get("tweetResult", {})
        if tweet_result and tweet_result.get("result"):
            return TweetData.from_tweet_result(tweet_result)
        return None

    def get_tweet(self, tweet_id: str) -> TweetData:
        url = self._tweet_result_url(tweet_id)
        last_error = ""
        last_payload: Dict[str, Any] = {}

        with self._client() as client:
            try:
                resp = client.get(url, headers=self._guest_headers())
                if resp.status_code == 200:
                    payload = resp.json()
                    last_payload = payload
                    tweet = self._extract_tweet_data(payload)
                    if tweet and tweet.id:
                        return tweet
                else:
                    last_error = f"guest mode http {resp.status_code}"
            except Exception as exc:  # noqa: BLE001
                last_error = f"guest mode error: {exc}"

            if self.credentials:
                resp = client.get(url, headers=self._auth_headers())
                if resp.status_code == 401:
                    raise ValueError("Cookie auth failed (401).")
                if resp.status_code == 403:
                    raise ValueError("Cookie auth forbidden (403).")
                if resp.status_code != 200:
                    raise ValueError(f"auth mode http {resp.status_code}")
                payload = resp.json()
                last_payload = payload
                tweet = self._extract_tweet_data(payload)
                if tweet and tweet.id:
                    return tweet

        if last_payload.get("errors"):
            msg = last_payload["errors"][0].get("message", "unknown api error")
            raise ValueError(f"x api error: {msg}")
        raise ValueError(f"tweet {tweet_id} not found ({last_error})")


def enrich_tweet_urls(
    urls: List[str],
    cookie: Optional[str] = None,
    timeout: float = 20.0,
) -> List[Dict[str, Any]]:
    credentials = None
    if cookie:
        credentials = TwitterCredentials.from_cookie_string(cookie)
    else:
        credentials = TwitterCredentials.from_env()

    client = XGraphQLClient(credentials=credentials, timeout=timeout)
    results: List[Dict[str, Any]] = []

    for url in urls:
        norm_url = normalize_status_url(url)
        try:
            tweet_id = extract_tweet_id(norm_url)
            tweet = client.get_tweet(tweet_id)
            results.append(
                {
                    "url": norm_url,
                    "tweet_id": tweet_id,
                    "status": "ok",
                    "tweet": tweet.to_dict(),
                }
            )
        except Exception as exc:  # noqa: BLE001
            results.append(
                {
                    "url": norm_url,
                    "status": "error",
                    "error": str(exc),
                }
            )

    return results

