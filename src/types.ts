export type Lang = 'en' | 'fr';

export type MscTrack = 'iem' | 'sdm' | 'tmi';

export interface BilingualText {
  en: string;
  fr: string;
}

export type ProjectCategory =
  | 'interactive-research'
  | 'product-venture'
  | 'rf-robotics'
  | 'systems-hardware';

export type Model3dId =
  | 'hb9cv'
  | 'sumo'
  | 'safe'
  | 'jrc'
  | 'prospectia'
  | 'graves'
  | 'moisture'
  | 'hand'
  | 'hlweb';

export type DiagramId =
  | 'moisture-commons'
  | 'prospectia-solvia'
  | 'seap-graves-radar'
  | 'jrc-module-joueur';

export interface ProjectMetric {
  value: string;
  label: BilingualText;
}

export interface EngineeringDecision {
  title: BilingualText;
  tradeoff: BilingualText;
  outcome: BilingualText;
}

export interface MediaItem {
  type: 'image' | 'video';
  src: string;
  alt: BilingualText;
  caption: BilingualText;
  aspect?: 'landscape' | 'portrait' | 'square' | 'wide';
  storySection?: '01' | '02' | '03' | '04';
}

export interface OrgLogo {
  src: string;
  alt: BilingualText;
  href?: string;
  darkBg?: boolean;
  heightClass?: string;
}

export interface ExternalLink {
  label: BilingualText;
  url: string;
  kind: 'live' | 'institution' | 'press' | 'code';
}

export interface CaseStudy {
  slug: string;
  rank: string;
  featured?: boolean;
  category: ProjectCategory;
  categoryLabel: BilingualText;
  secondaryCategories?: ProjectCategory[];
  year: string;
  status: BilingualText;
  title: BilingualText;
  shortTitle: BilingualText;
  subtitle: BilingualText;
  cardSummary: BilingualText;
  organization: BilingualText;
  logos?: OrgLogo[];
  location: BilingualText;
  role: BilingualText;
  duration: BilingualText;
  coverImage: string;
  coverAlt: BilingualText;
  stack: string[];
  cardHighlights: BilingualText[];
  metrics: ProjectMetric[];
  externalLinks?: ExternalLink[];
  diagramId?: DiagramId;
  model3d?: Model3dId;
  rfSimMode?: 'graves-pdoa' | 'hb9cv-cardioid';
  mscTracks?: MscTrack[];
  mscFitTag?: Partial<Record<MscTrack, BilingualText>>;
  sections: {
    contextAndProblem: BilingualText[];
    systemArchitecture: BilingualText[];
    architecturePillars: {
      layer: BilingualText;
      detail: BilingualText;
    }[];
    roleIntro: BilingualText;
    decisions: EngineeringDecision[];
    resultsAndImpact: BilingualText[];
    transferableMscSkills: BilingualText[];
  };
  quote?: {
    text: string;
    author: string;
    affiliation: BilingualText;
    avatar?: string;
  };
  gallery: MediaItem[];
}

export interface TimelineEntry {
  period: BilingualText;
  kind: 'experience' | 'exhibition' | 'venture' | 'education' | 'leadership';
  badge: BilingualText;
  title: BilingualText;
  organization: BilingualText;
  logos?: OrgLogo[];
  location: BilingualText;
  summary: BilingualText;
  highlights: BilingualText[];
  relatedSlug?: string;
  upcoming?: boolean;
  mscTracks?: MscTrack[];
}

export interface SkillProofLink {
  label: BilingualText;
  metric: string;
  slug: string;
}

export interface SkillPillar {
  code: string;
  title: BilingualText;
  subtitle: BilingualText;
  mscTracks?: MscTrack[];
  groups: {
    label: BilingualText;
    items: string[];
  }[];
  proofs?: SkillProofLink[];
}

export interface LabProof {
  tag: string;
  title: BilingualText;
  tools: string;
  detail: BilingualText;
  image?: string;
  imageAlt?: BilingualText;
}
