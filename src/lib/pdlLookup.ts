export interface PdlSocialProfile {
  network: string;
  url: string;
  username: string | null;
}

export interface PdlIdentityProfile {
  matched: boolean;
  likelihood: number | null;
  fullName: string | null;
  jobTitle: string | null;
  jobCompany: string | null;
  industry: string | null;
  locationName: string | null;
  linkedinUrl: string | null;
  facebookUrl: string | null;
  twitterUrl: string | null;
  githubUrl: string | null;
  emails: string[];
  profiles: PdlSocialProfile[];
  checkedAt: string;
  source: 'peopledatalabs';
}

function cleanString(val: unknown): string | null {
  if (typeof val !== 'string') return null;
  const trimmed = val.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (lower === 'true' || lower === 'false' || lower === 'null' || lower === 'none') {
    return null;
  }
  return trimmed;
}

function toTitleCase(val: string | null): string | null {
  if (!val) return null;
  return val
    .split(/\s+/)
    .map((word) => {
      if (!word) return word;
      if (word.length <= 2 && word === word.toUpperCase()) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

function cleanUrl(val: unknown): string | null {
  const s = cleanString(val);
  if (!s) return null;
  if (/^https?:\/\//i.test(s)) return s;
  if (s.includes('.')) return `https://${s.replace(/^\/+/, '')}`;
  return null;
}

function formatNetworkLabel(network: string): string {
  const map: Record<string, string> = {
    linkedin: 'LinkedIn',
    facebook: 'Facebook',
    twitter: 'X / Twitter',
    github: 'GitHub',
    instagram: 'Instagram',
    youtube: 'YouTube',
    tiktok: 'TikTok',
    pinterest: 'Pinterest',
    reddit: 'Reddit',
    quora: 'Quora',
    medium: 'Medium',
    gravatar: 'Gravatar',
    stackoverflow: 'Stack Overflow',
    stack_overflow: 'Stack Overflow',
    behance: 'Behance',
    dribbble: 'Dribbble',
    vimeo: 'Vimeo',
    soundcloud: 'SoundCloud',
    tumblr: 'Tumblr',
    aboutme: 'About.me',
    angellist: 'AngelList',
    crunchbase: 'Crunchbase',
    flickr: 'Flickr',
    foursquare: 'Foursquare',
    gitlab: 'GitLab',
    kaggle: 'Kaggle',
    ello: 'Ello',
  };
  const key = network.trim().toLowerCase();
  return map[key] || toTitleCase(key) || 'Social Profile';
}

function buildEmptyProfile(): PdlIdentityProfile {
  return {
    matched: false,
    likelihood: null,
    fullName: null,
    jobTitle: null,
    jobCompany: null,
    industry: null,
    locationName: null,
    linkedinUrl: null,
    facebookUrl: null,
    twitterUrl: null,
    githubUrl: null,
    emails: [],
    profiles: [],
    checkedAt: new Date().toISOString(),
    source: 'peopledatalabs',
  };
}

export async function enrichWithPeopleDataLabs(
  e164: string
): Promise<PdlIdentityProfile | null> {
  const apiKey = process.env.PDL_API_KEY?.trim();
  if (!apiKey) return null;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const url = `https://api.peopledatalabs.com/v5/person/enrich?phone=${encodeURIComponent(
      e164
    )}&min_likelihood=4`;

    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'X-Api-Key': apiKey,
        Accept: 'application/json',
      },
      cache: 'no-store',
      signal: controller.signal,
    });

    // 404 = No person matched (costs 0 PDL credits); cache negative result
    if (res.status === 404) {
      return buildEmptyProfile();
    }

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.warn(`[Numora PDL] HTTP ${res.status}: ${errBody.slice(0, 200)}`);
      return null;
    }

    const json = await res.json().catch(() => null);
    const data = json?.data;
    if (!data || typeof data !== 'object') {
      return buildEmptyProfile();
    }

    const fullName = toTitleCase(cleanString(data.full_name));
    const jobTitle = toTitleCase(cleanString(data.job_title));
    const jobCompany = toTitleCase(cleanString(data.job_company_name));
    const industry = toTitleCase(cleanString(data.industry));
    const locationName = toTitleCase(cleanString(data.location_name));

    const linkedinUrl = cleanUrl(data.linkedin_url);
    const facebookUrl = cleanUrl(data.facebook_url);
    const twitterUrl = cleanUrl(data.twitter_url);
    const githubUrl = cleanUrl(data.github_url);

    // Extract unmasked emails safely (PDL Free tier may return boolean true)
    const emailSet = new Set<string>();
    const addEmail = (candidate: unknown) => {
      const s = cleanString(candidate);
      if (s && s.includes('@') && !s.includes(' ')) {
        emailSet.add(s.toLowerCase());
      }
    };

    addEmail(data.work_email);
    if (Array.isArray(data.personal_emails)) {
      data.personal_emails.forEach(addEmail);
    }
    if (Array.isArray(data.emails)) {
      for (const item of data.emails) {
        if (typeof item === 'string') addEmail(item);
        else if (item && typeof item === 'object') addEmail((item as any).address);
      }
    }

    // Collect & deduplicate social profiles
    const profileMap = new Map<string, PdlSocialProfile>();
    const addProfile = (networkRaw: unknown, urlRaw: unknown, usernameRaw?: unknown) => {
      const normalizedUrl = cleanUrl(urlRaw);
      if (!normalizedUrl) return;
      const key = normalizedUrl.toLowerCase().replace(/\/+$/, '');
      if (profileMap.has(key)) return;
      const network = formatNetworkLabel(cleanString(networkRaw) || 'profile');
      profileMap.set(key, {
        network,
        url: normalizedUrl,
        username: cleanString(usernameRaw),
      });
    };

    if (Array.isArray(data.profiles)) {
      for (const p of data.profiles) {
        if (p && typeof p === 'object') {
          addProfile((p as any).network, (p as any).url, (p as any).username);
        }
      }
    }

    addProfile('linkedin', linkedinUrl, data.linkedin_username);
    addProfile('facebook', facebookUrl, data.facebook_username);
    addProfile('twitter', twitterUrl, data.twitter_username);
    addProfile('github', githubUrl, data.github_username);

    const emails = Array.from(emailSet).slice(0, 6);
    const profiles = Array.from(profileMap.values()).slice(0, 12);
    const matched = Boolean(
      fullName || profiles.length > 0 || emails.length > 0 || jobCompany || jobTitle
    );

    return {
      matched,
      likelihood: typeof json?.likelihood === 'number' ? json.likelihood : null,
      fullName,
      jobTitle,
      jobCompany,
      industry,
      locationName,
      linkedinUrl,
      facebookUrl,
      twitterUrl,
      githubUrl,
      emails,
      profiles,
      checkedAt: new Date().toISOString(),
      source: 'peopledatalabs',
    };
  } catch (err: any) {
    console.warn('[Numora PDL] Request failed:', err?.message || err);
    return null;
  } finally {
    clearTimeout(timeout);
  }
}
