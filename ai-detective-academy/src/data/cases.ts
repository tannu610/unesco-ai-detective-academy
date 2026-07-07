import { DetectiveCase } from '@/types'

export const CASES: DetectiveCase[] = [
  {
    id: 'case-001',
    caseNumber: 'CASE #001',
    title: 'The Miracle Cure Post',
    category: 'Health',
    difficulty: 'Rookie',
    xpReward: 120,
    estimatedMinutes: 6,
    thumbnailEmoji: '🧂',
    contentType: 'text-post',
    contentSourceLabel: 'Forwarded on WhatsApp — sender unknown',
    contentDate: 'No date attached',
    contentSummary: 'A viral post claims drinking warm salt water cures all viral infections, including flu and even COVID-19.',
    contentBody:
      '"BREAKING HEALTH SECRET Doctors dont want you to know! Drinking warm salt water every morning KILLS all viruses in your throat instantly. My uncle cured his flu AND his COVID in one day. Share before this gets DELETED by Big Pharma!!!"',
    redFlags: [
      { id: 'f1', label: 'Emotional / urgent language', isCorrect: true, explanation: 'Phrases like "doctors dont want you to know" and "share before this gets deleted" trigger urgency and distrust instead of informing.' },
      { id: 'f2', label: 'No named source or study', isCorrect: true, explanation: 'The claim cites no doctor, journal, or health authority, just an anonymous "uncle."' },
      { id: 'f3', label: 'Sensational, absolute claims', isCorrect: true, explanation: '"Kills all viruses instantly" and "cures all viral infections" are absolute claims real medicine almost never makes.' },
      { id: 'f4', label: 'Professionally shot photo attached', isCorrect: false, explanation: 'There is no photo in this case, this flag does not apply here.' },
      { id: 'f5', label: 'Conspiracy framing ("Big Pharma")', isCorrect: true, explanation: 'Blaming a hidden villain for suppressing "the truth" is a classic misinformation pattern that pre-empts fact-checking.' }
    ],
    evidence: [
      { id: 'e1', title: 'WHO guidance on sore throat & viral remedies', type: 'source-check', summary: 'Warm salt water gargling can soothe a sore throat but does not kill viruses or cure infections.', detail: 'Health authorities note saline gargles may ease throat discomfort as a comfort measure, but there is no clinical evidence it eliminates viral infections like flu or COVID-19 from the body.', supportsVerdict: ['False', 'Misleading'], trustScore: 96 },
      { id: 'e2', title: 'Reverse search: identical text found on 40+ pages since 2020', type: 'related-article', summary: 'The exact wording has circulated since early COVID-19, repeatedly debunked by fact-checkers.', detail: 'Independent fact-checking organizations flagged near-identical wording as far back as March 2020, always without any cited medical source.', supportsVerdict: ['False'], trustScore: 90 },
      { id: 'e3', title: 'Detective Nova credibility index', type: 'credibility-index', summary: 'The message has zero attributable source and uses classic miracle-cure phrasing.', detail: 'Novas pattern model flags "doctors dont want you to know" as appearing in most debunked health hoaxes it has scanned.', supportsVerdict: ['False', 'Misleading'], trustScore: 88 },
      { id: 'e4', title: 'Publication date check', type: 'date-check', summary: 'No date, author, or publisher is listed anywhere in the message.', detail: 'Legitimate health guidance is dated and attributed. This forward has neither, making it impossible to verify when or by whom it was written.', supportsVerdict: ['Need More Evidence', 'False'], trustScore: 70 }
    ],
    novaHints: [
      { trigger: 'onEnterDetect', message: 'Look closely, Detective. Does this post make you feel calm and informed, or rushed and alarmed?' },
      { trigger: 'onEnterInvestigate', message: 'A real medical claim can be checked against a real institution. Try comparing this to WHO or a national health authority.' },
      { trigger: 'onEnterJudge', message: 'Ask yourself: does any piece of evidence actually confirm the cure works, or only explain why people believe it?' }
    ],
    correctVerdict: 'False',
    verdictExplanation: 'Warm salt water may soothe throat discomfort but has no proven ability to cure viral infections. The post relies on urgency, an anonymous anecdote, and conspiracy framing instead of evidence, classic markers of health misinformation.',
    clueSummaryIfMissed: ['The claim has no named medical source.', 'Absolute words like "all" and "instantly" are a red flag in health claims.', '"Doctors dont want you to know" is a common misinformation trope.'],
    unlocksBadge: 'first-case'
  },
  {
    id: 'case-002',
    caseNumber: 'CASE #002',
    title: 'The Flood That Never Was',
    category: 'AI-Generated Media',
    difficulty: 'Detective',
    xpReward: 180,
    estimatedMinutes: 8,
    thumbnailEmoji: '🌊',
    contentType: 'image',
    contentSourceLabel: '@viral_news_247 — no verification badge',
    contentDate: 'Posted "today" — no location or timestamp metadata',
    contentSummary: 'A dramatic flood image is circulating on social media, claiming a major city was submerged overnight.',
    contentBody:
      'Image shows a city skyline half-submerged in water, skyscrapers rising from waves, a dramatic orange sky, and crowds on rooftops. Caption: "This is happening RIGHT NOW and mainstream media is silent. Share so the world sees the truth!!"',
    redFlags: [
      { id: 'f1', label: 'Warped or inconsistent architecture', isCorrect: true, explanation: 'Several buildings show physically impossible window patterns and melting edges, a common AI image-generation artifact.' },
      { id: 'f2', label: 'No geotag or verifiable location', isCorrect: true, explanation: 'No landmark, street sign, or metadata confirms where this was supposedly taken.' },
      { id: 'f3', label: 'Unnaturally dramatic, cinematic lighting', isCorrect: true, explanation: 'The hyper-saturated sky is a stylistic signature common to AI image generators aiming for dramatic impact.' },
      { id: 'f4', label: 'Claims media is "silent" on a major disaster', isCorrect: true, explanation: 'A disaster of this scale would be covered by dozens of outlets instantly, claiming silence explains away the lack of real coverage.' },
      { id: 'f5', label: 'Long caption with cited sources', isCorrect: false, explanation: 'The caption is actually short and emotional with no citations at all, this flag does not apply.' }
    ],
    evidence: [
      { id: 'e1', title: 'Reverse image search', type: 'reverse-image', summary: 'No matching image found on any verified news wire (Reuters, AP, AFP).', detail: 'A reverse image search returns zero matches on legitimate photojournalism databases, only re-shares of the same viral post across low-credibility accounts.', supportsVerdict: ['False'], trustScore: 92 },
      { id: 'e2', title: 'AI-generation artifact scan', type: 'ai-hint', summary: 'Detective Novas pixel analysis flags repeating textures typical of diffusion-model images.', detail: 'Window grids on the two central towers repeat in an unnatural pattern, and reflections in the water do not match the skyline above them, both signatures of AI generation.', supportsVerdict: ['False'], trustScore: 85 },
      { id: 'e3', title: 'No matching reports from local authorities', type: 'related-article', summary: 'No emergency alerts, government statements, or local news reports reference this event.', detail: 'A flood of this scale would trigger official emergency alerts and international coverage within hours. None exist for this claim.', supportsVerdict: ['False'], trustScore: 90 },
      { id: 'e4', title: 'Account credibility index', type: 'credibility-index', summary: '@viral_news_247 has no verification, was created 3 months ago, and mainly posts recycled dramatic imagery.', detail: 'The accounts posting history shows a pattern of sensational unverified images attached to breaking-news-style captions with no follow-up or corrections.', supportsVerdict: ['False', 'Misleading'], trustScore: 80 }
    ],
    novaHints: [
      { trigger: 'onEnterDetect', message: 'Zoom in with your eyes, Detective. AI images often struggle with reflections, hands, and repeating patterns like windows.' },
      { trigger: 'onEnterInvestigate', message: 'A real disaster leaves a paper trail: news wires, emergency alerts, eyewitness reports. Can you find any?' },
      { trigger: 'onEnterJudge', message: 'If every trusted outlet is silent, which is more likely: a global cover-up, or that the event never happened?' }
    ],
    correctVerdict: 'False',
    verdictExplanation: 'The image shows classic AI-generation artifacts (inconsistent architecture, mismatched reflections, repeating textures), no reverse-image matches exist on legitimate news sources, and no official body has reported the event. This is fabricated AI-generated content.',
    clueSummaryIfMissed: ['AI images often distort fine detail like windows and reflections.', 'A real disaster would appear on official emergency channels.', 'A young, unverified account is itself a credibility red flag.'],
    unlocksBadge: 'deepfake-detective'
  },
  {
    id: 'case-003',
    caseNumber: 'CASE #003',
    title: 'The Scholarship That Wasnt',
    category: 'Scams & Phishing',
    difficulty: 'Rookie',
    xpReward: 130,
    estimatedMinutes: 6,
    thumbnailEmoji: '🎓',
    contentType: 'message',
    contentSourceLabel: 'Instagram DM from "UNESCO_Global_Scholarships2026"',
    contentDate: 'Received today',
    contentSummary: 'A fake scholarship announcement promises a fully-funded international scholarship to students who apply within 24 hours.',
    contentBody:
      '"CONGRATULATIONS! You have been randomly selected for the UNESCO Global Youth Scholarship 2026, fully funded, $50,000! To claim your spot, click the link below and pay a small $49 processing fee within 24 hours or your slot will be given away. Link: unesco-scholarships-claim.net"',
    redFlags: [
      { id: 'f1', label: 'Asks for payment to "claim" a prize', isCorrect: true, explanation: 'Legitimate scholarships never require an upfront fee to receive funding, this is a core scam pattern.' },
      { id: 'f2', label: 'Artificial urgency (24-hour deadline)', isCorrect: true, explanation: 'Scammers create time pressure so targets act before they think to verify.' },
      { id: 'f3', label: 'Suspicious, non-official domain', isCorrect: true, explanation: 'Official UNESCO communications come from unesco.org, not a lookalike domain like "unesco-scholarships-claim.net".' },
      { id: 'f4', label: '"Randomly selected" for a competitive scholarship', isCorrect: true, explanation: 'Real scholarships involve applications and review, you cannot be "randomly selected" without ever applying.' },
      { id: 'f5', label: 'Sent from an official verified institutional account', isCorrect: false, explanation: 'The account has no verification badge and is not an official UNESCO channel, this flag does not apply.' }
    ],
    evidence: [
      { id: 'e1', title: 'UNESCO official scholarships page', type: 'source-check', summary: 'UNESCO scholarships are administered through unesco.org and partner universities, never through direct social media DMs requesting payment.', detail: 'Official UNESCO fellowship and scholarship programs are announced on unesco.org with formal application windows, eligibility criteria, and no processing fees.', supportsVerdict: ['False'], trustScore: 97 },
      { id: 'e2', title: 'Domain age & registration check', type: 'credibility-index', summary: 'The linked domain was registered two weeks ago and hides its owner information.', detail: 'Legitimate institutional domains are long-established and publicly registered. A brand-new domain with hidden ownership is a strong scam indicator.', supportsVerdict: ['False'], trustScore: 93 },
      { id: 'e3', title: 'Related reports of similar scholarship scams', type: 'related-article', summary: 'Consumer protection agencies have logged near-identical "pay a fee to claim your scholarship" scams targeting students globally.', detail: 'The same script, random selection, urgent deadline, small "processing fee", appears across many reported phishing campaigns aimed at students.', supportsVerdict: ['False'], trustScore: 89 },
      { id: 'e4', title: 'Detective Nova phishing pattern scan', type: 'ai-hint', summary: 'Nova flags this message as matching 6 out of 6 common phishing indicators.', detail: 'Urgency, a fee request, a lookalike domain, unsolicited contact, an unearned "win," and a generic greeting all appear together, a near-perfect phishing signature.', supportsVerdict: ['False'], trustScore: 91 }
    ],
    novaHints: [
      { trigger: 'onEnterDetect', message: 'Real institutions rarely DM you out of the blue with a prize, Detective. Who is actually sending this?' },
      { trigger: 'onEnterInvestigate', message: 'Try checking the real UNESCO website. Does the offer, deadline, or fee match anything official?' },
      { trigger: 'onEnterJudge', message: 'A genuine scholarship never asks you to pay to receive money. Keep that rule in your notebook forever.' }
    ],
    correctVerdict: 'False',
    verdictExplanation: 'This is a phishing scam. It combines an upfront "processing fee," a brand-new lookalike domain, false urgency, and an unearned prize, none of which match how real scholarships operate. No legitimate scholarship ever asks for payment to release funds.',
    clueSummaryIfMissed: ['No real scholarship charges a fee to release funds.', 'Official UNESCO communications come from unesco.org, not lookalike domains.', 'Urgency and "you were randomly selected" are classic scam pressure tactics.'],
    unlocksBadge: 'source-sleuth'
  },
  {
    id: 'case-004',
    caseNumber: 'CASE #004',
    title: 'The Politicians "Leaked" Speech',
    category: 'Politics',
    difficulty: 'Senior Detective',
    xpReward: 220,
    estimatedMinutes: 10,
    thumbnailEmoji: '🎙️',
    contentType: 'video-thumbnail',
    contentSourceLabel: 'Anonymous account, video reposted without original link',
    contentDate: 'Caption says "leaked yesterday", original upload date unknown',
    contentSummary: 'A short video clip appears to show a well-known public figure making an inflammatory statement they never actually said, framed as a "leaked" recording.',
    contentBody:
      'A 12-second video clip shows a public figure speaking directly to camera with a controversial quote overlaid as a caption. The lip movement looks slightly out of sync with the audio in places. Caption: "LEAKED, they tried to hide this from you. RT before its taken down!"',
    redFlags: [
      { id: 'f1', label: 'Slight audio-lip sync mismatch', isCorrect: true, explanation: 'Subtle desync between mouth movement and audio is a common artifact in deepfake or dubbed video manipulation.' },
      { id: 'f2', label: 'No link to original, full-length footage', isCorrect: true, explanation: 'A real "leak" would eventually surface with full context; a 12-second clip stripped of context is easy to mislead with.' },
      { id: 'f3', label: '"They tried to hide this" framing', isCorrect: true, explanation: 'This framing pre-emptively discourages viewers from seeking the original source, a common manipulation tactic.' },
      { id: 'f4', label: 'Video includes a visible network logo and timestamp', isCorrect: false, explanation: 'The clip has no broadcaster logo, watermark, or timestamp at all, this flag does not apply.' },
      { id: 'f5', label: 'Unnatural blinking pattern', isCorrect: true, explanation: 'The figure blinks far less often than is natural across the clip, a known indicator in some deepfake video generation.' }
    ],
    evidence: [
      { id: 'e1', title: 'Search for original full speech', type: 'related-article', summary: 'The public figures verified channels have no matching speech containing this quote.', detail: 'Checking the official press office and verified social accounts shows no event, transcript, or broadcast containing this statement on the claimed date.', supportsVerdict: ['False', 'Misleading'], trustScore: 88 },
      { id: 'e2', title: 'Deepfake / synthetic media detector', type: 'ai-hint', summary: 'Detective Novas frame-by-frame scan flags inconsistent facial micro-movement typical of face-swap or lip-sync manipulation.', detail: 'Frame analysis shows blending artifacts around the jawline and ears that are common signatures of AI face manipulation tools.', supportsVerdict: ['False'], trustScore: 82 },
      { id: 'e3', title: 'Fact-checker coverage', type: 'source-check', summary: 'Two independent fact-checking organizations have already labeled this specific clip as manipulated.', detail: 'Fact-checkers traced the clip to an earlier, unrelated speech and confirmed the quote overlay was fabricated and the audio altered.', supportsVerdict: ['False'], trustScore: 94 },
      { id: 'e4', title: 'Account posting pattern', type: 'credibility-index', summary: 'The anonymous account exclusively posts short, decontextualized "leak" clips targeting public figures.', detail: 'Its post history shows a repeated pattern of short out-of-context clips paired with inflammatory captions, none of which link to verifiable original sources.', supportsVerdict: ['False', 'Misleading'], trustScore: 78 }
    ],
    novaHints: [
      { trigger: 'onEnterDetect', message: 'Watch the mouth and eyes closely, Detective. Manipulated video often breaks down in the small details.' },
      { trigger: 'onEnterInvestigate', message: 'A real leak has a traceable origin. Can you find the full, original footage anywhere official?' },
      { trigger: 'onEnterJudge', message: 'Ask: who benefits from you believing this quote is real, and sharing it before checking?' }
    ],
    correctVerdict: 'False',
    verdictExplanation: 'The clip shows signs of synthetic manipulation (lip-sync mismatch, unnatural blinking, facial blending artifacts), no original footage exists on verified channels, and independent fact-checkers have already confirmed it was fabricated.',
    clueSummaryIfMissed: ['Short clips with no original source are easy to fabricate.', 'Deepfakes often struggle with natural blinking and lip sync.', 'Framing like "they tried to hide this" is designed to stop you from checking.'],
    unlocksBadge: 'deepfake-detective'
  },
  {
    id: 'case-005',
    caseNumber: 'CASE #005',
    title: 'The Half-True Headline',
    category: 'Science',
    difficulty: 'Chief Inspector',
    xpReward: 260,
    estimatedMinutes: 11,
    thumbnailEmoji: '🧪',
    contentType: 'article',
    contentSourceLabel: 'Shared from a real news outlets social account, headline only',
    contentDate: 'Article published 8 months ago, shared as if it were breaking news today',
    contentSummary: 'A real scientific study is shared with an exaggerated headline that overstates its actual findings, reshared as urgent, current news.',
    contentBody:
      'Headline shared today: "SCIENTISTS CONFIRM: New Compound Cures Anxiety In Days!" The linked article, published eight months ago, is actually about a small early-stage lab study in mice showing a compound reduced anxiety-like behavior, with researchers explicitly stating human trials have not begun.',
    redFlags: [
      { id: 'f1', label: 'Headline overstates the articles actual findings', isCorrect: true, explanation: 'The headline claims a human "cure," while the article describes an early mouse study with no human trials yet.' },
      { id: 'f2', label: 'Old article reshared as breaking news', isCorrect: true, explanation: 'The study is eight months old but is being shared with urgency as if it just happened, hiding relevant context about how preliminary it is.' },
      { id: 'f3', label: 'Publisher is a fake or unknown outlet', isCorrect: false, explanation: 'The outlet is a real, established news organization, the problem here is the misleading headline and framing, not the source itself.' },
      { id: 'f4', label: 'No mention that findings are animal-only, pre-human-trial', isCorrect: true, explanation: 'The shared headline omits the critical detail that this was a mouse study, not a human "cure."' }
    ],
    evidence: [
      { id: 'e1', title: 'Full article text', type: 'source-check', summary: 'The original article explicitly states the study was conducted in mice and human trials had not yet begun at time of publication.', detail: 'Reading past the headline, the articles own body quotes the lead researcher cautioning that further trials, including in humans, are required before any conclusions about treatment can be drawn.', supportsVerdict: ['Misleading'], trustScore: 95 },
      { id: 'e2', title: 'Publication date check', type: 'date-check', summary: 'The article was published eight months before this share, not today.', detail: 'The reshare strips the original publish date, making an old, preliminary finding look like fresh, urgent news.', supportsVerdict: ['Misleading'], trustScore: 91 },
      { id: 'e3', title: 'Follow-up research search', type: 'related-article', summary: 'No published human trials for this compound have appeared in the eight months since.', detail: 'A search of clinical trial registries and follow-up science coverage shows no human trial results yet, consistent with how early the original research was.', supportsVerdict: ['Misleading', 'Need More Evidence'], trustScore: 84 },
      { id: 'e4', title: 'Detective Nova headline-vs-body comparison', type: 'ai-hint', summary: 'Nova flags a large gap between headline certainty ("Scientists Confirm... Cures") and the articles actual hedged language ("early signs," "further trials required").', detail: 'This mismatch between a confident headline and a cautious article body is a common pattern in science misinformation, even when the underlying outlet is credible.', supportsVerdict: ['Misleading'], trustScore: 87 }
    ],
    novaHints: [
      { trigger: 'onEnterDetect', message: 'A credible outlet can still publish a misleading headline, Detective. Dont judge the story by its headline alone.' },
      { trigger: 'onEnterInvestigate', message: 'Read past the first paragraph. What does the actual research show, and who was it tested on?' },
      { trigger: 'onEnterJudge', message: 'This one isnt simply true or false, think about what makes something misleading even when it comes from a real source.' }
    ],
    correctVerdict: 'Misleading',
    verdictExplanation: 'The underlying study and outlet are real, but the headline dramatically overstates preliminary mouse-study findings as a proven human "cure," and the reshare hides that the research is eight months old with no human trials completed. This is misleading, not outright false.',
    clueSummaryIfMissed: ['A real source can still publish a misleading headline.', 'Always check whether a study was on humans, animals, or cells.', 'A missing or hidden publish date can make old research look urgent.'],
    unlocksBadge: 'truth-seeker'
  }
]

export const getCaseById = (id: string) => CASES.find((c) => c.id === id)
