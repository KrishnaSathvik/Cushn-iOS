// Generated from Cushn/Domain/Services/BrandCatalogData.swift. Do not edit by hand.

export type BrandCategory =
  | "creditCards"
  | "subscriptions"
  | "housing"
  | "utilities"
  | "insurance"
  | "investments"
  | "transfers"
  | "other"
  | "loans"

export type Brand = {
  key: string
  name: string
  category: BrandCategory
  aliases: readonly string[]
  qualifiers: readonly string[]
  icon: string | null
  symbol: string | null
}

export const sharedQualifiers: readonly string[] = [
  "a",
  "ad",
  "ads",
  "ai",
  "and",
  "annual",
  "annually",
  "app",
  "auto",
  "autopay",
  "basic",
  "bill",
  "billing",
  "business",
  "core",
  "dues",
  "duo",
  "essential",
  "essentials",
  "family",
  "fee",
  "for",
  "free",
  "individual",
  "lite",
  "max",
  "member",
  "membership",
  "mini",
  "month",
  "monthly",
  "my",
  "no",
  "of",
  "our",
  "pay",
  "payment",
  "payments",
  "personal",
  "plan",
  "plans",
  "plus",
  "premium",
  "pro",
  "renewal",
  "service",
  "services",
  "shared",
  "standard",
  "starter",
  "student",
  "sub",
  "subscription",
  "team",
  "teams",
  "the",
  "tier",
  "ultra",
  "unlimited",
  "upgrade",
  "with",
  "year",
  "yearly"
]

export const fullBleedIcons: readonly string[] = [
  "disney-plus",
  "peacock",
  "amc-plus",
  "sling",
  "directv",
  "espn",
  "siriusxm",
  "amc-theatres",
  "cinemark",
  "marcus-theatres",
  "regal",
  "calm",
  "betterhelp",
  "noom",
  "myfitnesspal",
  "garmin",
  "whoop",
  "oura",
  "classpass",
  "planet-fitness",
  "anytime-fitness",
  "la-fitness",
  "equinox",
  "bumble",
  "hinge",
  "base44",
  "docusign",
  "intuit",
  "capital-one",
  "citi",
  "goldman-sachs",
  "us-bank",
  "synchrony",
  "pnc",
  "td-bank",
  "truist",
  "ally",
  "navy-federal",
  "santander",
  "chime",
  "sofi",
  "affirm",
  "credit-karma",
  "remitly",
  "ria",
  "worldremit",
  "xoom",
  "xe",
  "sharethemeal",
  "ketto",
  "kiva",
  "unicef",
  "oxfam",
  "red-cross",
  "wwf",
  "st-jude",
  "feeding-america",
  "habitat",
  "fidelity",
  "vanguard",
  "schwab",
  "etrade",
  "acorns",
  "betterment",
  "wealthfront",
  "american-water",
  "pge",
  "ameren",
  "duke-energy",
  "xcel-energy",
  "con-edison",
  "dominion-energy",
  "fpl",
  "eversource",
  "pseg",
  "entergy",
  "sce",
  "firstenergy",
  "southern-company",
  "comcast",
  "spectrum",
  "cox",
  "google-fiber",
  "google-fi",
  "frontier",
  "centurylink",
  "optimum",
  "mint-mobile",
  "visible",
  "cricket",
  "boost-mobile",
  "metro-by-t-mobile",
  "us-mobile",
  "starlink",
  "adt",
  "simplisafe",
  "geico",
  "state-farm",
  "progressive",
  "allstate",
  "lemonade",
  "usaa",
  "aaa",
  "liberty-mutual",
  "nationwide",
  "farmers",
  "travelers",
  "aetna",
  "cigna",
  "humana",
  "unitedhealthcare",
  "kaiser",
  "blue-cross",
  "metlife",
  "prudential",
  "walmart",
  "costco",
  "best-buy",
  "grubhub",
  "chewy",
  "home-depot",
  "lowes",
  "dhl",
  "delta",
  "hilton",
  "mohela",
  "sallie-mae",
  "college-ave",
  "earnest",
  "rocket-mortgage",
  "pennymac",
  "loandepot",
  "freedom-mortgage",
  "newrez",
  "guild-mortgage",
  "upstart",
  "prosper",
  "onemain",
  "upgrade",
  "best-egg",
  "avant",
  "achieve",
  "toyota-financial",
  "ford-credit",
  "gm-financial",
  "hyundai-finance",
  "westlake",
  "credit-acceptance",
  "laurel-road",
  "flagstar",
  "carmax-auto"
]

