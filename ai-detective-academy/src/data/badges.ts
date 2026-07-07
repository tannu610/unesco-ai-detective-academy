import { Badge } from '@/types'

export const BADGES: Badge[] = [
  { id: 'first-case', name: 'First Case Solved', description: 'Closed your very first investigation.', icon: 'BadgeCheck', criteria: 'Submit a verdict on any case.' },
  { id: 'truth-seeker', name: 'Truth Seeker', description: 'Correctly identified a misleading (not just false) story.', icon: 'Search', criteria: 'Correctly verdict a "Misleading" case.' },
  { id: 'misinformation-hunter', name: 'Misinformation Hunter', description: 'Correctly flagged 3 false claims in a row.', icon: 'ShieldAlert', criteria: 'Get 3 consecutive verdicts correct.' },
  { id: 'deepfake-detective', name: 'Deepfake Detective', description: 'Spotted AI-generated media before it fooled you.', icon: 'ScanFace', criteria: 'Correctly solve an AI-Generated Media case.' },
  { id: 'source-sleuth', name: 'Source Sleuth', description: 'Opened every piece of evidence before judging.', icon: 'FileSearch', criteria: 'Review all evidence items in a case.' }
]

export const getBadgeById = (id: string) => BADGES.find((b) => b.id === id)
