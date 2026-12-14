export type ChannelMode = 'expert_ia' | 'faceless_dark';

export interface SkillSpec {
  id: string;
  slug: string;
  filePath: string;
  title: string;
  category: string;
  summary: string;
  coreTriggers: string[];
  validationChecklist: string[];
  markdownContent: string;
}

export interface AgentSpec {
  id: string;
  name: string;
  roleTitle: string;
  nodeId: string;
  category: 'orchestrator' | 'langgraph_expert' | 'specialist' | 'critic';
  attachedSkillIds: string[];
  readsFromState: string[];
  writesToState: string[];
  summary: string;
  operationalRules: string[];
  systemPrompt: string;
}

export interface GraphNodeSpec {
  id: string;
  label: string;
  sublabel: string;
  kind: 'entry' | 'orchestrator' | 'router' | 'worker' | 'critic' | 'end';
  x: number;
  y: number;
  agentId?: string;
  stateMutation: string;
  routingLogic: string;
}

export interface GraphEdgeSpec {
  id: string;
  from: string;
  to: string;
  label?: string;
  conditional?: boolean;
}

export interface ViralScript {
  id: string;
  title: string;
  platform: string;
  duration: string;
  triggerUsed: string;
  hook0to3s: string;
  retentionLoop12s: string;
  bodyDevelopment: string;
  payoffAndApiBridge: string;
  visualDirection: string;
}

export interface ChannelReferenceVideo {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  gridMode: 'light' | 'dark';
}

export interface ChannelReferenceImage {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  aspectRatio?: '9:16' | '1:1';
}

export interface ChannelFormatSpec {
  code: string;
  name: string;
  ratioAndDuration: string;
  gridMode: string;
  funnelGoal: string;
}

export interface ChannelMarkdownDoc {
  id: string;
  title: string;
  assetUrl: string;
  fileName: string;
  markdownContent: string;
}

export interface ChannelForensicDossier {
  versionLabel: string;
  visualEngine: string;
  archetype: string;
  dualSystemHeading?: string;
  cameraSectionHeading?: string;
  formatsSectionHeading?: string;
  productionSectionHeading?: string;
  checklistSectionHeading?: string;
  tabShortMediaLabel?: string;
  tabShortFormatsLabel?: string;
  gridModeLight: {
    title: string;
    bgHex: string;
    gridHex: string;
    bullHex: string;
    bearHex: string;
    spec: string;
  };
  gridModeDark: {
    title: string;
    bgHex: string;
    gridHex: string;
    bullHex: string;
    bearHex: string;
    spec: string;
  };
  camera3dSpec: string;
  tactileUiComponents: string[];
  audioDualSpec: {
    primaryLabel?: string;
    secondaryLabel?: string;
    shorts9x16: string;
    longform16x9: string;
  };
  referenceVideos: ChannelReferenceVideo[];
  referenceImages?: ChannelReferenceImage[];
  officialFormats: ChannelFormatSpec[];
  productionRoutes: {
    title: string;
    steps: string[];
  }[];
  qualityChecklist: string[];
  documents: ChannelMarkdownDoc[];
}

export interface DarkChannelBlueprint {
  id: string;
  numberLabel: string;
  name: string;
  handle: string;
  mode: ChannelMode;
  modeLabel: string;
  subNiche: string;
  platforms: string[];
  imageUrl: string;
  secondaryImageUrl?: string;
  imageAlt: string;
  viralThesis: string;
  whyItScalesLtv: string;
  targetAudience: string;
  personaOrVisualIdentity: {
    headline: string;
    visualPrompt: string;
    voiceAndCadence: string;
    editingRhythm: string;
  };
  derivApiFunnel: {
    leadMagnetName: string;
    derivMarketFocus: string;
    apiMechanism: string;
    stepByStepConversion: string[];
  };
  viralTriggersApplied: string[];
  retentionBenchmarks: {
    hookRate3s: string;
    avgWatchDuration: string;
    postingCadence: string;
  };
  scripts: ViralScript[];
  forensicDossier?: ChannelForensicDossier;
}