export const iconFiles: Readonly<Record<string, { light: string; dark?: string }>> = {
  "netflix": {
    "light": "netflix.svg"
  },
  "spotify": {
    "light": "spotify.svg"
  },
  "hulu": {
    "light": "hulu.svg"
  },
  "disney-plus": {
    "light": "disney-plus.png"
  },
  "youtube": {
    "light": "youtube.svg"
  },
  "youtube-music": {
    "light": "youtube-music.svg"
  },
  "hbo-max": {
    "light": "hbo-max.svg",
    "dark": "hbo-max-dark.svg"
  },
  "paramount-plus": {
    "light": "paramount-plus.svg"
  },
  "peacock": {
    "light": "peacock.png"
  },
  "crunchyroll": {
    "light": "crunchyroll.svg"
  },
  "twitch": {
    "light": "twitch.svg"
  },
  "starz": {
    "light": "starz.svg",
    "dark": "starz-dark.svg"
  },
  "showtime": {
    "light": "showtime.svg"
  },
  "mubi": {
    "light": "mubi.svg",
    "dark": "mubi-dark.svg"
  },
  "tubi": {
    "light": "tubi.svg"
  },
  "roku": {
    "light": "roku.svg",
    "dark": "roku-dark.svg"
  },
  "vimeo": {
    "light": "vimeo.svg"
  },
  "fubo": {
    "light": "fubo.svg"
  },
  "amc-plus": {
    "light": "amc-plus.png"
  },
  "sling": {
    "light": "sling.png"
  },
  "directv": {
    "light": "directv.png"
  },
  "espn": {
    "light": "espn.png"
  },
  "siriusxm": {
    "light": "siriusxm.png"
  },
  "pandora": {
    "light": "pandora.svg",
    "dark": "pandora-dark.svg"
  },
  "tidal": {
    "light": "tidal.svg",
    "dark": "tidal-dark.svg"
  },
  "soundcloud": {
    "light": "soundcloud.svg"
  },
  "deezer": {
    "light": "deezer.svg"
  },
  "iheartradio": {
    "light": "iheartradio.svg"
  },
  "audible": {
    "light": "audible.svg"
  },
  "scribd": {
    "light": "scribd.svg"
  },
  "playstation": {
    "light": "playstation.svg"
  },
  "xbox": {
    "light": "xbox.svg"
  },
  "nintendo": {
    "light": "nintendo.svg"
  },
  "steam": {
    "light": "steam.svg",
    "dark": "steam-dark.svg"
  },
  "ea": {
    "light": "ea.svg",
    "dark": "ea-dark.svg"
  },
  "epic-games": {
    "light": "epic-games.svg",
    "dark": "epic-games-dark.svg"
  },
  "roblox": {
    "light": "roblox.svg",
    "dark": "roblox-dark.svg"
  },
  "nvidia": {
    "light": "nvidia.svg"
  },
  "ubisoft": {
    "light": "ubisoft.svg",
    "dark": "ubisoft-dark.svg"
  },
  "battle-net": {
    "light": "battle-net.svg"
  },
  "amc-theatres": {
    "light": "amc-theatres.png"
  },
  "cinemark": {
    "light": "cinemark.png"
  },
  "marcus-theatres": {
    "light": "marcus-theatres.png"
  },
  "regal": {
    "light": "regal.png"
  },
  "patreon": {
    "light": "patreon.svg",
    "dark": "patreon-dark.svg"
  },
  "substack": {
    "light": "substack.svg"
  },
  "medium": {
    "light": "medium.svg",
    "dark": "medium-dark.svg"
  },
  "new-york-times": {
    "light": "new-york-times.svg",
    "dark": "new-york-times-dark.svg"
  },
  "duolingo": {
    "light": "duolingo.svg"
  },
  "coursera": {
    "light": "coursera.svg"
  },
  "udemy": {
    "light": "udemy.svg"
  },
  "skillshare": {
    "light": "skillshare.svg",
    "dark": "skillshare-dark.svg"
  },
  "headspace": {
    "light": "headspace.svg"
  },
  "calm": {
    "light": "calm.png"
  },
  "betterhelp": {
    "light": "betterhelp.png"
  },
  "noom": {
    "light": "noom.png"
  },
  "myfitnesspal": {
    "light": "myfitnesspal.png"
  },
  "strava": {
    "light": "strava.svg"
  },
  "peloton": {
    "light": "peloton.svg",
    "dark": "peloton-dark.svg"
  },
  "fitbit": {
    "light": "fitbit.svg"
  },
  "garmin": {
    "light": "garmin.png"
  },
  "whoop": {
    "light": "whoop.png"
  },
  "oura": {
    "light": "oura.png"
  },
  "classpass": {
    "light": "classpass.png"
  },
  "planet-fitness": {
    "light": "planet-fitness.png"
  },
  "anytime-fitness": {
    "light": "anytime-fitness.png"
  },
  "la-fitness": {
    "light": "la-fitness.png"
  },
  "equinox": {
    "light": "equinox.png"
  },
  "reddit": {
    "light": "reddit.svg"
  },
  "discord": {
    "light": "discord.svg"
  },
  "telegram": {
    "light": "telegram.svg"
  },
  "snapchat": {
    "light": "snapchat.svg",
    "dark": "snapchat-dark.svg"
  },
  "tiktok": {
    "light": "tiktok.svg",
    "dark": "tiktok-dark.svg"
  },
  "meta": {
    "light": "meta.svg"
  },
  "facebook": {
    "light": "facebook.svg"
  },
  "instagram": {
    "light": "instagram.svg"
  },
  "linkedin": {
    "light": "linkedin.svg"
  },
  "x": {
    "light": "x.svg",
    "dark": "x-dark.svg"
  },
  "tinder": {
    "light": "tinder.svg"
  },
  "okcupid": {
    "light": "okcupid.svg",
    "dark": "okcupid-dark.svg"
  },
  "bumble": {
    "light": "bumble.png"
  },
  "hinge": {
    "light": "hinge.png"
  },
  "apple": {
    "light": "apple.svg",
    "dark": "apple-dark.svg"
  },
  "apple-music": {
    "light": "apple-music.svg"
  },
  "apple-tv": {
    "light": "apple-tv.svg",
    "dark": "apple-tv-dark.svg"
  },
  "apple-arcade": {
    "light": "apple-arcade.svg",
    "dark": "apple-arcade-dark.svg"
  },
  "icloud": {
    "light": "icloud.svg"
  },
  "openai": {
    "light": "openai.svg",
    "dark": "openai-dark.svg"
  },
  "claude": {
    "light": "claude.svg"
  },
  "anthropic": {
    "light": "anthropic.svg",
    "dark": "anthropic-dark.svg"
  },
  "cursor": {
    "light": "cursor.svg",
    "dark": "cursor-dark.svg"
  },
  "perplexity": {
    "light": "perplexity.svg"
  },
  "gemini": {
    "light": "gemini.svg"
  },
  "github-copilot": {
    "light": "github-copilot.svg",
    "dark": "github-copilot-dark.svg"
  },
  "grok": {
    "light": "grok.svg",
    "dark": "grok-dark.svg"
  },
  "midjourney": {
    "light": "midjourney.svg",
    "dark": "midjourney-dark.svg"
  },
  "runway": {
    "light": "runway.svg",
    "dark": "runway-dark.svg"
  },
  "windsurf": {
    "light": "windsurf.svg",
    "dark": "windsurf-dark.svg"
  },
  "hugging-face": {
    "light": "hugging-face.svg",
    "dark": "hugging-face-dark.svg"
  },
  "mistral": {
    "light": "mistral.svg"
  },
  "deepseek": {
    "light": "deepseek.svg"
  },
  "poe": {
    "light": "poe.svg"
  },
  "elevenlabs": {
    "light": "elevenlabs.svg",
    "dark": "elevenlabs-dark.svg"
  },
  "suno": {
    "light": "suno.svg",
    "dark": "suno-dark.svg"
  },
  "lovable": {
    "light": "lovable.svg"
  },
  "base44": {
    "light": "base44.png"
  },
  "groq": {
    "light": "groq.svg"
  },
  "openrouter": {
    "light": "openrouter.svg"
  },
  "replicate": {
    "light": "replicate.svg",
    "dark": "replicate-dark.svg"
  },
  "ollama": {
    "light": "ollama.svg",
    "dark": "ollama-dark.svg"
  },
  "github": {
    "light": "github.svg",
    "dark": "github-dark.svg"
  },
  "gitlab": {
    "light": "gitlab.svg"
  },
  "bitbucket": {
    "light": "bitbucket.svg"
  },
  "vercel": {
    "light": "vercel.svg",
    "dark": "vercel-dark.svg"
  },
  "netlify": {
    "light": "netlify.svg",
    "dark": "netlify-dark.svg"
  },
  "replit": {
    "light": "replit.svg"
  },
  "jetbrains": {
    "light": "jetbrains.svg",
    "dark": "jetbrains-dark.svg"
  },
  "cloudflare": {
    "light": "cloudflare.svg"
  },
  "supabase": {
    "light": "supabase.svg"
  },
  "firebase": {
    "light": "firebase.svg"
  },
  "heroku": {
    "light": "heroku.svg",
    "dark": "heroku-dark.svg"
  },
  "render": {
    "light": "render.svg",
    "dark": "render-dark.svg"
  },
  "railway": {
    "light": "railway.svg",
    "dark": "railway-dark.svg"
  },
  "digitalocean": {
    "light": "digitalocean.svg"
  },
  "aws": {
    "light": "aws.svg",
    "dark": "aws-dark.svg"
  },
  "azure": {
    "light": "azure.svg"
  },
  "google-cloud": {
    "light": "google-cloud.svg"
  },
  "linode": {
    "light": "linode.svg"
  },
  "docker": {
    "light": "docker.svg"
  },
  "postman": {
    "light": "postman.svg"
  },
  "sentry": {
    "light": "sentry.svg",
    "dark": "sentry-dark.svg"
  },
  "tailscale": {
    "light": "tailscale.svg",
    "dark": "tailscale-dark.svg"
  },
  "backblaze": {
    "light": "backblaze.svg"
  },
  "namecheap": {
    "light": "namecheap.svg"
  },
  "hostinger": {
    "light": "hostinger.svg"
  },
  "godaddy": {
    "light": "godaddy.svg"
  },
  "squarespace": {
    "light": "squarespace.svg",
    "dark": "squarespace-dark.svg"
  },
  "wix": {
    "light": "wix.svg"
  },
  "wordpress": {
    "light": "wordpress.svg"
  },
  "ghost": {
    "light": "ghost.svg",
    "dark": "ghost-dark.svg"
  },
  "shopify": {
    "light": "shopify.svg"
  },
  "stripe": {
    "light": "stripe.svg"
  },
  "fly": {
    "light": "fly.svg",
    "dark": "fly-dark.svg"
  },
  "neon": {
    "light": "neon.svg"
  },
  "v0": {
    "light": "v0.svg",
    "dark": "v0-dark.svg"
  },
  "clerk": {
    "light": "clerk.svg"
  },
  "resend": {
    "light": "resend.svg",
    "dark": "resend-dark.svg"
  },
  "convex": {
    "light": "convex.svg"
  },
  "upstash": {
    "light": "upstash.svg",
    "dark": "upstash-dark.svg"
  },
  "mongodb": {
    "light": "mongodb.svg"
  },
  "planetscale": {
    "light": "planetscale.svg",
    "dark": "planetscale-dark.svg"
  },
  "turso": {
    "light": "turso.svg",
    "dark": "turso-dark.svg"
  },
  "posthog": {
    "light": "posthog.svg",
    "dark": "posthog-dark.svg"
  },
  "appwrite": {
    "light": "appwrite.svg"
  },
  "deno": {
    "light": "deno.svg",
    "dark": "deno-dark.svg"
  },
  "adobe": {
    "light": "adobe.svg"
  },
  "photoshop": {
    "light": "photoshop.svg"
  },
  "lightroom": {
    "light": "lightroom.svg"
  },
  "illustrator": {
    "light": "illustrator.svg"
  },
  "premiere": {
    "light": "premiere.svg"
  },
  "figma": {
    "light": "figma.svg"
  },
  "canva": {
    "light": "canva.svg"
  },
  "sketch": {
    "light": "sketch.svg"
  },
  "framer": {
    "light": "framer.svg"
  },
  "webflow": {
    "light": "webflow.svg"
  },
  "autodesk": {
    "light": "autodesk.svg",
    "dark": "autodesk-dark.svg"
  },
  "unity": {
    "light": "unity.svg",
    "dark": "unity-dark.svg"
  },
  "notion": {
    "light": "notion.svg",
    "dark": "notion-dark.svg"
  },
  "linear": {
    "light": "linear.svg"
  },
  "miro": {
    "light": "miro.svg",
    "dark": "miro-dark.svg"
  },
  "airtable": {
    "light": "airtable.svg"
  },
  "asana": {
    "light": "asana.svg"
  },
  "trello": {
    "light": "trello.svg"
  },
  "jira": {
    "light": "jira.svg"
  },
  "confluence": {
    "light": "confluence.svg",
    "dark": "confluence-dark.svg"
  },
  "atlassian": {
    "light": "atlassian.svg"
  },
  "clickup": {
    "light": "clickup.svg"
  },
  "monday": {
    "light": "monday.svg"
  },
  "todoist": {
    "light": "todoist.svg"
  },
  "things": {
    "light": "things.svg"
  },
  "evernote": {
    "light": "evernote.svg"
  },
  "obsidian": {
    "light": "obsidian.svg"
  },
  "raycast": {
    "light": "raycast.svg"
  },
  "grammarly": {
    "light": "grammarly.svg"
  },
  "slack": {
    "light": "slack.svg"
  },
  "zoom": {
    "light": "zoom.svg"
  },
  "loom": {
    "light": "loom.svg"
  },
  "calendly": {
    "light": "calendly.svg"
  },
  "docusign": {
    "light": "docusign.png"
  },
  "zapier": {
    "light": "zapier.svg"
  },
  "hubspot": {
    "light": "hubspot.svg"
  },
  "salesforce": {
    "light": "salesforce.svg"
  },
  "mailchimp": {
    "light": "mailchimp.svg",
    "dark": "mailchimp-dark.svg"
  },
  "intercom": {
    "light": "intercom.svg",
    "dark": "intercom-dark.svg"
  },
  "zendesk": {
    "light": "zendesk.svg",
    "dark": "zendesk-dark.svg"
  },
  "quickbooks": {
    "light": "quickbooks.svg"
  },
  "intuit": {
    "light": "intuit.png"
  },
  "xero": {
    "light": "xero.svg"
  },
  "gusto": {
    "light": "gusto.svg"
  },
  "google": {
    "light": "google.svg"
  },
  "google-one": {
    "light": "google-one.svg"
  },
  "google-drive": {
    "light": "google-drive.svg"
  },
  "gmail": {
    "light": "gmail.svg"
  },
  "google-play": {
    "light": "google-play.svg",
    "dark": "google-play-dark.svg"
  },
  "google-home": {
    "light": "google-home.svg"
  },
  "microsoft": {
    "light": "microsoft.svg"
  },
  "onedrive": {
    "light": "onedrive.svg"
  },
  "microsoft-teams": {
    "light": "microsoft-teams.svg"
  },
  "dropbox": {
    "light": "dropbox.svg"
  },
  "box": {
    "light": "box.svg"
  },
  "proton": {
    "light": "proton.svg"
  },
  "proton-mail": {
    "light": "proton-mail.svg"
  },
  "proton-vpn": {
    "light": "proton-vpn.svg"
  },
  "proton-drive": {
    "light": "proton-drive.svg"
  },
  "1password": {
    "light": "1password.svg"
  },
  "bitwarden": {
    "light": "bitwarden.svg"
  },
  "lastpass": {
    "light": "lastpass.svg"
  },
  "dashlane": {
    "light": "dashlane.svg",
    "dark": "dashlane-dark.svg"
  },
  "nordvpn": {
    "light": "nordvpn.svg"
  },
  "expressvpn": {
    "light": "expressvpn.svg"
  },
  "surfshark": {
    "light": "surfshark.svg"
  },
  "amex": {
    "light": "amex.svg"
  },
  "capital-one": {
    "light": "capital-one.png"
  },
  "citi": {
    "light": "citi.png"
  },
  "chase": {
    "light": "chase.svg"
  },
  "discover": {
    "light": "discover.svg"
  },
  "bank-of-america": {
    "light": "bank-of-america.svg",
    "dark": "bank-of-america-dark.svg"
  },
  "wells-fargo": {
    "light": "wells-fargo.svg"
  },
  "barclays": {
    "light": "barclays.svg"
  },
  "goldman-sachs": {
    "light": "goldman-sachs.png"
  },
  "hsbc": {
    "light": "hsbc.svg"
  },
  "visa": {
    "light": "visa.svg",
    "dark": "visa-dark.svg"
  },
  "mastercard": {
    "light": "mastercard.svg"
  },
  "klarna": {
    "light": "klarna.svg"
  },
  "afterpay": {
    "light": "afterpay.svg",
    "dark": "afterpay-dark.svg"
  },
  "revolut": {
    "light": "revolut.svg",
    "dark": "revolut-dark.svg"
  },
  "monzo": {
    "light": "monzo.svg",
    "dark": "monzo-dark.svg"
  },
  "n26": {
    "light": "n26.svg"
  },
  "us-bank": {
    "light": "us-bank.png"
  },
  "synchrony": {
    "light": "synchrony.png"
  },
  "pnc": {
    "light": "pnc.png"
  },
  "td-bank": {
    "light": "td-bank.png"
  },
  "truist": {
    "light": "truist.png"
  },
  "ally": {
    "light": "ally.png"
  },
  "navy-federal": {
    "light": "navy-federal.png"
  },
  "santander": {
    "light": "santander.png"
  },
  "chime": {
    "light": "chime.png"
  },
  "sofi": {
    "light": "sofi.png"
  },
  "affirm": {
    "light": "affirm.png"
  },
  "credit-karma": {
    "light": "credit-karma.png"
  },
  "paypal": {
    "light": "paypal.svg",
    "dark": "paypal-dark.svg"
  },
  "venmo": {
    "light": "venmo.svg"
  },
  "cash-app": {
    "light": "cash-app.svg"
  },
  "zelle": {
    "light": "zelle.svg"
  },
  "wise": {
    "light": "wise.svg",
    "dark": "wise-dark.svg"
  },
  "western-union": {
    "light": "western-union.svg",
    "dark": "western-union-dark.svg"
  },
  "remitly": {
    "light": "remitly.png"
  },
  "ria": {
    "light": "ria.png"
  },
  "moneygram": {
    "light": "moneygram.svg"
  },
  "payoneer": {
    "light": "payoneer.svg"
  },
  "worldremit": {
    "light": "worldremit.png"
  },
  "xoom": {
    "light": "xoom.png"
  },
  "xe": {
    "light": "xe.png"
  },
  "sharethemeal": {
    "light": "sharethemeal.png"
  },
  "ketto": {
    "light": "ketto.png"
  },
  "gofundme": {
    "light": "gofundme.svg"
  },
  "justgiving": {
    "light": "justgiving.svg"
  },
  "kiva": {
    "light": "kiva.png"
  },
  "unicef": {
    "light": "unicef.png"
  },
  "oxfam": {
    "light": "oxfam.png"
  },
  "red-cross": {
    "light": "red-cross.png"
  },
  "wwf": {
    "light": "wwf.png"
  },
  "st-jude": {
    "light": "st-jude.png"
  },
  "feeding-america": {
    "light": "feeding-america.png"
  },
  "habitat": {
    "light": "habitat.png"
  },
  "wikipedia": {
    "light": "wikipedia.svg",
    "dark": "wikipedia-dark.svg"
  },
  "kofi": {
    "light": "kofi.svg"
  },
  "buymeacoffee": {
    "light": "buymeacoffee.svg",
    "dark": "buymeacoffee-dark.svg"
  },
  "robinhood": {
    "light": "robinhood.svg",
    "dark": "robinhood-dark.svg"
  },
  "coinbase": {
    "light": "coinbase.svg"
  },
  "binance": {
    "light": "binance.svg"
  },
  "fidelity": {
    "light": "fidelity.png"
  },
  "vanguard": {
    "light": "vanguard.png"
  },
  "schwab": {
    "light": "schwab.png"
  },
  "etrade": {
    "light": "etrade.png"
  },
  "acorns": {
    "light": "acorns.png"
  },
  "betterment": {
    "light": "betterment.png"
  },
  "wealthfront": {
    "light": "wealthfront.png"
  },
  "american-water": {
    "light": "american-water.png"
  },
  "pge": {
    "light": "pge.png"
  },
  "ameren": {
    "light": "ameren.png"
  },
  "duke-energy": {
    "light": "duke-energy.png"
  },
  "xcel-energy": {
    "light": "xcel-energy.png"
  },
  "con-edison": {
    "light": "con-edison.png"
  },
  "dominion-energy": {
    "light": "dominion-energy.png"
  },
  "fpl": {
    "light": "fpl.png"
  },
  "eversource": {
    "light": "eversource.png"
  },
  "pseg": {
    "light": "pseg.png"
  },
  "entergy": {
    "light": "entergy.png"
  },
  "sce": {
    "light": "sce.png"
  },
  "national-grid": {
    "light": "national-grid.svg",
    "dark": "national-grid-dark.svg"
  },
  "firstenergy": {
    "light": "firstenergy.png"
  },
  "southern-company": {
    "light": "southern-company.png"
  },
  "verizon": {
    "light": "verizon.svg"
  },
  "att": {
    "light": "att.svg"
  },
  "t-mobile": {
    "light": "t-mobile.svg"
  },
  "vodafone": {
    "light": "vodafone.svg"
  },
  "comcast": {
    "light": "comcast.png"
  },
  "spectrum": {
    "light": "spectrum.png"
  },
  "cox": {
    "light": "cox.png"
  },
  "google-fiber": {
    "light": "google-fiber.png"
  },
  "google-fi": {
    "light": "google-fi.png"
  },
  "frontier": {
    "light": "frontier.png"
  },
  "centurylink": {
    "light": "centurylink.png"
  },
  "optimum": {
    "light": "optimum.png"
  },
  "mint-mobile": {
    "light": "mint-mobile.png"
  },
  "visible": {
    "light": "visible.png"
  },
  "cricket": {
    "light": "cricket.png"
  },
  "boost-mobile": {
    "light": "boost-mobile.png"
  },
  "metro-by-t-mobile": {
    "light": "metro-by-t-mobile.png"
  },
  "us-mobile": {
    "light": "us-mobile.png"
  },
  "starlink": {
    "light": "starlink.png"
  },
  "ring": {
    "light": "ring.svg"
  },
  "arlo": {
    "light": "arlo.svg"
  },
  "adt": {
    "light": "adt.png"
  },
  "simplisafe": {
    "light": "simplisafe.png"
  },
  "geico": {
    "light": "geico.png"
  },
  "state-farm": {
    "light": "state-farm.png"
  },
  "progressive": {
    "light": "progressive.png"
  },
  "allstate": {
    "light": "allstate.png"
  },
  "lemonade": {
    "light": "lemonade.png"
  },
  "usaa": {
    "light": "usaa.png"
  },
  "aaa": {
    "light": "aaa.png"
  },
  "liberty-mutual": {
    "light": "liberty-mutual.png"
  },
  "nationwide": {
    "light": "nationwide.png"
  },
  "farmers": {
    "light": "farmers.png"
  },
  "travelers": {
    "light": "travelers.png"
  },
  "aetna": {
    "light": "aetna.png"
  },
  "cigna": {
    "light": "cigna.png"
  },
  "humana": {
    "light": "humana.png"
  },
  "unitedhealthcare": {
    "light": "unitedhealthcare.png"
  },
  "kaiser": {
    "light": "kaiser.png"
  },
  "blue-cross": {
    "light": "blue-cross.png"
  },
  "metlife": {
    "light": "metlife.png"
  },
  "prudential": {
    "light": "prudential.png"
  },
  "amazon": {
    "light": "amazon.svg"
  },
  "walmart": {
    "light": "walmart.png"
  },
  "target": {
    "light": "target.svg"
  },
  "costco": {
    "light": "costco.png"
  },
  "sams-club": {
    "light": "sams-club.svg"
  },
  "best-buy": {
    "light": "best-buy.png"
  },
  "instacart": {
    "light": "instacart.svg"
  },
  "doordash": {
    "light": "doordash.svg"
  },
  "uber": {
    "light": "uber.svg",
    "dark": "uber-dark.svg"
  },
  "uber-eats": {
    "light": "uber-eats.svg"
  },
  "lyft": {
    "light": "lyft.svg"
  },
  "grubhub": {
    "light": "grubhub.png"
  },
  "hellofresh": {
    "light": "hellofresh.svg"
  },
  "chewy": {
    "light": "chewy.png"
  },
  "ebay": {
    "light": "ebay.svg"
  },
  "etsy": {
    "light": "etsy.svg"
  },
  "ikea": {
    "light": "ikea.svg"
  },
  "home-depot": {
    "light": "home-depot.png"
  },
  "lowes": {
    "light": "lowes.png"
  },
  "macys": {
    "light": "macys.svg"
  },
  "nike": {
    "light": "nike.svg",
    "dark": "nike-dark.svg"
  },
  "adidas": {
    "light": "adidas.svg",
    "dark": "adidas-dark.svg"
  },
  "starbucks": {
    "light": "starbucks.svg"
  },
  "fedex": {
    "light": "fedex.svg",
    "dark": "fedex-dark.svg"
  },
  "ups": {
    "light": "ups.svg",
    "dark": "ups-dark.svg"
  },
  "usps": {
    "light": "usps.svg",
    "dark": "usps-dark.svg"
  },
  "dhl": {
    "light": "dhl.png"
  },
  "delta": {
    "light": "delta.png"
  },
  "united": {
    "light": "united.svg",
    "dark": "united-dark.svg"
  },
  "american-airlines": {
    "light": "american-airlines.svg"
  },
  "southwest": {
    "light": "southwest.svg"
  },
  "jetblue": {
    "light": "jetblue.svg",
    "dark": "jetblue-dark.svg"
  },
  "marriott": {
    "light": "marriott.svg"
  },
  "hilton": {
    "light": "hilton.png"
  },
  "expedia": {
    "light": "expedia.svg",
    "dark": "expedia-dark.svg"
  },
  "booking": {
    "light": "booking.svg",
    "dark": "booking-dark.svg"
  },
  "airbnb": {
    "light": "airbnb.svg"
  },
  "shell": {
    "light": "shell.svg",
    "dark": "shell-dark.svg"
  },
  "mohela": {
    "light": "mohela.png"
  },
  "sallie-mae": {
    "light": "sallie-mae.png"
  },
  "college-ave": {
    "light": "college-ave.png"
  },
  "earnest": {
    "light": "earnest.png"
  },
  "rocket-mortgage": {
    "light": "rocket-mortgage.png"
  },
  "pennymac": {
    "light": "pennymac.png"
  },
  "loandepot": {
    "light": "loandepot.png"
  },
  "freedom-mortgage": {
    "light": "freedom-mortgage.png"
  },
  "newrez": {
    "light": "newrez.png"
  },
  "guild-mortgage": {
    "light": "guild-mortgage.png"
  },
  "upstart": {
    "light": "upstart.png"
  },
  "prosper": {
    "light": "prosper.png"
  },
  "onemain": {
    "light": "onemain.png"
  },
  "upgrade": {
    "light": "upgrade.png"
  },
  "best-egg": {
    "light": "best-egg.png"
  },
  "avant": {
    "light": "avant.png"
  },
  "achieve": {
    "light": "achieve.png"
  },
  "toyota-financial": {
    "light": "toyota-financial.png"
  },
  "ford-credit": {
    "light": "ford-credit.png"
  },
  "gm-financial": {
    "light": "gm-financial.png"
  },
  "hyundai-finance": {
    "light": "hyundai-finance.png"
  },
  "westlake": {
    "light": "westlake.png"
  },
  "credit-acceptance": {
    "light": "credit-acceptance.png"
  },
  "laurel-road": {
    "light": "laurel-road.png"
  },
  "flagstar": {
    "light": "flagstar.png"
  },
  "carmax-auto": {
    "light": "carmax-auto.png"
  },
  "tesla": {
    "light": "tesla.svg"
  },
  "toyota": {
    "light": "toyota.svg"
  },
  "honda": {
    "light": "honda.svg"
  },
  "ford": {
    "light": "ford.svg",
    "dark": "ford-dark.svg"
  },
  "chevrolet": {
    "light": "chevrolet.svg"
  },
  "bmw": {
    "light": "bmw.svg"
  },
  "hyundai": {
    "light": "hyundai.svg",
    "dark": "hyundai-dark.svg"
  },
  "kia": {
    "light": "kia.svg",
    "dark": "kia-dark.svg"
  },
  "nissan": {
    "light": "nissan.svg"
  },
  "volkswagen": {
    "light": "volkswagen.svg",
    "dark": "volkswagen-dark.svg"
  },
  "audi": {
    "light": "audi.svg"
  },
  "subaru": {
    "light": "subaru.svg",
    "dark": "subaru-dark.svg"
  },
  "mazda": {
    "light": "mazda.svg",
    "dark": "mazda-dark.svg"
  },
  "jeep": {
    "light": "jeep.svg",
    "dark": "jeep-dark.svg"
  }
}

export const brands: readonly Brand[] = [
  {
    "key": "netflix",
    "name": "Netflix",
    "category": "subscriptions",
    "aliases": [
      "netflix"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "netflix",
    "symbol": null
  },
  {
    "key": "spotify",
    "name": "Spotify",
    "category": "subscriptions",
    "aliases": [
      "spotify"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "spotify",
    "symbol": null
  },
  {
    "key": "hulu",
    "name": "Hulu",
    "category": "subscriptions",
    "aliases": [
      "hulu"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "hulu",
    "symbol": null
  },
  {
    "key": "disney-plus",
    "name": "Disney+",
    "category": "subscriptions",
    "aliases": [
      "disney plus",
      "disney"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "disney-plus",
    "symbol": null
  },
  {
    "key": "youtube",
    "name": "YouTube",
    "category": "subscriptions",
    "aliases": [
      "youtube",
      "youtube premium",
      "youtube tv"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "youtube",
    "symbol": null
  },
  {
    "key": "youtube-music",
    "name": "YouTube Music",
    "category": "subscriptions",
    "aliases": [
      "youtube music"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "youtube-music",
    "symbol": null
  },
  {
    "key": "hbo-max",
    "name": "HBO Max",
    "category": "subscriptions",
    "aliases": [
      "hbo",
      "hbo max",
      "max"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "hbo-max",
    "symbol": null
  },
  {
    "key": "paramount-plus",
    "name": "Paramount+",
    "category": "subscriptions",
    "aliases": [
      "paramount plus",
      "paramount"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "paramount-plus",
    "symbol": null
  },
  {
    "key": "peacock",
    "name": "Peacock",
    "category": "subscriptions",
    "aliases": [
      "peacock",
      "peacock tv"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "peacock",
    "symbol": null
  },
  {
    "key": "crunchyroll",
    "name": "Crunchyroll",
    "category": "subscriptions",
    "aliases": [
      "crunchyroll"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "crunchyroll",
    "symbol": null
  },
  {
    "key": "twitch",
    "name": "Twitch",
    "category": "subscriptions",
    "aliases": [
      "twitch"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "twitch",
    "symbol": null
  },
  {
    "key": "starz",
    "name": "Starz",
    "category": "subscriptions",
    "aliases": [
      "starz"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "starz",
    "symbol": null
  },
  {
    "key": "showtime",
    "name": "Showtime",
    "category": "subscriptions",
    "aliases": [
      "showtime"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "showtime",
    "symbol": null
  },
  {
    "key": "mubi",
    "name": "MUBI",
    "category": "subscriptions",
    "aliases": [
      "mubi"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "mubi",
    "symbol": null
  },
  {
    "key": "tubi",
    "name": "Tubi",
    "category": "subscriptions",
    "aliases": [
      "tubi"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "tubi",
    "symbol": null
  },
  {
    "key": "roku",
    "name": "Roku",
    "category": "subscriptions",
    "aliases": [
      "roku"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "roku",
    "symbol": null
  },
  {
    "key": "vimeo",
    "name": "Vimeo",
    "category": "subscriptions",
    "aliases": [
      "vimeo"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "vimeo",
    "symbol": null
  },
  {
    "key": "fubo",
    "name": "Fubo",
    "category": "subscriptions",
    "aliases": [
      "fubo",
      "fubotv"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "fubo",
    "symbol": null
  },
  {
    "key": "amc-plus",
    "name": "AMC+",
    "category": "subscriptions",
    "aliases": [
      "amc plus"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "amc-plus",
    "symbol": null
  },
  {
    "key": "sling",
    "name": "Sling TV",
    "category": "subscriptions",
    "aliases": [
      "sling tv"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "sling",
    "symbol": null
  },
  {
    "key": "directv",
    "name": "DirecTV",
    "category": "subscriptions",
    "aliases": [
      "directv"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "directv",
    "symbol": null
  },
  {
    "key": "espn",
    "name": "ESPN",
    "category": "subscriptions",
    "aliases": [
      "espn"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "espn",
    "symbol": null
  },
  {
    "key": "siriusxm",
    "name": "SiriusXM",
    "category": "subscriptions",
    "aliases": [
      "siriusxm",
      "sirius"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "siriusxm",
    "symbol": null
  },
  {
    "key": "pandora",
    "name": "Pandora",
    "category": "subscriptions",
    "aliases": [
      "pandora"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "pandora",
    "symbol": null
  },
  {
    "key": "tidal",
    "name": "Tidal",
    "category": "subscriptions",
    "aliases": [
      "tidal"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "tidal",
    "symbol": null
  },
  {
    "key": "soundcloud",
    "name": "SoundCloud",
    "category": "subscriptions",
    "aliases": [
      "soundcloud"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "soundcloud",
    "symbol": null
  },
  {
    "key": "deezer",
    "name": "Deezer",
    "category": "subscriptions",
    "aliases": [
      "deezer"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "deezer",
    "symbol": null
  },
  {
    "key": "iheartradio",
    "name": "iHeartRadio",
    "category": "subscriptions",
    "aliases": [
      "iheartradio",
      "iheart"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "iheartradio",
    "symbol": null
  },
  {
    "key": "audible",
    "name": "Audible",
    "category": "subscriptions",
    "aliases": [
      "audible"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "audible",
    "symbol": null
  },
  {
    "key": "scribd",
    "name": "Scribd",
    "category": "subscriptions",
    "aliases": [
      "scribd"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "scribd",
    "symbol": null
  },
  {
    "key": "playstation",
    "name": "PlayStation",
    "category": "subscriptions",
    "aliases": [
      "playstation",
      "ps plus"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "playstation",
    "symbol": null
  },
  {
    "key": "xbox",
    "name": "Xbox",
    "category": "subscriptions",
    "aliases": [
      "xbox",
      "game pass",
      "xbox game pass"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "xbox",
    "symbol": null
  },
  {
    "key": "nintendo",
    "name": "Nintendo",
    "category": "subscriptions",
    "aliases": [
      "nintendo",
      "nintendo online",
      "nintendo switch",
      "switch online"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "nintendo",
    "symbol": null
  },
  {
    "key": "steam",
    "name": "Steam",
    "category": "subscriptions",
    "aliases": [
      "steam"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "steam",
    "symbol": null
  },
  {
    "key": "ea",
    "name": "EA",
    "category": "subscriptions",
    "aliases": [
      "ea play",
      "electronic arts"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "ea",
    "symbol": null
  },
  {
    "key": "epic-games",
    "name": "Epic Games",
    "category": "subscriptions",
    "aliases": [
      "epic games"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "epic-games",
    "symbol": null
  },
  {
    "key": "roblox",
    "name": "Roblox",
    "category": "subscriptions",
    "aliases": [
      "roblox"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "roblox",
    "symbol": null
  },
  {
    "key": "nvidia",
    "name": "NVIDIA",
    "category": "subscriptions",
    "aliases": [
      "nvidia",
      "geforce now"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "nvidia",
    "symbol": null
  },
  {
    "key": "ubisoft",
    "name": "Ubisoft",
    "category": "subscriptions",
    "aliases": [
      "ubisoft"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "ubisoft",
    "symbol": null
  },
  {
    "key": "battle-net",
    "name": "Battle.net",
    "category": "subscriptions",
    "aliases": [
      "battle net",
      "blizzard"
    ],
    "qualifiers": [
      "tv",
      "live",
      "streaming",
      "4k",
      "hd",
      "bundle",
      "online"
    ],
    "icon": "battle-net",
    "symbol": null
  },
  {
    "key": "amc-theatres",
    "name": "AMC Theatres",
    "category": "subscriptions",
    "aliases": [
      "amc",
      "amc theatres",
      "amc theaters"
    ],
    "qualifiers": [
      "movie",
      "movies",
      "cinema",
      "cinemas",
      "theater",
      "theatre",
      "theaters",
      "theatres",
      "ticket",
      "tickets",
      "stubs",
      "tavern"
    ],
    "icon": "amc-theatres",
    "symbol": "film"
  },
  {
    "key": "cinemark",
    "name": "Cinemark",
    "category": "subscriptions",
    "aliases": [
      "cinemark",
      "cinemark theatres",
      "cinemark theaters"
    ],
    "qualifiers": [
      "movie",
      "movies",
      "cinema",
      "cinemas",
      "theater",
      "theatre",
      "theaters",
      "theatres",
      "ticket",
      "tickets",
      "stubs",
      "tavern"
    ],
    "icon": "cinemark",
    "symbol": "film"
  },
  {
    "key": "marcus-theatres",
    "name": "Marcus Theatres",
    "category": "subscriptions",
    "aliases": [
      "marcus",
      "marcus theatres",
      "marcus theaters",
      "marcus cinema",
      "movie tavern"
    ],
    "qualifiers": [
      "movie",
      "movies",
      "cinema",
      "cinemas",
      "theater",
      "theatre",
      "theaters",
      "theatres",
      "ticket",
      "tickets",
      "stubs",
      "tavern"
    ],
    "icon": "marcus-theatres",
    "symbol": "film"
  },
  {
    "key": "regal",
    "name": "Regal",
    "category": "subscriptions",
    "aliases": [
      "regal",
      "regal cinemas",
      "regal cinema"
    ],
    "qualifiers": [
      "movie",
      "movies",
      "cinema",
      "cinemas",
      "theater",
      "theatre",
      "theaters",
      "theatres",
      "ticket",
      "tickets",
      "stubs",
      "tavern"
    ],
    "icon": "regal",
    "symbol": "film"
  },
  {
    "key": "patreon",
    "name": "Patreon",
    "category": "subscriptions",
    "aliases": [
      "patreon"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "patreon",
    "symbol": null
  },
  {
    "key": "substack",
    "name": "Substack",
    "category": "subscriptions",
    "aliases": [
      "substack"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "substack",
    "symbol": null
  },
  {
    "key": "medium",
    "name": "Medium",
    "category": "subscriptions",
    "aliases": [
      "medium"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "medium",
    "symbol": null
  },
  {
    "key": "new-york-times",
    "name": "New York Times",
    "category": "subscriptions",
    "aliases": [
      "new york times",
      "nytimes",
      "nyt"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "new-york-times",
    "symbol": null
  },
  {
    "key": "duolingo",
    "name": "Duolingo",
    "category": "subscriptions",
    "aliases": [
      "duolingo"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "duolingo",
    "symbol": null
  },
  {
    "key": "coursera",
    "name": "Coursera",
    "category": "subscriptions",
    "aliases": [
      "coursera"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "coursera",
    "symbol": null
  },
  {
    "key": "udemy",
    "name": "Udemy",
    "category": "subscriptions",
    "aliases": [
      "udemy"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "udemy",
    "symbol": null
  },
  {
    "key": "skillshare",
    "name": "Skillshare",
    "category": "subscriptions",
    "aliases": [
      "skillshare"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "skillshare",
    "symbol": null
  },
  {
    "key": "headspace",
    "name": "Headspace",
    "category": "subscriptions",
    "aliases": [
      "headspace"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "headspace",
    "symbol": null
  },
  {
    "key": "calm",
    "name": "Calm",
    "category": "subscriptions",
    "aliases": [
      "calm"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "calm",
    "symbol": null
  },
  {
    "key": "betterhelp",
    "name": "BetterHelp",
    "category": "subscriptions",
    "aliases": [
      "betterhelp"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "betterhelp",
    "symbol": null
  },
  {
    "key": "noom",
    "name": "Noom",
    "category": "subscriptions",
    "aliases": [
      "noom"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "noom",
    "symbol": null
  },
  {
    "key": "myfitnesspal",
    "name": "MyFitnessPal",
    "category": "subscriptions",
    "aliases": [
      "myfitnesspal"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "myfitnesspal",
    "symbol": null
  },
  {
    "key": "strava",
    "name": "Strava",
    "category": "subscriptions",
    "aliases": [
      "strava"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "strava",
    "symbol": null
  },
  {
    "key": "peloton",
    "name": "Peloton",
    "category": "subscriptions",
    "aliases": [
      "peloton"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "peloton",
    "symbol": null
  },
  {
    "key": "fitbit",
    "name": "Fitbit",
    "category": "subscriptions",
    "aliases": [
      "fitbit"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "fitbit",
    "symbol": null
  },
  {
    "key": "garmin",
    "name": "Garmin",
    "category": "subscriptions",
    "aliases": [
      "garmin",
      "garmin connect"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "garmin",
    "symbol": null
  },
  {
    "key": "whoop",
    "name": "WHOOP",
    "category": "subscriptions",
    "aliases": [
      "whoop"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "whoop",
    "symbol": null
  },
  {
    "key": "oura",
    "name": "Oura",
    "category": "subscriptions",
    "aliases": [
      "oura",
      "oura ring"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "oura",
    "symbol": null
  },
  {
    "key": "classpass",
    "name": "ClassPass",
    "category": "subscriptions",
    "aliases": [
      "classpass"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "classpass",
    "symbol": null
  },
  {
    "key": "planet-fitness",
    "name": "Planet Fitness",
    "category": "subscriptions",
    "aliases": [
      "planet fitness"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "planet-fitness",
    "symbol": null
  },
  {
    "key": "anytime-fitness",
    "name": "Anytime Fitness",
    "category": "subscriptions",
    "aliases": [
      "anytime fitness"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "anytime-fitness",
    "symbol": null
  },
  {
    "key": "la-fitness",
    "name": "LA Fitness",
    "category": "subscriptions",
    "aliases": [
      "la fitness"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "la-fitness",
    "symbol": null
  },
  {
    "key": "equinox",
    "name": "Equinox",
    "category": "subscriptions",
    "aliases": [
      "equinox"
    ],
    "qualifiers": [
      "digital",
      "news",
      "class",
      "classes",
      "gym",
      "fitness"
    ],
    "icon": "equinox",
    "symbol": null
  },
  {
    "key": "reddit",
    "name": "Reddit",
    "category": "subscriptions",
    "aliases": [
      "reddit"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "reddit",
    "symbol": null
  },
  {
    "key": "discord",
    "name": "Discord",
    "category": "subscriptions",
    "aliases": [
      "discord"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "discord",
    "symbol": null
  },
  {
    "key": "telegram",
    "name": "Telegram",
    "category": "subscriptions",
    "aliases": [
      "telegram"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "telegram",
    "symbol": null
  },
  {
    "key": "snapchat",
    "name": "Snapchat",
    "category": "subscriptions",
    "aliases": [
      "snapchat"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "snapchat",
    "symbol": null
  },
  {
    "key": "tiktok",
    "name": "TikTok",
    "category": "subscriptions",
    "aliases": [
      "tiktok"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "tiktok",
    "symbol": null
  },
  {
    "key": "meta",
    "name": "Meta",
    "category": "subscriptions",
    "aliases": [
      "meta"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "meta",
    "symbol": null
  },
  {
    "key": "facebook",
    "name": "Facebook",
    "category": "subscriptions",
    "aliases": [
      "facebook"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "facebook",
    "symbol": null
  },
  {
    "key": "instagram",
    "name": "Instagram",
    "category": "subscriptions",
    "aliases": [
      "instagram"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "instagram",
    "symbol": null
  },
  {
    "key": "linkedin",
    "name": "LinkedIn",
    "category": "subscriptions",
    "aliases": [
      "linked in"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "linkedin",
    "symbol": null
  },
  {
    "key": "x",
    "name": "X",
    "category": "subscriptions",
    "aliases": [
      "x",
      "twitter"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "x",
    "symbol": null
  },
  {
    "key": "tinder",
    "name": "Tinder",
    "category": "subscriptions",
    "aliases": [
      "tinder"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "tinder",
    "symbol": null
  },
  {
    "key": "okcupid",
    "name": "OkCupid",
    "category": "subscriptions",
    "aliases": [
      "okcupid"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "okcupid",
    "symbol": null
  },
  {
    "key": "bumble",
    "name": "Bumble",
    "category": "subscriptions",
    "aliases": [
      "bumble"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "bumble",
    "symbol": null
  },
  {
    "key": "hinge",
    "name": "Hinge",
    "category": "subscriptions",
    "aliases": [
      "hinge"
    ],
    "qualifiers": [
      "ads",
      "verified",
      "nitro",
      "gold"
    ],
    "icon": "hinge",
    "symbol": null
  },
  {
    "key": "apple",
    "name": "Apple",
    "category": "subscriptions",
    "aliases": [
      "apple",
      "apple one",
      "apple care",
      "apple fitness",
      "fitness plus"
    ],
    "qualifiers": [
      "storage"
    ],
    "icon": "apple",
    "symbol": null
  },
  {
    "key": "apple-card",
    "name": "Apple Card",
    "category": "creditCards",
    "aliases": [
      "apple card"
    ],
    "qualifiers": [
      "storage"
    ],
    "icon": "apple",
    "symbol": null
  },
  {
    "key": "apple-music",
    "name": "Apple Music",
    "category": "subscriptions",
    "aliases": [
      "apple music"
    ],
    "qualifiers": [
      "storage"
    ],
    "icon": "apple-music",
    "symbol": null
  },
  {
    "key": "apple-tv",
    "name": "Apple TV",
    "category": "subscriptions",
    "aliases": [
      "apple tv"
    ],
    "qualifiers": [
      "storage"
    ],
    "icon": "apple-tv",
    "symbol": null
  },
  {
    "key": "apple-arcade",
    "name": "Apple Arcade",
    "category": "subscriptions",
    "aliases": [
      "apple arcade"
    ],
    "qualifiers": [
      "storage"
    ],
    "icon": "apple-arcade",
    "symbol": null
  },
  {
    "key": "icloud",
    "name": "iCloud",
    "category": "subscriptions",
    "aliases": [
      "icloud"
    ],
    "qualifiers": [
      "storage"
    ],
    "icon": "icloud",
    "symbol": null
  },
  {
    "key": "openai",
    "name": "ChatGPT",
    "category": "subscriptions",
    "aliases": [
      "chatgpt",
      "open ai"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "openai",
    "symbol": null
  },
  {
    "key": "claude",
    "name": "Claude",
    "category": "subscriptions",
    "aliases": [
      "claude"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "claude",
    "symbol": null
  },
  {
    "key": "anthropic",
    "name": "Anthropic",
    "category": "subscriptions",
    "aliases": [
      "anthropic"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "anthropic",
    "symbol": null
  },
  {
    "key": "cursor",
    "name": "Cursor",
    "category": "subscriptions",
    "aliases": [
      "cursor"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "cursor",
    "symbol": null
  },
  {
    "key": "perplexity",
    "name": "Perplexity",
    "category": "subscriptions",
    "aliases": [
      "perplexity"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "perplexity",
    "symbol": null
  },
  {
    "key": "gemini",
    "name": "Google Gemini",
    "category": "subscriptions",
    "aliases": [
      "google gemini",
      "gemini",
      "google ai"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "gemini",
    "symbol": null
  },
  {
    "key": "github-copilot",
    "name": "GitHub Copilot",
    "category": "subscriptions",
    "aliases": [
      "github copilot"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "github-copilot",
    "symbol": null
  },
  {
    "key": "grok",
    "name": "Grok",
    "category": "subscriptions",
    "aliases": [
      "grok",
      "supergrok",
      "xai"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "grok",
    "symbol": null
  },
  {
    "key": "midjourney",
    "name": "Midjourney",
    "category": "subscriptions",
    "aliases": [
      "midjourney"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "midjourney",
    "symbol": null
  },
  {
    "key": "runway",
    "name": "Runway",
    "category": "subscriptions",
    "aliases": [
      "runway",
      "runway ml"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "runway",
    "symbol": null
  },
  {
    "key": "windsurf",
    "name": "Windsurf",
    "category": "subscriptions",
    "aliases": [
      "windsurf",
      "codeium"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "windsurf",
    "symbol": null
  },
  {
    "key": "hugging-face",
    "name": "Hugging Face",
    "category": "subscriptions",
    "aliases": [
      "hugging face"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "hugging-face",
    "symbol": null
  },
  {
    "key": "mistral",
    "name": "Mistral AI",
    "category": "subscriptions",
    "aliases": [
      "mistral"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "mistral",
    "symbol": null
  },
  {
    "key": "deepseek",
    "name": "DeepSeek",
    "category": "subscriptions",
    "aliases": [
      "deepseek"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "deepseek",
    "symbol": null
  },
  {
    "key": "poe",
    "name": "Poe",
    "category": "subscriptions",
    "aliases": [
      "poe"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "poe",
    "symbol": null
  },
  {
    "key": "elevenlabs",
    "name": "ElevenLabs",
    "category": "subscriptions",
    "aliases": [
      "eleven labs"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "elevenlabs",
    "symbol": null
  },
  {
    "key": "suno",
    "name": "Suno",
    "category": "subscriptions",
    "aliases": [
      "suno"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "suno",
    "symbol": null
  },
  {
    "key": "lovable",
    "name": "Lovable",
    "category": "subscriptions",
    "aliases": [
      "lovable"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "lovable",
    "symbol": null
  },
  {
    "key": "base44",
    "name": "Base44",
    "category": "subscriptions",
    "aliases": [
      "base 44"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "base44",
    "symbol": null
  },
  {
    "key": "groq",
    "name": "Groq",
    "category": "subscriptions",
    "aliases": [
      "groq"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "groq",
    "symbol": null
  },
  {
    "key": "openrouter",
    "name": "OpenRouter",
    "category": "subscriptions",
    "aliases": [
      "open router"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "openrouter",
    "symbol": null
  },
  {
    "key": "replicate",
    "name": "Replicate",
    "category": "subscriptions",
    "aliases": [
      "replicate"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "replicate",
    "symbol": null
  },
  {
    "key": "ollama",
    "name": "Ollama",
    "category": "subscriptions",
    "aliases": [
      "ollama"
    ],
    "qualifiers": [
      "credits",
      "api",
      "usage"
    ],
    "icon": "ollama",
    "symbol": null
  },
  {
    "key": "github",
    "name": "GitHub",
    "category": "subscriptions",
    "aliases": [
      "github"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "github",
    "symbol": null
  },
  {
    "key": "gitlab",
    "name": "GitLab",
    "category": "subscriptions",
    "aliases": [
      "gitlab"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "gitlab",
    "symbol": null
  },
  {
    "key": "bitbucket",
    "name": "Bitbucket",
    "category": "subscriptions",
    "aliases": [
      "bitbucket"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "bitbucket",
    "symbol": null
  },
  {
    "key": "vercel",
    "name": "Vercel",
    "category": "subscriptions",
    "aliases": [
      "vercel"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "vercel",
    "symbol": null
  },
  {
    "key": "netlify",
    "name": "Netlify",
    "category": "subscriptions",
    "aliases": [
      "netlify"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "netlify",
    "symbol": null
  },
  {
    "key": "replit",
    "name": "Replit",
    "category": "subscriptions",
    "aliases": [
      "replit"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "replit",
    "symbol": null
  },
  {
    "key": "jetbrains",
    "name": "JetBrains",
    "category": "subscriptions",
    "aliases": [
      "jetbrains"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "jetbrains",
    "symbol": null
  },
  {
    "key": "cloudflare",
    "name": "Cloudflare",
    "category": "subscriptions",
    "aliases": [
      "cloudflare"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "cloudflare",
    "symbol": null
  },
  {
    "key": "supabase",
    "name": "Supabase",
    "category": "subscriptions",
    "aliases": [
      "supabase",
      "superbase"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "supabase",
    "symbol": null
  },
  {
    "key": "firebase",
    "name": "Firebase",
    "category": "subscriptions",
    "aliases": [
      "firebase"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "firebase",
    "symbol": null
  },
  {
    "key": "heroku",
    "name": "Heroku",
    "category": "subscriptions",
    "aliases": [
      "heroku"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "heroku",
    "symbol": null
  },
  {
    "key": "render",
    "name": "Render",
    "category": "subscriptions",
    "aliases": [
      "render",
      "render com"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "render",
    "symbol": null
  },
  {
    "key": "railway",
    "name": "Railway",
    "category": "subscriptions",
    "aliases": [
      "railway",
      "railway app"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "railway",
    "symbol": null
  },
  {
    "key": "digitalocean",
    "name": "DigitalOcean",
    "category": "subscriptions",
    "aliases": [
      "digital ocean"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "digitalocean",
    "symbol": null
  },
  {
    "key": "aws",
    "name": "AWS",
    "category": "subscriptions",
    "aliases": [
      "aws",
      "amazon web services"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "aws",
    "symbol": null
  },
  {
    "key": "azure",
    "name": "Microsoft Azure",
    "category": "subscriptions",
    "aliases": [
      "azure",
      "microsoft azure"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "azure",
    "symbol": null
  },
  {
    "key": "google-cloud",
    "name": "Google Cloud",
    "category": "subscriptions",
    "aliases": [
      "google cloud",
      "gcp"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "google-cloud",
    "symbol": null
  },
  {
    "key": "linode",
    "name": "Linode",
    "category": "subscriptions",
    "aliases": [
      "linode"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "linode",
    "symbol": null
  },
  {
    "key": "docker",
    "name": "Docker",
    "category": "subscriptions",
    "aliases": [
      "docker"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "docker",
    "symbol": null
  },
  {
    "key": "postman",
    "name": "Postman",
    "category": "subscriptions",
    "aliases": [
      "postman"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "postman",
    "symbol": null
  },
  {
    "key": "sentry",
    "name": "Sentry",
    "category": "subscriptions",
    "aliases": [
      "sentry"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "sentry",
    "symbol": null
  },
  {
    "key": "tailscale",
    "name": "Tailscale",
    "category": "subscriptions",
    "aliases": [
      "tailscale"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "tailscale",
    "symbol": null
  },
  {
    "key": "backblaze",
    "name": "Backblaze",
    "category": "subscriptions",
    "aliases": [
      "backblaze"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "backblaze",
    "symbol": null
  },
  {
    "key": "namecheap",
    "name": "Namecheap",
    "category": "subscriptions",
    "aliases": [
      "namecheap"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "namecheap",
    "symbol": null
  },
  {
    "key": "hostinger",
    "name": "Hostinger",
    "category": "subscriptions",
    "aliases": [
      "hostinger"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "hostinger",
    "symbol": null
  },
  {
    "key": "godaddy",
    "name": "GoDaddy",
    "category": "subscriptions",
    "aliases": [
      "godaddy"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "godaddy",
    "symbol": null
  },
  {
    "key": "squarespace",
    "name": "Squarespace",
    "category": "subscriptions",
    "aliases": [
      "squarespace"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "squarespace",
    "symbol": null
  },
  {
    "key": "wix",
    "name": "Wix",
    "category": "subscriptions",
    "aliases": [
      "wix"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "wix",
    "symbol": null
  },
  {
    "key": "wordpress",
    "name": "WordPress",
    "category": "subscriptions",
    "aliases": [
      "wordpress"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "wordpress",
    "symbol": null
  },
  {
    "key": "ghost",
    "name": "Ghost",
    "category": "subscriptions",
    "aliases": [
      "ghost org",
      "ghost pro"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "ghost",
    "symbol": null
  },
  {
    "key": "shopify",
    "name": "Shopify",
    "category": "subscriptions",
    "aliases": [
      "shopify"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "shopify",
    "symbol": null
  },
  {
    "key": "stripe",
    "name": "Stripe",
    "category": "subscriptions",
    "aliases": [
      "stripe"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "stripe",
    "symbol": null
  },
  {
    "key": "fly",
    "name": "Fly.io",
    "category": "subscriptions",
    "aliases": [
      "fly",
      "flyio"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "fly",
    "symbol": null
  },
  {
    "key": "neon",
    "name": "Neon",
    "category": "subscriptions",
    "aliases": [
      "neon"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "neon",
    "symbol": null
  },
  {
    "key": "v0",
    "name": "v0",
    "category": "subscriptions",
    "aliases": [
      "v0"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "v0",
    "symbol": null
  },
  {
    "key": "clerk",
    "name": "Clerk",
    "category": "subscriptions",
    "aliases": [
      "clerk"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "clerk",
    "symbol": null
  },
  {
    "key": "resend",
    "name": "Resend",
    "category": "subscriptions",
    "aliases": [
      "resend"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "resend",
    "symbol": null
  },
  {
    "key": "convex",
    "name": "Convex",
    "category": "subscriptions",
    "aliases": [
      "convex"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "convex",
    "symbol": null
  },
  {
    "key": "upstash",
    "name": "Upstash",
    "category": "subscriptions",
    "aliases": [
      "upstash"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "upstash",
    "symbol": null
  },
  {
    "key": "mongodb",
    "name": "MongoDB",
    "category": "subscriptions",
    "aliases": [
      "mongo db"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "mongodb",
    "symbol": null
  },
  {
    "key": "planetscale",
    "name": "PlanetScale",
    "category": "subscriptions",
    "aliases": [
      "planet scale"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "planetscale",
    "symbol": null
  },
  {
    "key": "turso",
    "name": "Turso",
    "category": "subscriptions",
    "aliases": [
      "turso"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "turso",
    "symbol": null
  },
  {
    "key": "posthog",
    "name": "PostHog",
    "category": "subscriptions",
    "aliases": [
      "post hog"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "posthog",
    "symbol": null
  },
  {
    "key": "appwrite",
    "name": "Appwrite",
    "category": "subscriptions",
    "aliases": [
      "appwrite"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "appwrite",
    "symbol": null
  },
  {
    "key": "deno",
    "name": "Deno",
    "category": "subscriptions",
    "aliases": [
      "deno"
    ],
    "qualifiers": [
      "hosting",
      "domain",
      "domains",
      "cloud",
      "website",
      "site",
      "server",
      "api",
      "usage",
      "email"
    ],
    "icon": "deno",
    "symbol": null
  },
  {
    "key": "adobe",
    "name": "Adobe",
    "category": "subscriptions",
    "aliases": [
      "adobe",
      "creative cloud",
      "adobe creative cloud",
      "adobe cc"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "adobe",
    "symbol": null
  },
  {
    "key": "photoshop",
    "name": "Adobe Photoshop",
    "category": "subscriptions",
    "aliases": [
      "photoshop",
      "adobe photoshop"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "photoshop",
    "symbol": null
  },
  {
    "key": "lightroom",
    "name": "Adobe Lightroom",
    "category": "subscriptions",
    "aliases": [
      "lightroom",
      "adobe lightroom"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "lightroom",
    "symbol": null
  },
  {
    "key": "illustrator",
    "name": "Adobe Illustrator",
    "category": "subscriptions",
    "aliases": [
      "adobe illustrator"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "illustrator",
    "symbol": null
  },
  {
    "key": "premiere",
    "name": "Adobe Premiere",
    "category": "subscriptions",
    "aliases": [
      "adobe premiere",
      "premiere pro"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "premiere",
    "symbol": null
  },
  {
    "key": "figma",
    "name": "Figma",
    "category": "subscriptions",
    "aliases": [
      "figma"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "figma",
    "symbol": null
  },
  {
    "key": "canva",
    "name": "Canva",
    "category": "subscriptions",
    "aliases": [
      "canva"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "canva",
    "symbol": null
  },
  {
    "key": "sketch",
    "name": "Sketch",
    "category": "subscriptions",
    "aliases": [
      "sketch app"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "sketch",
    "symbol": null
  },
  {
    "key": "framer",
    "name": "Framer",
    "category": "subscriptions",
    "aliases": [
      "framer"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "framer",
    "symbol": null
  },
  {
    "key": "webflow",
    "name": "Webflow",
    "category": "subscriptions",
    "aliases": [
      "webflow"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "webflow",
    "symbol": null
  },
  {
    "key": "autodesk",
    "name": "Autodesk",
    "category": "subscriptions",
    "aliases": [
      "autodesk"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "autodesk",
    "symbol": null
  },
  {
    "key": "unity",
    "name": "Unity",
    "category": "subscriptions",
    "aliases": [
      "unity pro",
      "unity3d",
      "unity plus"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "unity",
    "symbol": null
  },
  {
    "key": "notion",
    "name": "Notion",
    "category": "subscriptions",
    "aliases": [
      "notion"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "notion",
    "symbol": null
  },
  {
    "key": "linear",
    "name": "Linear",
    "category": "subscriptions",
    "aliases": [
      "linear",
      "linear app"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "linear",
    "symbol": null
  },
  {
    "key": "miro",
    "name": "Miro",
    "category": "subscriptions",
    "aliases": [
      "miro"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "miro",
    "symbol": null
  },
  {
    "key": "airtable",
    "name": "Airtable",
    "category": "subscriptions",
    "aliases": [
      "airtable"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "airtable",
    "symbol": null
  },
  {
    "key": "asana",
    "name": "Asana",
    "category": "subscriptions",
    "aliases": [
      "asana"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "asana",
    "symbol": null
  },
  {
    "key": "trello",
    "name": "Trello",
    "category": "subscriptions",
    "aliases": [
      "trello"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "trello",
    "symbol": null
  },
  {
    "key": "jira",
    "name": "Jira",
    "category": "subscriptions",
    "aliases": [
      "jira"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "jira",
    "symbol": null
  },
  {
    "key": "confluence",
    "name": "Confluence",
    "category": "subscriptions",
    "aliases": [
      "confluence"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "confluence",
    "symbol": null
  },
  {
    "key": "atlassian",
    "name": "Atlassian",
    "category": "subscriptions",
    "aliases": [
      "atlassian"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "atlassian",
    "symbol": null
  },
  {
    "key": "clickup",
    "name": "ClickUp",
    "category": "subscriptions",
    "aliases": [
      "clickup"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "clickup",
    "symbol": null
  },
  {
    "key": "monday",
    "name": "monday.com",
    "category": "subscriptions",
    "aliases": [
      "monday com"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "monday",
    "symbol": null
  },
  {
    "key": "todoist",
    "name": "Todoist",
    "category": "subscriptions",
    "aliases": [
      "todoist"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "todoist",
    "symbol": null
  },
  {
    "key": "things",
    "name": "Things",
    "category": "subscriptions",
    "aliases": [
      "things 3",
      "things app"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "things",
    "symbol": null
  },
  {
    "key": "evernote",
    "name": "Evernote",
    "category": "subscriptions",
    "aliases": [
      "evernote"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "evernote",
    "symbol": null
  },
  {
    "key": "obsidian",
    "name": "Obsidian",
    "category": "subscriptions",
    "aliases": [
      "obsidian"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "obsidian",
    "symbol": null
  },
  {
    "key": "raycast",
    "name": "Raycast",
    "category": "subscriptions",
    "aliases": [
      "raycast"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "raycast",
    "symbol": null
  },
  {
    "key": "grammarly",
    "name": "Grammarly",
    "category": "subscriptions",
    "aliases": [
      "grammarly"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "grammarly",
    "symbol": null
  },
  {
    "key": "slack",
    "name": "Slack",
    "category": "subscriptions",
    "aliases": [
      "slack"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "slack",
    "symbol": null
  },
  {
    "key": "zoom",
    "name": "Zoom",
    "category": "subscriptions",
    "aliases": [
      "zoom"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "zoom",
    "symbol": null
  },
  {
    "key": "loom",
    "name": "Loom",
    "category": "subscriptions",
    "aliases": [
      "loom"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "loom",
    "symbol": null
  },
  {
    "key": "calendly",
    "name": "Calendly",
    "category": "subscriptions",
    "aliases": [
      "calendly"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "calendly",
    "symbol": null
  },
  {
    "key": "docusign",
    "name": "DocuSign",
    "category": "subscriptions",
    "aliases": [
      "docusign"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "docusign",
    "symbol": null
  },
  {
    "key": "zapier",
    "name": "Zapier",
    "category": "subscriptions",
    "aliases": [
      "zapier"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "zapier",
    "symbol": null
  },
  {
    "key": "hubspot",
    "name": "HubSpot",
    "category": "subscriptions",
    "aliases": [
      "hubspot"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "hubspot",
    "symbol": null
  },
  {
    "key": "salesforce",
    "name": "Salesforce",
    "category": "subscriptions",
    "aliases": [
      "salesforce"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "salesforce",
    "symbol": null
  },
  {
    "key": "mailchimp",
    "name": "Mailchimp",
    "category": "subscriptions",
    "aliases": [
      "mailchimp"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "mailchimp",
    "symbol": null
  },
  {
    "key": "intercom",
    "name": "Intercom",
    "category": "subscriptions",
    "aliases": [
      "intercom"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "intercom",
    "symbol": null
  },
  {
    "key": "zendesk",
    "name": "Zendesk",
    "category": "subscriptions",
    "aliases": [
      "zendesk"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "zendesk",
    "symbol": null
  },
  {
    "key": "quickbooks",
    "name": "QuickBooks",
    "category": "subscriptions",
    "aliases": [
      "quickbooks"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "quickbooks",
    "symbol": null
  },
  {
    "key": "intuit",
    "name": "Intuit",
    "category": "subscriptions",
    "aliases": [
      "intuit"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "intuit",
    "symbol": null
  },
  {
    "key": "xero",
    "name": "Xero",
    "category": "subscriptions",
    "aliases": [
      "xero"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "xero",
    "symbol": null
  },
  {
    "key": "gusto",
    "name": "Gusto",
    "category": "subscriptions",
    "aliases": [
      "gusto"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "creative",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "vpn"
    ],
    "icon": "gusto",
    "symbol": null
  },
  {
    "key": "google",
    "name": "Google",
    "category": "subscriptions",
    "aliases": [
      "google"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "google",
    "symbol": null
  },
  {
    "key": "google-one",
    "name": "Google One",
    "category": "subscriptions",
    "aliases": [
      "google one"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "google-one",
    "symbol": null
  },
  {
    "key": "google-drive",
    "name": "Google Drive",
    "category": "subscriptions",
    "aliases": [
      "google drive"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "google-drive",
    "symbol": null
  },
  {
    "key": "google-workspace",
    "name": "Google Workspace",
    "category": "subscriptions",
    "aliases": [
      "google workspace",
      "g suite"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "google",
    "symbol": null
  },
  {
    "key": "gmail",
    "name": "Gmail",
    "category": "subscriptions",
    "aliases": [
      "gmail"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "gmail",
    "symbol": null
  },
  {
    "key": "google-play",
    "name": "Google Play",
    "category": "subscriptions",
    "aliases": [
      "google play",
      "play pass"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "google-play",
    "symbol": null
  },
  {
    "key": "google-home",
    "name": "Google Home",
    "category": "subscriptions",
    "aliases": [
      "google home",
      "google nest",
      "nest aware"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "google-home",
    "symbol": null
  },
  {
    "key": "microsoft",
    "name": "Microsoft",
    "category": "subscriptions",
    "aliases": [
      "microsoft",
      "microsoft 365",
      "office 365",
      "ms office",
      "microsoft office",
      "microsoft copilot"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "microsoft",
    "symbol": null
  },
  {
    "key": "onedrive",
    "name": "OneDrive",
    "category": "subscriptions",
    "aliases": [
      "one drive",
      "microsoft onedrive"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "onedrive",
    "symbol": null
  },
  {
    "key": "microsoft-teams",
    "name": "Microsoft Teams",
    "category": "subscriptions",
    "aliases": [
      "microsoft teams"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "microsoft-teams",
    "symbol": null
  },
  {
    "key": "dropbox",
    "name": "Dropbox",
    "category": "subscriptions",
    "aliases": [
      "dropbox"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "dropbox",
    "symbol": null
  },
  {
    "key": "box",
    "name": "Box",
    "category": "subscriptions",
    "aliases": [
      "box",
      "box com"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "box",
    "symbol": null
  },
  {
    "key": "proton",
    "name": "Proton",
    "category": "subscriptions",
    "aliases": [
      "proton",
      "proton unlimited"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "proton",
    "symbol": null
  },
  {
    "key": "proton-mail",
    "name": "Proton Mail",
    "category": "subscriptions",
    "aliases": [
      "protonmail"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "proton-mail",
    "symbol": null
  },
  {
    "key": "proton-vpn",
    "name": "Proton VPN",
    "category": "subscriptions",
    "aliases": [
      "proton vpn"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "proton-vpn",
    "symbol": null
  },
  {
    "key": "proton-drive",
    "name": "Proton Drive",
    "category": "subscriptions",
    "aliases": [
      "proton drive"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "proton-drive",
    "symbol": null
  },
  {
    "key": "1password",
    "name": "1Password",
    "category": "subscriptions",
    "aliases": [
      "1password",
      "one password"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "1password",
    "symbol": null
  },
  {
    "key": "bitwarden",
    "name": "Bitwarden",
    "category": "subscriptions",
    "aliases": [
      "bitwarden"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "bitwarden",
    "symbol": null
  },
  {
    "key": "lastpass",
    "name": "LastPass",
    "category": "subscriptions",
    "aliases": [
      "lastpass"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "lastpass",
    "symbol": null
  },
  {
    "key": "dashlane",
    "name": "Dashlane",
    "category": "subscriptions",
    "aliases": [
      "dashlane"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "dashlane",
    "symbol": null
  },
  {
    "key": "nordvpn",
    "name": "NordVPN",
    "category": "subscriptions",
    "aliases": [
      "nordvpn"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "nordvpn",
    "symbol": null
  },
  {
    "key": "expressvpn",
    "name": "ExpressVPN",
    "category": "subscriptions",
    "aliases": [
      "expressvpn"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "expressvpn",
    "symbol": null
  },
  {
    "key": "surfshark",
    "name": "Surfshark",
    "category": "subscriptions",
    "aliases": [
      "surfshark"
    ],
    "qualifiers": [
      "storage",
      "cloud",
      "workspace",
      "email",
      "seat",
      "seats",
      "license",
      "gb",
      "tb"
    ],
    "icon": "surfshark",
    "symbol": null
  },
  {
    "key": "amex",
    "name": "American Express",
    "category": "creditCards",
    "aliases": [
      "amex",
      "american express"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "gold",
      "platinum",
      "green",
      "blue",
      "cash",
      "delta",
      "hilton",
      "marriott",
      "everyday"
    ],
    "icon": "amex",
    "symbol": "creditcard"
  },
  {
    "key": "capital-one",
    "name": "Capital One",
    "category": "creditCards",
    "aliases": [
      "capital one"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "venture",
      "venturex",
      "x",
      "quicksilver",
      "savor",
      "spark",
      "360"
    ],
    "icon": "capital-one",
    "symbol": "creditcard"
  },
  {
    "key": "citi",
    "name": "Citi",
    "category": "creditCards",
    "aliases": [
      "citi",
      "citibank"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "double",
      "cash",
      "custom",
      "strata",
      "premier",
      "costco",
      "aadvantage",
      "diamond",
      "simplicity"
    ],
    "icon": "citi",
    "symbol": "creditcard"
  },
  {
    "key": "chase",
    "name": "Chase",
    "category": "creditCards",
    "aliases": [
      "chase"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "sapphire",
      "reserve",
      "freedom",
      "flex",
      "ink",
      "slate",
      "amazon",
      "united",
      "southwest",
      "mortgage",
      "auto"
    ],
    "icon": "chase",
    "symbol": "creditcard"
  },
  {
    "key": "discover",
    "name": "Discover",
    "category": "creditCards",
    "aliases": [
      "discover"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "it",
      "miles",
      "chrome"
    ],
    "icon": "discover",
    "symbol": "creditcard"
  },
  {
    "key": "bank-of-america",
    "name": "Bank of America",
    "category": "creditCards",
    "aliases": [
      "bank of america",
      "bofa",
      "boa"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "travel",
      "cash",
      "customized",
      "mortgage",
      "alaska"
    ],
    "icon": "bank-of-america",
    "symbol": "creditcard"
  },
  {
    "key": "wells-fargo",
    "name": "Wells Fargo",
    "category": "creditCards",
    "aliases": [
      "wells fargo"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "active",
      "cash",
      "autograph",
      "reflect",
      "mortgage",
      "auto",
      "bilt"
    ],
    "icon": "wells-fargo",
    "symbol": "creditcard"
  },
  {
    "key": "barclays",
    "name": "Barclays",
    "category": "creditCards",
    "aliases": [
      "barclays",
      "barclaycard"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "barclays",
    "symbol": "creditcard"
  },
  {
    "key": "goldman-sachs",
    "name": "Goldman Sachs",
    "category": "creditCards",
    "aliases": [
      "goldman sachs"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "goldman-sachs",
    "symbol": "creditcard"
  },
  {
    "key": "hsbc",
    "name": "HSBC",
    "category": "creditCards",
    "aliases": [
      "hsbc"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "hsbc",
    "symbol": "creditcard"
  },
  {
    "key": "visa",
    "name": "Visa",
    "category": "creditCards",
    "aliases": [
      "visa"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "visa",
    "symbol": "creditcard"
  },
  {
    "key": "mastercard",
    "name": "Mastercard",
    "category": "creditCards",
    "aliases": [
      "master card"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "mastercard",
    "symbol": "creditcard"
  },
  {
    "key": "klarna",
    "name": "Klarna",
    "category": "creditCards",
    "aliases": [
      "klarna"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "klarna",
    "symbol": "creditcard"
  },
  {
    "key": "afterpay",
    "name": "Afterpay",
    "category": "creditCards",
    "aliases": [
      "afterpay"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "afterpay",
    "symbol": "creditcard"
  },
  {
    "key": "revolut",
    "name": "Revolut",
    "category": "creditCards",
    "aliases": [
      "revolut"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "revolut",
    "symbol": "creditcard"
  },
  {
    "key": "monzo",
    "name": "Monzo",
    "category": "creditCards",
    "aliases": [
      "monzo"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "monzo",
    "symbol": "creditcard"
  },
  {
    "key": "n26",
    "name": "N26",
    "category": "creditCards",
    "aliases": [
      "n26"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "n26",
    "symbol": "creditcard"
  },
  {
    "key": "us-bank",
    "name": "U.S. Bank",
    "category": "creditCards",
    "aliases": [
      "usbank"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred",
      "altitude"
    ],
    "icon": "us-bank",
    "symbol": "creditcard"
  },
  {
    "key": "synchrony",
    "name": "Synchrony",
    "category": "creditCards",
    "aliases": [
      "synchrony"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "synchrony",
    "symbol": "creditcard"
  },
  {
    "key": "pnc",
    "name": "PNC",
    "category": "creditCards",
    "aliases": [
      "pnc"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "pnc",
    "symbol": "creditcard"
  },
  {
    "key": "td-bank",
    "name": "TD Bank",
    "category": "creditCards",
    "aliases": [
      "td bank"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "td-bank",
    "symbol": "creditcard"
  },
  {
    "key": "truist",
    "name": "Truist",
    "category": "creditCards",
    "aliases": [
      "truist"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "truist",
    "symbol": "creditcard"
  },
  {
    "key": "ally",
    "name": "Ally",
    "category": "creditCards",
    "aliases": [
      "ally",
      "ally bank"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "ally",
    "symbol": "creditcard"
  },
  {
    "key": "navy-federal",
    "name": "Navy Federal",
    "category": "creditCards",
    "aliases": [
      "navy federal",
      "navy fed"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "navy-federal",
    "symbol": "creditcard"
  },
  {
    "key": "santander",
    "name": "Santander",
    "category": "creditCards",
    "aliases": [
      "santander"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "santander",
    "symbol": "creditcard"
  },
  {
    "key": "chime",
    "name": "Chime",
    "category": "creditCards",
    "aliases": [
      "chime"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "chime",
    "symbol": "creditcard"
  },
  {
    "key": "sofi",
    "name": "SoFi",
    "category": "creditCards",
    "aliases": [
      "sofi"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "sofi",
    "symbol": "creditcard"
  },
  {
    "key": "affirm",
    "name": "Affirm",
    "category": "creditCards",
    "aliases": [
      "affirm"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "affirm",
    "symbol": "creditcard"
  },
  {
    "key": "credit-karma",
    "name": "Credit Karma",
    "category": "creditCards",
    "aliases": [
      "credit karma"
    ],
    "qualifiers": [
      "card",
      "credit",
      "bank",
      "banking",
      "checking",
      "savings",
      "account",
      "loan",
      "visa",
      "mastercard",
      "rewards",
      "cashback",
      "points",
      "preferred"
    ],
    "icon": "credit-karma",
    "symbol": "creditcard"
  },
  {
    "key": "paypal",
    "name": "PayPal",
    "category": "transfers",
    "aliases": [
      "paypal"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "paypal",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "venmo",
    "name": "Venmo",
    "category": "transfers",
    "aliases": [
      "venmo"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "venmo",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "cash-app",
    "name": "Cash App",
    "category": "transfers",
    "aliases": [
      "cash app"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "cash-app",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "zelle",
    "name": "Zelle",
    "category": "transfers",
    "aliases": [
      "zelle"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "zelle",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "wise",
    "name": "Wise",
    "category": "transfers",
    "aliases": [
      "wise"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "wise",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "western-union",
    "name": "Western Union",
    "category": "transfers",
    "aliases": [
      "western union"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "western-union",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "remitly",
    "name": "Remitly",
    "category": "transfers",
    "aliases": [
      "remitly"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "remitly",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "ria",
    "name": "Ria",
    "category": "transfers",
    "aliases": [
      "ria",
      "ria money transfer"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "ria",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "moneygram",
    "name": "MoneyGram",
    "category": "transfers",
    "aliases": [
      "money gram"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "moneygram",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "payoneer",
    "name": "Payoneer",
    "category": "transfers",
    "aliases": [
      "payoneer"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "payoneer",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "worldremit",
    "name": "WorldRemit",
    "category": "transfers",
    "aliases": [
      "world remit"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "worldremit",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "xoom",
    "name": "Xoom",
    "category": "transfers",
    "aliases": [
      "xoom"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "xoom",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "xe",
    "name": "Xe",
    "category": "transfers",
    "aliases": [
      "xe"
    ],
    "qualifiers": [
      "transfer",
      "transfers",
      "send",
      "credit",
      "card",
      "rent",
      "money"
    ],
    "icon": "xe",
    "symbol": "arrow.left.arrow.right"
  },
  {
    "key": "sharethemeal",
    "name": "ShareTheMeal",
    "category": "other",
    "aliases": [
      "share the meal",
      "share a meal"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "sharethemeal",
    "symbol": null
  },
  {
    "key": "ketto",
    "name": "Ketto",
    "category": "other",
    "aliases": [
      "ketto",
      "keto"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "ketto",
    "symbol": null
  },
  {
    "key": "gofundme",
    "name": "GoFundMe",
    "category": "other",
    "aliases": [
      "go fund me"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "gofundme",
    "symbol": null
  },
  {
    "key": "justgiving",
    "name": "JustGiving",
    "category": "other",
    "aliases": [
      "just giving"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "justgiving",
    "symbol": null
  },
  {
    "key": "kiva",
    "name": "Kiva",
    "category": "other",
    "aliases": [
      "kiva"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "kiva",
    "symbol": null
  },
  {
    "key": "unicef",
    "name": "UNICEF",
    "category": "other",
    "aliases": [
      "unicef"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "unicef",
    "symbol": null
  },
  {
    "key": "oxfam",
    "name": "Oxfam",
    "category": "other",
    "aliases": [
      "oxfam"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "oxfam",
    "symbol": null
  },
  {
    "key": "red-cross",
    "name": "American Red Cross",
    "category": "other",
    "aliases": [
      "red cross",
      "american red cross"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "red-cross",
    "symbol": null
  },
  {
    "key": "wwf",
    "name": "WWF",
    "category": "other",
    "aliases": [
      "wwf",
      "world wildlife fund"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "wwf",
    "symbol": null
  },
  {
    "key": "st-jude",
    "name": "St. Jude",
    "category": "other",
    "aliases": [
      "stjude"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "st-jude",
    "symbol": null
  },
  {
    "key": "feeding-america",
    "name": "Feeding America",
    "category": "other",
    "aliases": [
      "feeding america"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "feeding-america",
    "symbol": null
  },
  {
    "key": "habitat",
    "name": "Habitat for Humanity",
    "category": "other",
    "aliases": [
      "habitat",
      "habitat for humanity"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "habitat",
    "symbol": null
  },
  {
    "key": "wikipedia",
    "name": "Wikipedia",
    "category": "other",
    "aliases": [
      "wikipedia"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "wikipedia",
    "symbol": null
  },
  {
    "key": "kofi",
    "name": "Ko-fi",
    "category": "other",
    "aliases": [
      "ko fi"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "kofi",
    "symbol": null
  },
  {
    "key": "buymeacoffee",
    "name": "Buy Me a Coffee",
    "category": "other",
    "aliases": [
      "buy me a coffee"
    ],
    "qualifiers": [
      "donation",
      "donate",
      "charity",
      "giving",
      "gift",
      "fundraiser"
    ],
    "icon": "buymeacoffee",
    "symbol": null
  },
  {
    "key": "robinhood",
    "name": "Robinhood",
    "category": "investments",
    "aliases": [
      "robin hood"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "robinhood",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "coinbase",
    "name": "Coinbase",
    "category": "investments",
    "aliases": [
      "coinbase"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "coinbase",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "binance",
    "name": "Binance",
    "category": "investments",
    "aliases": [
      "binance"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "binance",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "fidelity",
    "name": "Fidelity",
    "category": "investments",
    "aliases": [
      "fidelity"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "fidelity",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "vanguard",
    "name": "Vanguard",
    "category": "investments",
    "aliases": [
      "vanguard"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "vanguard",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "schwab",
    "name": "Charles Schwab",
    "category": "investments",
    "aliases": [
      "charles schwab",
      "schwab"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "schwab",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "etrade",
    "name": "E*TRADE",
    "category": "investments",
    "aliases": [
      "etrade"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "etrade",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "acorns",
    "name": "Acorns",
    "category": "investments",
    "aliases": [
      "acorns"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "acorns",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "betterment",
    "name": "Betterment",
    "category": "investments",
    "aliases": [
      "betterment"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "betterment",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "wealthfront",
    "name": "Wealthfront",
    "category": "investments",
    "aliases": [
      "wealthfront"
    ],
    "qualifiers": [
      "investing",
      "investment",
      "investments",
      "brokerage",
      "ira",
      "roth",
      "401k",
      "retirement",
      "account",
      "stocks",
      "crypto",
      "savings",
      "gold"
    ],
    "icon": "wealthfront",
    "symbol": "chart.line.uptrend.xyaxis"
  },
  {
    "key": "american-water",
    "name": "American Water",
    "category": "utilities",
    "aliases": [
      "american water",
      "american water works"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "american-water",
    "symbol": null
  },
  {
    "key": "pge",
    "name": "PG&E",
    "category": "utilities",
    "aliases": [
      "pge",
      "pacific gas"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "pge",
    "symbol": null
  },
  {
    "key": "ameren",
    "name": "Ameren",
    "category": "utilities",
    "aliases": [
      "ameren"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "ameren",
    "symbol": null
  },
  {
    "key": "duke-energy",
    "name": "Duke Energy",
    "category": "utilities",
    "aliases": [
      "duke energy",
      "duke power"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "duke-energy",
    "symbol": null
  },
  {
    "key": "xcel-energy",
    "name": "Xcel Energy",
    "category": "utilities",
    "aliases": [
      "xcel",
      "xcel energy"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "xcel-energy",
    "symbol": null
  },
  {
    "key": "con-edison",
    "name": "Con Edison",
    "category": "utilities",
    "aliases": [
      "con edison",
      "con ed"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "con-edison",
    "symbol": null
  },
  {
    "key": "dominion-energy",
    "name": "Dominion Energy",
    "category": "utilities",
    "aliases": [
      "dominion energy",
      "dominion"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "dominion-energy",
    "symbol": null
  },
  {
    "key": "fpl",
    "name": "FPL",
    "category": "utilities",
    "aliases": [
      "fpl",
      "florida power"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "fpl",
    "symbol": null
  },
  {
    "key": "eversource",
    "name": "Eversource",
    "category": "utilities",
    "aliases": [
      "eversource"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "eversource",
    "symbol": null
  },
  {
    "key": "pseg",
    "name": "PSE&G",
    "category": "utilities",
    "aliases": [
      "pse g"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "pseg",
    "symbol": null
  },
  {
    "key": "entergy",
    "name": "Entergy",
    "category": "utilities",
    "aliases": [
      "entergy"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "entergy",
    "symbol": null
  },
  {
    "key": "sce",
    "name": "SCE",
    "category": "utilities",
    "aliases": [
      "sce",
      "southern california edison"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "sce",
    "symbol": null
  },
  {
    "key": "national-grid",
    "name": "National Grid",
    "category": "utilities",
    "aliases": [
      "national grid"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "national-grid",
    "symbol": null
  },
  {
    "key": "firstenergy",
    "name": "FirstEnergy",
    "category": "utilities",
    "aliases": [
      "first energy"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "firstenergy",
    "symbol": null
  },
  {
    "key": "southern-company",
    "name": "Southern Company",
    "category": "utilities",
    "aliases": [
      "southern company"
    ],
    "qualifiers": [
      "water",
      "electric",
      "electricity",
      "power",
      "energy",
      "utility",
      "utilities",
      "sewer",
      "gas",
      "company",
      "works"
    ],
    "icon": "southern-company",
    "symbol": null
  },
  {
    "key": "verizon",
    "name": "Verizon",
    "category": "utilities",
    "aliases": [
      "verizon",
      "verizon fios",
      "fios"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "verizon",
    "symbol": "wifi"
  },
  {
    "key": "att",
    "name": "AT&T",
    "category": "utilities",
    "aliases": [
      "att"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "att",
    "symbol": "wifi"
  },
  {
    "key": "t-mobile",
    "name": "T-Mobile",
    "category": "utilities",
    "aliases": [
      "tmobile"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "t-mobile",
    "symbol": "wifi"
  },
  {
    "key": "vodafone",
    "name": "Vodafone",
    "category": "utilities",
    "aliases": [
      "vodafone"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "vodafone",
    "symbol": "wifi"
  },
  {
    "key": "comcast",
    "name": "Xfinity",
    "category": "utilities",
    "aliases": [
      "comcast",
      "xfinity"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "comcast",
    "symbol": "wifi"
  },
  {
    "key": "spectrum",
    "name": "Spectrum",
    "category": "utilities",
    "aliases": [
      "spectrum",
      "charter spectrum"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "spectrum",
    "symbol": "wifi"
  },
  {
    "key": "cox",
    "name": "Cox",
    "category": "utilities",
    "aliases": [
      "cox",
      "cox communications"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "cox",
    "symbol": "wifi"
  },
  {
    "key": "google-fiber",
    "name": "Google Fiber",
    "category": "utilities",
    "aliases": [
      "google fiber"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "google-fiber",
    "symbol": "wifi"
  },
  {
    "key": "google-fi",
    "name": "Google Fi",
    "category": "utilities",
    "aliases": [
      "google fi"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "google-fi",
    "symbol": "wifi"
  },
  {
    "key": "frontier",
    "name": "Frontier",
    "category": "utilities",
    "aliases": [
      "frontier",
      "frontier communications"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "frontier",
    "symbol": "wifi"
  },
  {
    "key": "centurylink",
    "name": "CenturyLink",
    "category": "utilities",
    "aliases": [
      "centurylink"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "centurylink",
    "symbol": "wifi"
  },
  {
    "key": "optimum",
    "name": "Optimum",
    "category": "utilities",
    "aliases": [
      "optimum"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "optimum",
    "symbol": "wifi"
  },
  {
    "key": "mint-mobile",
    "name": "Mint Mobile",
    "category": "utilities",
    "aliases": [
      "mint mobile"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "mint-mobile",
    "symbol": "wifi"
  },
  {
    "key": "visible",
    "name": "Visible",
    "category": "utilities",
    "aliases": [
      "visible",
      "visible wireless",
      "visible mobile"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "visible",
    "symbol": "wifi"
  },
  {
    "key": "cricket",
    "name": "Cricket",
    "category": "utilities",
    "aliases": [
      "cricket",
      "cricket wireless"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "cricket",
    "symbol": "wifi"
  },
  {
    "key": "boost-mobile",
    "name": "Boost Mobile",
    "category": "utilities",
    "aliases": [
      "boost mobile"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "boost-mobile",
    "symbol": "wifi"
  },
  {
    "key": "metro-by-t-mobile",
    "name": "Metro by T-Mobile",
    "category": "utilities",
    "aliases": [
      "metro by t mobile",
      "metro pcs"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "metro-by-t-mobile",
    "symbol": "wifi"
  },
  {
    "key": "us-mobile",
    "name": "US Mobile",
    "category": "utilities",
    "aliases": [
      "us mobile"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "us-mobile",
    "symbol": "wifi"
  },
  {
    "key": "starlink",
    "name": "Starlink",
    "category": "utilities",
    "aliases": [
      "starlink"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "starlink",
    "symbol": "wifi"
  },
  {
    "key": "ring",
    "name": "Ring",
    "category": "utilities",
    "aliases": [
      "ring"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "ring",
    "symbol": "wifi"
  },
  {
    "key": "arlo",
    "name": "Arlo",
    "category": "utilities",
    "aliases": [
      "arlo"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "arlo",
    "symbol": "wifi"
  },
  {
    "key": "adt",
    "name": "ADT",
    "category": "utilities",
    "aliases": [
      "adt"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "adt",
    "symbol": "wifi"
  },
  {
    "key": "simplisafe",
    "name": "SimpliSafe",
    "category": "utilities",
    "aliases": [
      "simplisafe"
    ],
    "qualifiers": [
      "internet",
      "wifi",
      "phone",
      "mobile",
      "wireless",
      "cable",
      "tv",
      "fiber",
      "home",
      "broadband",
      "line",
      "lines",
      "protect",
      "alarm",
      "security",
      "cell"
    ],
    "icon": "simplisafe",
    "symbol": "wifi"
  },
  {
    "key": "geico",
    "name": "GEICO",
    "category": "insurance",
    "aliases": [
      "geico"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "geico",
    "symbol": "shield"
  },
  {
    "key": "state-farm",
    "name": "State Farm",
    "category": "insurance",
    "aliases": [
      "state farm"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "state-farm",
    "symbol": "shield"
  },
  {
    "key": "progressive",
    "name": "Progressive",
    "category": "insurance",
    "aliases": [
      "progressive"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "progressive",
    "symbol": "shield"
  },
  {
    "key": "allstate",
    "name": "Allstate",
    "category": "insurance",
    "aliases": [
      "allstate"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "allstate",
    "symbol": "shield"
  },
  {
    "key": "lemonade",
    "name": "Lemonade",
    "category": "insurance",
    "aliases": [
      "lemonade",
      "lemonade insurance"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "lemonade",
    "symbol": "shield"
  },
  {
    "key": "usaa",
    "name": "USAA",
    "category": "insurance",
    "aliases": [
      "usaa"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "usaa",
    "symbol": "shield"
  },
  {
    "key": "aaa",
    "name": "AAA",
    "category": "insurance",
    "aliases": [
      "aaa"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "aaa",
    "symbol": "shield"
  },
  {
    "key": "liberty-mutual",
    "name": "Liberty Mutual",
    "category": "insurance",
    "aliases": [
      "liberty mutual"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "liberty-mutual",
    "symbol": "shield"
  },
  {
    "key": "nationwide",
    "name": "Nationwide",
    "category": "insurance",
    "aliases": [
      "nationwide",
      "nationwide insurance"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "nationwide",
    "symbol": "shield"
  },
  {
    "key": "farmers",
    "name": "Farmers",
    "category": "insurance",
    "aliases": [
      "farmers",
      "farmers insurance"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "farmers",
    "symbol": "shield"
  },
  {
    "key": "travelers",
    "name": "Travelers",
    "category": "insurance",
    "aliases": [
      "travelers",
      "travelers insurance"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "travelers",
    "symbol": "shield"
  },
  {
    "key": "aetna",
    "name": "Aetna",
    "category": "insurance",
    "aliases": [
      "aetna"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "aetna",
    "symbol": "shield"
  },
  {
    "key": "cigna",
    "name": "Cigna",
    "category": "insurance",
    "aliases": [
      "cigna"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "cigna",
    "symbol": "shield"
  },
  {
    "key": "humana",
    "name": "Humana",
    "category": "insurance",
    "aliases": [
      "humana"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "humana",
    "symbol": "shield"
  },
  {
    "key": "unitedhealthcare",
    "name": "UnitedHealthcare",
    "category": "insurance",
    "aliases": [
      "united healthcare"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "unitedhealthcare",
    "symbol": "shield"
  },
  {
    "key": "kaiser",
    "name": "Kaiser Permanente",
    "category": "insurance",
    "aliases": [
      "kaiser",
      "kaiser permanente"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "kaiser",
    "symbol": "shield"
  },
  {
    "key": "blue-cross",
    "name": "Blue Cross",
    "category": "insurance",
    "aliases": [
      "blue cross",
      "blue cross blue shield",
      "bcbs"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "blue-cross",
    "symbol": "shield"
  },
  {
    "key": "metlife",
    "name": "MetLife",
    "category": "insurance",
    "aliases": [
      "metlife"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "metlife",
    "symbol": "shield"
  },
  {
    "key": "prudential",
    "name": "Prudential",
    "category": "insurance",
    "aliases": [
      "prudential"
    ],
    "qualifiers": [
      "insurance",
      "auto",
      "car",
      "home",
      "homeowners",
      "renters",
      "life",
      "health",
      "dental",
      "vision",
      "policy",
      "vehicle",
      "roadside"
    ],
    "icon": "prudential",
    "symbol": "shield"
  },
  {
    "key": "amazon",
    "name": "Amazon",
    "category": "subscriptions",
    "aliases": [
      "amazon",
      "amazon prime",
      "amazon prime video",
      "prime video",
      "amazon music",
      "kindle",
      "kindle unlimited"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "amazon",
    "symbol": null
  },
  {
    "key": "walmart",
    "name": "Walmart",
    "category": "subscriptions",
    "aliases": [
      "walmart",
      "walmart plus"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "walmart",
    "symbol": null
  },
  {
    "key": "target",
    "name": "Target",
    "category": "creditCards",
    "aliases": [
      "target"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "target",
    "symbol": null
  },
  {
    "key": "costco",
    "name": "Costco",
    "category": "subscriptions",
    "aliases": [
      "costco"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "costco",
    "symbol": null
  },
  {
    "key": "sams-club",
    "name": "Sam's Club",
    "category": "subscriptions",
    "aliases": [
      "sams club"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "sams-club",
    "symbol": null
  },
  {
    "key": "best-buy",
    "name": "Best Buy",
    "category": "subscriptions",
    "aliases": [
      "best buy"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "best-buy",
    "symbol": null
  },
  {
    "key": "instacart",
    "name": "Instacart",
    "category": "subscriptions",
    "aliases": [
      "instacart"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "instacart",
    "symbol": null
  },
  {
    "key": "doordash",
    "name": "DoorDash",
    "category": "subscriptions",
    "aliases": [
      "doordash",
      "dashpass",
      "doordash dashpass"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "doordash",
    "symbol": null
  },
  {
    "key": "uber",
    "name": "Uber",
    "category": "subscriptions",
    "aliases": [
      "uber",
      "uber one"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "uber",
    "symbol": null
  },
  {
    "key": "uber-eats",
    "name": "Uber Eats",
    "category": "subscriptions",
    "aliases": [
      "ubereats"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "uber-eats",
    "symbol": null
  },
  {
    "key": "lyft",
    "name": "Lyft",
    "category": "subscriptions",
    "aliases": [
      "lyft"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "lyft",
    "symbol": null
  },
  {
    "key": "grubhub",
    "name": "Grubhub",
    "category": "subscriptions",
    "aliases": [
      "grubhub"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "grubhub",
    "symbol": null
  },
  {
    "key": "hellofresh",
    "name": "HelloFresh",
    "category": "subscriptions",
    "aliases": [
      "hello fresh"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "hellofresh",
    "symbol": null
  },
  {
    "key": "chewy",
    "name": "Chewy",
    "category": "subscriptions",
    "aliases": [
      "chewy"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "chewy",
    "symbol": null
  },
  {
    "key": "ebay",
    "name": "eBay",
    "category": "subscriptions",
    "aliases": [
      "ebay"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "ebay",
    "symbol": null
  },
  {
    "key": "etsy",
    "name": "Etsy",
    "category": "subscriptions",
    "aliases": [
      "etsy"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "etsy",
    "symbol": null
  },
  {
    "key": "ikea",
    "name": "IKEA",
    "category": "subscriptions",
    "aliases": [
      "ikea"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "ikea",
    "symbol": null
  },
  {
    "key": "home-depot",
    "name": "The Home Depot",
    "category": "subscriptions",
    "aliases": [
      "home depot"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "home-depot",
    "symbol": null
  },
  {
    "key": "lowes",
    "name": "Lowe's",
    "category": "subscriptions",
    "aliases": [
      "lowes"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "lowes",
    "symbol": null
  },
  {
    "key": "macys",
    "name": "Macy's",
    "category": "subscriptions",
    "aliases": [
      "macys"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "macys",
    "symbol": null
  },
  {
    "key": "nike",
    "name": "Nike",
    "category": "subscriptions",
    "aliases": [
      "nike"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "nike",
    "symbol": null
  },
  {
    "key": "adidas",
    "name": "Adidas",
    "category": "subscriptions",
    "aliases": [
      "adidas"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "adidas",
    "symbol": null
  },
  {
    "key": "starbucks",
    "name": "Starbucks",
    "category": "subscriptions",
    "aliases": [
      "starbucks"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "starbucks",
    "symbol": null
  },
  {
    "key": "fedex",
    "name": "FedEx",
    "category": "subscriptions",
    "aliases": [
      "fedex"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "fedex",
    "symbol": null
  },
  {
    "key": "ups",
    "name": "UPS",
    "category": "subscriptions",
    "aliases": [
      "ups"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "ups",
    "symbol": null
  },
  {
    "key": "usps",
    "name": "USPS",
    "category": "subscriptions",
    "aliases": [
      "usps"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "usps",
    "symbol": null
  },
  {
    "key": "dhl",
    "name": "DHL",
    "category": "subscriptions",
    "aliases": [
      "dhl"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "store",
      "delivery",
      "shipping",
      "rewards",
      "prime",
      "circle",
      "redcard",
      "pass",
      "one"
    ],
    "icon": "dhl",
    "symbol": null
  },
  {
    "key": "delta",
    "name": "Delta",
    "category": "other",
    "aliases": [
      "delta",
      "delta air lines"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "delta",
    "symbol": null
  },
  {
    "key": "united",
    "name": "United Airlines",
    "category": "other",
    "aliases": [
      "united airlines",
      "united mileageplus"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "united",
    "symbol": null
  },
  {
    "key": "american-airlines",
    "name": "American Airlines",
    "category": "other",
    "aliases": [
      "american airlines"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "american-airlines",
    "symbol": null
  },
  {
    "key": "southwest",
    "name": "Southwest",
    "category": "other",
    "aliases": [
      "southwest",
      "southwest airlines"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "southwest",
    "symbol": null
  },
  {
    "key": "jetblue",
    "name": "JetBlue",
    "category": "other",
    "aliases": [
      "jetblue"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "jetblue",
    "symbol": null
  },
  {
    "key": "marriott",
    "name": "Marriott",
    "category": "other",
    "aliases": [
      "marriott"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "marriott",
    "symbol": null
  },
  {
    "key": "hilton",
    "name": "Hilton",
    "category": "other",
    "aliases": [
      "hilton"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "hilton",
    "symbol": null
  },
  {
    "key": "expedia",
    "name": "Expedia",
    "category": "other",
    "aliases": [
      "expedia"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "expedia",
    "symbol": null
  },
  {
    "key": "booking",
    "name": "Booking.com",
    "category": "other",
    "aliases": [
      "booking com"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "booking",
    "symbol": null
  },
  {
    "key": "airbnb",
    "name": "Airbnb",
    "category": "other",
    "aliases": [
      "airbnb"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "airbnb",
    "symbol": null
  },
  {
    "key": "shell",
    "name": "Shell",
    "category": "other",
    "aliases": [
      "shell"
    ],
    "qualifiers": [
      "card",
      "credit",
      "visa",
      "mastercard",
      "amex",
      "rewards",
      "miles",
      "skymiles",
      "aadvantage",
      "bonvoy",
      "honors",
      "airlines",
      "airline",
      "air",
      "hotel",
      "hotels",
      "gas"
    ],
    "icon": "shell",
    "symbol": null
  },
  {
    "key": "mohela",
    "name": "MOHELA",
    "category": "loans",
    "aliases": [
      "mohela"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "mohela",
    "symbol": "banknote"
  },
  {
    "key": "sallie-mae",
    "name": "Sallie Mae",
    "category": "loans",
    "aliases": [
      "salliemae"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "sallie-mae",
    "symbol": "banknote"
  },
  {
    "key": "college-ave",
    "name": "College Ave",
    "category": "loans",
    "aliases": [
      "college ave",
      "college avenue"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "college-ave",
    "symbol": "banknote"
  },
  {
    "key": "earnest",
    "name": "Earnest",
    "category": "loans",
    "aliases": [
      "earnest"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "earnest",
    "symbol": "banknote"
  },
  {
    "key": "rocket-mortgage",
    "name": "Rocket Mortgage",
    "category": "loans",
    "aliases": [
      "rocket mortgage"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "rocket-mortgage",
    "symbol": "banknote"
  },
  {
    "key": "pennymac",
    "name": "PennyMac",
    "category": "loans",
    "aliases": [
      "penny mac"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "pennymac",
    "symbol": "banknote"
  },
  {
    "key": "loandepot",
    "name": "loanDepot",
    "category": "loans",
    "aliases": [
      "loan depot"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "loandepot",
    "symbol": "banknote"
  },
  {
    "key": "freedom-mortgage",
    "name": "Freedom Mortgage",
    "category": "loans",
    "aliases": [
      "freedom mortgage"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "freedom-mortgage",
    "symbol": "banknote"
  },
  {
    "key": "newrez",
    "name": "Newrez",
    "category": "loans",
    "aliases": [
      "newrez"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "newrez",
    "symbol": "banknote"
  },
  {
    "key": "guild-mortgage",
    "name": "Guild Mortgage",
    "category": "loans",
    "aliases": [
      "guild mortgage"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "guild-mortgage",
    "symbol": "banknote"
  },
  {
    "key": "upstart",
    "name": "Upstart",
    "category": "loans",
    "aliases": [
      "upstart"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "upstart",
    "symbol": "banknote"
  },
  {
    "key": "prosper",
    "name": "Prosper",
    "category": "loans",
    "aliases": [
      "prosper"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "prosper",
    "symbol": "banknote"
  },
  {
    "key": "onemain",
    "name": "OneMain",
    "category": "loans",
    "aliases": [
      "one main",
      "one main financial"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "onemain",
    "symbol": "banknote"
  },
  {
    "key": "upgrade",
    "name": "Upgrade",
    "category": "loans",
    "aliases": [
      "upgrade"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "upgrade",
    "symbol": "banknote"
  },
  {
    "key": "best-egg",
    "name": "Best Egg",
    "category": "loans",
    "aliases": [
      "best egg"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "best-egg",
    "symbol": "banknote"
  },
  {
    "key": "avant",
    "name": "Avant",
    "category": "loans",
    "aliases": [
      "avant"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "avant",
    "symbol": "banknote"
  },
  {
    "key": "achieve",
    "name": "Achieve",
    "category": "loans",
    "aliases": [
      "achieve"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "achieve",
    "symbol": "banknote"
  },
  {
    "key": "toyota-financial",
    "name": "Toyota Financial",
    "category": "loans",
    "aliases": [
      "toyota financial",
      "toyota financial services",
      "tfs"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "toyota-financial",
    "symbol": "banknote"
  },
  {
    "key": "ford-credit",
    "name": "Ford Credit",
    "category": "loans",
    "aliases": [
      "ford credit"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "ford-credit",
    "symbol": "banknote"
  },
  {
    "key": "gm-financial",
    "name": "GM Financial",
    "category": "loans",
    "aliases": [
      "gm financial"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "gm-financial",
    "symbol": "banknote"
  },
  {
    "key": "hyundai-finance",
    "name": "Hyundai Finance",
    "category": "loans",
    "aliases": [
      "hyundai finance",
      "hyundai capital"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "hyundai-finance",
    "symbol": "banknote"
  },
  {
    "key": "westlake",
    "name": "Westlake Financial",
    "category": "loans",
    "aliases": [
      "westlake",
      "westlake financial"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "westlake",
    "symbol": "banknote"
  },
  {
    "key": "credit-acceptance",
    "name": "Credit Acceptance",
    "category": "loans",
    "aliases": [
      "credit acceptance"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "credit-acceptance",
    "symbol": "banknote"
  },
  {
    "key": "laurel-road",
    "name": "Laurel Road",
    "category": "loans",
    "aliases": [
      "laurel road"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "laurel-road",
    "symbol": "banknote"
  },
  {
    "key": "flagstar",
    "name": "Flagstar",
    "category": "loans",
    "aliases": [
      "flagstar"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "flagstar",
    "symbol": "banknote"
  },
  {
    "key": "carmax-auto",
    "name": "CarMax",
    "category": "loans",
    "aliases": [
      "carmax",
      "carmax auto"
    ],
    "qualifiers": [
      "loan",
      "loans",
      "student",
      "auto",
      "car",
      "mortgage",
      "personal",
      "refinance",
      "refi",
      "financial",
      "finance",
      "servicing"
    ],
    "icon": "carmax-auto",
    "symbol": "banknote"
  },
  {
    "key": "tesla",
    "name": "Tesla",
    "category": "other",
    "aliases": [
      "tesla"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "tesla",
    "symbol": null
  },
  {
    "key": "toyota",
    "name": "Toyota",
    "category": "other",
    "aliases": [
      "toyota"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "toyota",
    "symbol": null
  },
  {
    "key": "honda",
    "name": "Honda",
    "category": "other",
    "aliases": [
      "honda"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "honda",
    "symbol": null
  },
  {
    "key": "ford",
    "name": "Ford",
    "category": "other",
    "aliases": [
      "ford"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "ford",
    "symbol": null
  },
  {
    "key": "chevrolet",
    "name": "Chevrolet",
    "category": "other",
    "aliases": [
      "chevrolet",
      "chevy"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "chevrolet",
    "symbol": null
  },
  {
    "key": "bmw",
    "name": "BMW",
    "category": "other",
    "aliases": [
      "bmw"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "bmw",
    "symbol": null
  },
  {
    "key": "hyundai",
    "name": "Hyundai",
    "category": "other",
    "aliases": [
      "hyundai"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "hyundai",
    "symbol": null
  },
  {
    "key": "kia",
    "name": "Kia",
    "category": "other",
    "aliases": [
      "kia"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "kia",
    "symbol": null
  },
  {
    "key": "nissan",
    "name": "Nissan",
    "category": "other",
    "aliases": [
      "nissan"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "nissan",
    "symbol": null
  },
  {
    "key": "volkswagen",
    "name": "Volkswagen",
    "category": "other",
    "aliases": [
      "volkswagen",
      "vw"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "volkswagen",
    "symbol": null
  },
  {
    "key": "audi",
    "name": "Audi",
    "category": "other",
    "aliases": [
      "audi"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "audi",
    "symbol": null
  },
  {
    "key": "subaru",
    "name": "Subaru",
    "category": "other",
    "aliases": [
      "subaru"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "subaru",
    "symbol": null
  },
  {
    "key": "mazda",
    "name": "Mazda",
    "category": "other",
    "aliases": [
      "mazda"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "mazda",
    "symbol": null
  },
  {
    "key": "jeep",
    "name": "Jeep",
    "category": "other",
    "aliases": [
      "jeep"
    ],
    "qualifiers": [
      "car",
      "auto",
      "lease",
      "loan",
      "finance",
      "financial",
      "financing",
      "payment",
      "credit",
      "supercharging",
      "charging"
    ],
    "icon": "jeep",
    "symbol": null
  }
]