export interface AvatarGalleryImage {
  id: string;
  label: string;
  url: string;
}

export interface AvatarExtraPrompt {
  key: string;
  title: string;
  text: string;
}

export interface AntiCannibalizationRow {
  dimension: string;
  avatar01Lucas: string;
  avatar02Marcelo: string;
}

export interface AvatarVaultSpec {
  id: string;
  avatarNumber: string;
  channelId: string;
  linkedChannelLabel?: string;
  fullName: string;
  stageName: string;
  handle: string;
  age: string;
  archetype: string;
  aesthetic: string;
  frontalKeyframeUrl: string;
  candidLifestyleUrl: string;
  markdownAssetUrl: string;
  galleryImages?: AvatarGalleryImage[];
  biometricAnchors: string[];
  scenicProps: string[];
  voiceSpec: {
    model: string;
    wpm: string;
    stability: string;
    similarityBoost: string;
    styleExaggeration: string;
    postProcessing: string;
  };
  masterPrompts: {
    lipSync9x16: string;
    youtube16x9: string;
    motionI2V: string;
  };
  extraPrompts?: AvatarExtraPrompt[];
  antiFakeChecklist: string[];
  bibleMarkdown: string;
}

export interface NodeExecutionLog {
  nodeId: string;
  nodeLabel: string;
  outputSummary: string;
}

export type WorkspaceTabId = 'graph' | 'zones' | 'vault' | 'engineering' | 'database';

export type ZoneTrackType = 'short_9x16' | 'long_16x9';

export interface ZoneSquadAgent {
  id: string;
  track: ZoneTrackType;
  stepOrder: number;
  agentName: string;
  role: string;
  automatedProcess: string;
  inputStateKey: string;
  outputStateKey: string;
  runtimeCadence: string;
  active: boolean;
}

export interface AntiDetectContainerSpec {
  vmCode: string;
  browserEngine: 'Dolphin{anty}' | 'AdsPower' | 'GoLogin' | 'Browserless CDP';
  profileId: string;
  proxyEndpoint: string;
  proxyRegionAndAsn: string;
  hardwareFingerprint: string;
  cdpWebSocketUrl: string;
  cookieVaultPath: string;
  timezoneAndLocale: string;
  isolationRules: string[];
}

export interface OpenBotScheduleJob {
  id: string;
  track: ZoneTrackType;
  seriesOrFormat: string;
  targetPlatform: string;
  cronExpression: string;
  humanWindowLabel: string;
  jitterWindowMin: number;
  exifAndHashClean: boolean;
  autoPostEnabled: boolean;
  statusLabel: 'Agendado' | 'Fila Render' | 'Pronto CDP';
}

export interface ZoneMetricsSnapshot {
  shortsTargetWeek: number;
  shortsCompletedWeek: number;
  longsTargetWeek: number;
  longsCompletedWeek: number;
  hookRate3sPct: number;
  avgRetentionPct: number;
  bioCtrPct: number;
  demoApiTokens7d: number;
  activeLtvAccounts: number;
}

export interface ZoneCustomModule {
  id: string;
  name: string;
  category: string;
  targetTrack: 'Ambos' | 'Curtos 9:16' | 'Longos 16:9';
  endpointOrScript: string;
  notes: string;
  enabled: boolean;
}

export interface TectonicChannelZone {
  zoneId: string;
  zoneCode: string;
  plateName: string;
  channelId: string;
  channelHandle: string;
  channelTitle: string;
  namespaceDir: string;
  checkpointThreadPrefix: string;
  airGapGuarantee: string;
  shortEngineSummary: string;
  longEngineSummary: string;
  squadAgents: ZoneSquadAgent[];
  antiDetect: AntiDetectContainerSpec;
  openBotJobs: OpenBotScheduleJob[];
  metrics: ZoneMetricsSnapshot;
  customModules: ZoneCustomModule[];
}


