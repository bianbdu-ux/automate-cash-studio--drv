/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { auth, googleProvider } from './firebase';
import { SKILLS_LIBRARY } from './data/skillsData';
import { AGENTS_SQUAD, GRAPH_NODES } from './data/agentsAndGraphData';
import { GENERATED_CHANNELS } from './data/generatedChannelsData';
import { STORED_AVATARS } from './data/avatarsData';
import {
  TECTONIC_ZONES_DEFAULT,
  TECTONIC_ZONES_STORAGE_KEY,
} from './data/tectonicZonesData';
import {
  AgentSpec,
  AvatarVaultSpec,
  DarkChannelBlueprint,
  GraphNodeSpec,
  SkillSpec,
  TectonicChannelZone,
  ViralScript,
  WorkspaceTabId,
} from './types/studio';
import {
  loadProjectDatabase,
  saveChannelWithScriptsToDb,
  saveSingleScriptToDb,
  seedFullProjectToDatabase,
  WorkspaceMetaRecord,
} from './services/projectDbService';
import { AgenticAvatarGraphWorkspace } from './components/AgenticAvatarGraphWorkspace';
import { TectonicZonesWorkspace } from './components/TectonicZonesWorkspace';
import { SkillsSection } from './components/SkillsSection';
import { AgentsSquadSection } from './components/AgentsSquadSection';
import { LangGraphSection } from './components/LangGraphSection';
import { AvatarsVaultSection } from './components/AvatarsVaultSection';
import { GeneratedChannelsSection } from './components/GeneratedChannelsSection';
import { LiveGraphGeneratorPanel } from './components/LiveGraphGeneratorPanel';
import { DatabaseExplorerSection } from './components/DatabaseExplorerSection';
import { FirestoreErrorBoundary } from './components/FirestoreErrorBoundary';

// Top Bar Contract: exatamente 5 links concisos em linha única
const WORKSPACE_TABS: { id: WorkspaceTabId; label: string }[] = [
  { id: 'graph', label: 'Mapa Neural' },
  { id: 'zones', label: 'Zonas & OpenBot' },
  { id: 'vault', label: 'Cofre Forense' },
  { id: 'engineering', label: 'Grafo & Skills' },
  { id: 'database', label: 'Banco de Dados' },
];

function loadStoredTectonicZones(): TectonicChannelZone[] {
  try {
    const raw = localStorage.getItem(TECTONIC_ZONES_STORAGE_KEY);
    if (!raw) return TECTONIC_ZONES_DEFAULT;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as TectonicChannelZone[];
    }
    return TECTONIC_ZONES_DEFAULT;
  } catch {
    return TECTONIC_ZONES_DEFAULT;
  }
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isDbLoading, setIsDbLoading] = useState(false);
  const [isSyncingSeed, setIsSyncingSeed] = useState(false);

  const [workspace, setWorkspace] = useState<WorkspaceMetaRecord | null>(null);
  const [skills, setSkills] = useState<SkillSpec[]>(SKILLS_LIBRARY);
  const [agents, setAgents] = useState<AgentSpec[]>(AGENTS_SQUAD);
  const [graphNodes, setGraphNodes] = useState<GraphNodeSpec[]>(GRAPH_NODES);
  const [channels, setChannels] = useState<DarkChannelBlueprint[]>(GENERATED_CHANNELS);
  const [avatars, setAvatars] = useState<AvatarVaultSpec[]>(STORED_AVATARS);

  // Arquitetura Tectônica Multi-Zona (persistida localmente + exportável em pacote portátil)
  const [tectonicZones, setTectonicZones] = useState<TectonicChannelZone[]>(loadStoredTectonicZones);
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    () => loadStoredTectonicZones()[0]?.zoneId || TECTONIC_ZONES_DEFAULT[0].zoneId
  );

  const [activeTab, setActiveTab] = useState<WorkspaceTabId>('graph');
  const [vaultSubTab, setVaultSubTab] = useState<'avatars' | 'channels'>('avatars');
  const [engineeringSubTab, setEngineeringSubTab] = useState<'langgraph' | 'skills' | 'agents'>(
    'langgraph'
  );
  const [focusedChannelId, setFocusedChannelId] = useState<string | null>(null);
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(TECTONIC_ZONES_STORAGE_KEY, JSON.stringify(tectonicZones));
    } catch {
      // Ignora caso storage esteja bloqueado
    }
  }, [tectonicZones]);

  const reloadDatabaseForUser = useCallback(async (uid: string) => {
    setIsDbLoading(true);
    try {
      const loaded = await loadProjectDatabase(uid);
      setWorkspace(loaded.workspace);
      if (loaded.workspace?.isSeeded) {
        if (loaded.skills.length > 0) setSkills(loaded.skills);
        if (loaded.agents.length > 0) setAgents(loaded.agents);
        if (loaded.graphNodes.length > 0) setGraphNodes(loaded.graphNodes);
        if (loaded.channels.length > 0) setChannels(loaded.channels);
        if (loaded.avatars.length > 0) setAvatars(loaded.avatars);
      }
    } finally {
      setIsDbLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        reloadDatabaseForUser(currentUser.uid);
      } else {
        setWorkspace(null);
        setSkills(SKILLS_LIBRARY);
        setAgents(AGENTS_SQUAD);
        setGraphNodes(GRAPH_NODES);
        setChannels(GENERATED_CHANNELS);
        setAvatars(STORED_AVATARS);
      }
    });
    return unsubscribe;
  }, [reloadDatabaseForUser]);

  const handleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      console.warn('Falha ao autenticar com Google:', err);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
    } catch (err) {
      console.warn('Falha ao encerrar sessão:', err);
    }
  };

  const handleSeedDatabase = async () => {
    if (!user || isSyncingSeed) return;
    setIsSyncingSeed(true);
    try {
      await seedFullProjectToDatabase(user.uid);
      await reloadDatabaseForUser(user.uid);
    } finally {
      setIsSyncingSeed(false);
    }
  };

  const handleUpdateZone = (updated: TectonicChannelZone) => {
    setTectonicZones((prev) =>
      prev.map((z) => (z.zoneId === updated.zoneId ? updated : z))
    );
  };

  const handleResetDefaultZones = () => {
    setTectonicZones(TECTONIC_ZONES_DEFAULT);
    setSelectedZoneId(TECTONIC_ZONES_DEFAULT[0].zoneId);
  };

  const handleOpenZoneForChannel = (channelId: string) => {
    const match = tectonicZones.find((z) => z.channelId === channelId);
    if (match) {
      setSelectedZoneId(match.zoneId);
    }
    setActiveTab('zones');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToNeuralChannel = (channelId: string) => {
    setFocusedChannelId(channelId);
    setActiveTab('graph');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChannelCreated = async (newChannel: DarkChannelBlueprint) => {
    const nextIdx = channels.length + 1;
    const numStr = String(nextIdx).padStart(2, '0');
    const numbered: DarkChannelBlueprint = {
      ...newChannel,
      numberLabel: numStr,
    };

    let createdId = numbered.id;
    if (user && workspace?.isSeeded) {
      const persisted = await saveChannelWithScriptsToDb(user.uid, numbered);
      createdId = persisted.id;
      setChannels((prev) => [persisted, ...prev]);
    } else {
      setChannels((prev) => [numbered, ...prev]);
    }

    // Provisiona automaticamente uma nova Zona Tectônica Air-Gapped para o novo canal!
    const cleanSlug = numbered.handle.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || `canal${numStr}`;
    const port = 9220 + nextIdx;
    const newZone: TectonicChannelZone = {
      zoneId: `zone-${numStr}-${cleanSlug}`,
      zoneCode: `ZONA-${numStr}`,
      plateName: `Placa Soberana ${numStr} · ${numbered.mode === 'expert_ia' ? 'Expert IA' : 'Dark Faceless'}`,
      channelId: createdId,
      channelHandle: numbered.handle,
      channelTitle: numbered.name,
      namespaceDir: `/zones/zona_${numStr}_${cleanSlug}/`,
      checkpointThreadPrefix: `zone${numStr}_${cleanSlug}_isolated`,
      airGapGuarantee:
        'Zona provisionada automaticamente em container isolado com Squads separados (Curtos 9:16 e Longos 16:9), perfil Anti-Detect exclusivo e fila OpenBot independente.',
      shortEngineSummary:
        'Pipeline vertical 9:16 dedicado ao gancho 0–3s, retenção mobile e conversão rápida para o link da bio.',
      longEngineSummary:
        'Pipeline horizontal 16:9 YouTube focado em aprofundamento técnico e tutorial de API Token Deriv na Conta Demo.',
      squadAgents: [
        {
          id: `z${numStr}-short-1`,
          track: 'short_9x16',
          stepOrder: 1,
          agentName: 'Roteirista Vertical 0–3s Dedicado',
          role: 'Geração de ganchos curtos isolados para a série',
          automatedProcess: `Cria roteiros 9:16 alinhados à tese: ${numbered.viralThesis}`,
          inputStateKey: `zone${numStr}.short_seed`,
          outputStateKey: `zone${numStr}.short_script`,
          runtimeCadence: 'Diário · Automático',
          active: true,
        },
        {
          id: `z${numStr}-short-2`,
          track: 'short_9x16',
          stepOrder: 2,
          agentName: 'Montador & Sanitizador 9:16',
          role: 'Render vertical + limpeza EXIF para OpenBot',
          automatedProcess: 'Empacota MP4 1080x1920 respeitando safe-zones e envia para fila CDP.',
          inputStateKey: `zone${numStr}.short_script`,
          outputStateKey: `zone${numStr}.openbot_short_ready`,
          runtimeCadence: 'Pré-postagem',
          active: true,
        },
        {
          id: `z${numStr}-long-1`,
          track: 'long_16x9',
          stepOrder: 1,
          agentName: 'Arquiteto Documental 16:9',
          role: 'Estruturação de capítulos longos para YouTube',
          automatedProcess: `Desenvolve aula prática conectada à isca ${numbered.derivApiFunnel.leadMagnetName}.`,
          inputStateKey: `zone${numStr}.long_topic`,
          outputStateKey: `zone${numStr}.long_chapters`,
          runtimeCadence: 'Semanal',
          active: true,
        },
        {
          id: `z${numStr}-long-2`,
          track: 'long_16x9',
          stepOrder: 2,
          agentName: 'Empacotador LTV & SEO 16:9',
          role: 'Ponte API Token Deriv + agendamento YouTube',
          automatedProcess: 'Prepara vídeo longo 1920x1080, capítulos e links rastreados da zona.',
          inputStateKey: `zone${numStr}.long_chapters`,
          outputStateKey: `zone${numStr}.openbot_long_ready`,
          runtimeCadence: 'Semanal',
          active: true,
        },
      ],
      antiDetect: {
        vmCode: `VM-ISO-${numStr}`,
        browserEngine: 'Dolphin{anty}',
        profileId: `dlp_iso_${numStr}_${cleanSlug}`,
        proxyEndpoint: `socks5://proxy-zona-${numStr}.residencial.local:${10800 + nextIdx}`,
        proxyRegionAndAsn: 'Proxy Residencial Estático Dedicado (1:1 por Canal)',
        hardwareFingerprint: `Isolated WebGL/Canvas Seed #Z${numStr}00`,
        cdpWebSocketUrl: `ws://127.0.0.1:${port}/devtools/browser/zone${numStr}`,
        cookieVaultPath: `/zones/zona_${numStr}_${cleanSlug}/.vault/cookies.json`,
        timezoneAndLocale: 'America/Sao_Paulo (UTC-3) · pt-BR',
        isolationRules: [
          `Sessão exclusiva para ${numbered.handle}; zero compartilhamento de cookies com outras zonas.`,
          'Sanitização de hash SHA256 e metadados antes de cada upload OpenBot.',
        ],
      },
      openBotJobs: [
        {
          id: `ob-z${numStr}-1`,
          track: 'short_9x16',
          seriesOrFormat: `Série Principal 9:16 · ${numbered.name}`,
          targetPlatform: 'TikTok + YouTube Shorts',
          cronExpression: '00 20 * * *',
          humanWindowLabel: 'Diário · 20:00 BRT',
          jitterWindowMin: 10,
          exifAndHashClean: true,
          autoPostEnabled: true,
          statusLabel: 'Agendado',
        },
        {
          id: `ob-z${numStr}-2`,
          track: 'long_16x9',
          seriesOrFormat: `Episódio Semanal 16:9 · ${numbered.derivApiFunnel.leadMagnetName}`,
          targetPlatform: 'YouTube Longo 16:9',
          cronExpression: '00 19 * * 0',
          humanWindowLabel: 'Domingo · 19:00 BRT',
          jitterWindowMin: 8,
          exifAndHashClean: true,
          autoPostEnabled: true,
          statusLabel: 'Fila Render',
        },
      ],
      metrics: {
        shortsTargetWeek: 7,
        shortsCompletedWeek: 0,
        longsTargetWeek: 1,
        longsCompletedWeek: 0,
        hookRate3sPct: 75.0,
        avgRetentionPct: 84.0,
        bioCtrPct: 4.2,
        demoApiTokens7d: 0,
        activeLtvAccounts: 0,
      },
      customModules: [],
    };

    setTectonicZones((prev) => [...prev, newZone]);
    setSelectedZoneId(newZone.zoneId);
    setIsGeneratorOpen(false);
    setActiveTab('graph');
    setFocusedChannelId(createdId);
  };

  const handleAddScriptToChannel = async (channelId: string, newScript: ViralScript) => {
    let scriptToInsert = newScript;
    if (user && workspace?.isSeeded) {
      scriptToInsert = await saveSingleScriptToDb(user.uid, channelId, newScript);
    }

    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === channelId ? { ...ch, scripts: [scriptToInsert, ...ch.scripts] } : ch
      )
    );
  };

  const handleNavigateTab = (tab: WorkspaceTabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <FirestoreErrorBoundary>
      <div className="min-h-screen bg-[#03070D] text-slate-100 flex flex-col">
        {/* Top Bar Contract: Exatamente 3 zonas separadas por gap-8, single-line */}
        <header className="sticky top-0 z-40 bg-[#040A12]/92 backdrop-blur-md border-b border-cyan-400/20">
          <div className="max-w-[1600px] mx-auto flex items-center justify-between gap-8 px-6 py-3.5">
            {/* Zona 1: Wordmark em linha única */}
            <button
              type="button"
              onClick={() => handleNavigateTab('graph')}
              className="text-base sm:text-lg font-bold tracking-tight text-slate-50 font-display whitespace-nowrap shrink-0 cursor-pointer hover:text-cyan-200 transition-colors"
            >
              Deriv Dark Studio
            </button>

            {/* Zona 2: 5 abas limpas de workspace em linha única */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
              {WORKSPACE_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleNavigateTab(tab.id)}
                    className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                      isActive
                        ? 'text-cyan-50 border-cyan-400'
                        : 'text-slate-400 border-transparent hover:text-cyan-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Zona 3: 1 ação primária */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={() => setIsGeneratorOpen(true)}
                className="px-4 py-2 text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Novo Canal com IA
              </button>
            </div>
          </div>
        </header>

        {/* Navegação móvel compacta (só aparece abaixo de md) */}
        <div className="md:hidden border-b border-cyan-400/20 bg-[#040A12] overflow-x-auto">
          <div className="flex items-center gap-4 px-4 py-2.5 text-xs font-medium">
            {WORKSPACE_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigateTab(tab.id)}
                  className={`pb-1 whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-cyan-50 border-cyan-400'
                      : 'text-slate-400 border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace Ativo */}
        {activeTab === 'graph' ? (
          <main className="flex-1 w-full">
            <AgenticAvatarGraphWorkspace
              channels={channels}
              avatars={avatars}
              skills={skills}
              agents={agents}
              zones={tectonicZones}
              isDbSynced={Boolean(user && workspace?.isSeeded)}
              onAddScriptToChannel={handleAddScriptToChannel}
              onNavigateTab={handleNavigateTab}
              onOpenZoneForChannel={handleOpenZoneForChannel}
              onOpenNewChannelGenerator={() => setIsGeneratorOpen(true)}
              externalFocusChannelId={focusedChannelId}
            />
          </main>
        ) : (
          <main className="flex-1 max-w-[1380px] w-full mx-auto px-6 py-4">
            {activeTab === 'zones' && (
              <TectonicZonesWorkspace
                zones={tectonicZones}
                channels={channels}
                selectedZoneId={selectedZoneId}
                onSelectZoneId={setSelectedZoneId}
                onUpdateZone={handleUpdateZone}
                onResetDefaultZones={handleResetDefaultZones}
                onJumpToNeuralChannel={handleJumpToNeuralChannel}
                onNavigateTab={handleNavigateTab}
              />
            )}

            {activeTab === 'vault' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-6 border-b border-slate-800/80">
                  <div className="flex items-center gap-2 bg-[#121824] p-1 rounded-lg border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setVaultSubTab('avatars')}
                      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        vaultSubTab === 'avatars'
                          ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      Avatares Forenses ({avatars.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setVaultSubTab('channels')}
                      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        vaultSubTab === 'channels'
                          ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      Dossiê dos Canais ({channels.length})
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigateTab('zones')}
                    className="text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                  >
                    Ir para Zonas Isoladas &amp; OpenBot &rarr;
                  </button>
                </div>

                {vaultSubTab === 'avatars' ? (
                  <AvatarsVaultSection avatars={avatars} />
                ) : (
                  <GeneratedChannelsSection
                    channels={channels}
                    onAddScriptToChannel={handleAddScriptToChannel}
                    onOpenNewChannelGenerator={() => setIsGeneratorOpen(true)}
                  />
                )}
              </div>
            )}

            {activeTab === 'engineering' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 pb-6 border-b border-slate-800/80">
                  <div className="flex items-center gap-2 bg-[#121824] p-1 rounded-lg border border-slate-800 overflow-x-auto">
                    <button
                      type="button"
                      onClick={() => setEngineeringSubTab('langgraph')}
                      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        engineeringSubTab === 'langgraph'
                          ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      StateGraph Multi-Zona &amp; Python
                    </button>
                    <button
                      type="button"
                      onClick={() => setEngineeringSubTab('skills')}
                      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        engineeringSubTab === 'skills'
                          ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      Skills Operacionais ({skills.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setEngineeringSubTab('agents')}
                      className={`px-4 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        engineeringSubTab === 'agents'
                          ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      Squad Mestre ({agents.length})
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleNavigateTab('zones')}
                    className="text-xs font-medium text-cyan-300 hover:text-cyan-200 transition-colors cursor-pointer"
                  >
                    Abrir Zonas 9:16 / 16:9 &amp; OpenBot &rarr;
                  </button>
                </div>

                {engineeringSubTab === 'langgraph' && (
                  <LangGraphSection
                    nodes={graphNodes}
                    agents={agents}
                    pythonCode={workspace?.pythonGraphCode}
                  />
                )}
                {engineeringSubTab === 'skills' && <SkillsSection skills={skills} />}
                {engineeringSubTab === 'agents' && (
                  <AgentsSquadSection agents={agents} skills={skills} />
                )}
              </div>
            )}

            {activeTab === 'database' && (
              <DatabaseExplorerSection
                user={user}
                authReady={authReady}
                isDbLoading={isDbLoading}
                isSyncingSeed={isSyncingSeed}
                workspace={workspace}
                skills={skills}
                agents={agents}
                graphNodes={graphNodes}
                channels={channels}
                avatars={avatars}
                onSignIn={handleSignIn}
                onSignOut={handleSignOut}
                onSeedDatabase={handleSeedDatabase}
                onReloadDatabase={async () => {
                  if (user) await reloadDatabaseForUser(user.uid);
                }}
              />
            )}
          </main>
        )}

        {activeTab !== 'graph' && (
          <footer className="border-t border-slate-800/80 py-8 mt-8">
            <div className="max-w-[1380px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
              <p>
                Deriv Dark Studio · Arquitetura Tectônica em 4 Zonas Air-Gapped + Anti-Detect CDP +
                OpenBot + Firestore.
              </p>
              <span>
                {user
                  ? workspace?.isSeeded
                    ? `Sincronizado na nuvem (${user.email})`
                    : `Autenticado (${user.email}) · Pronto para popular`
                  : 'Persistência local ativa nas Zonas · Entre em Banco de Dados para sincronizar nuvem'}
              </span>
            </div>
          </footer>
        )}

        <LiveGraphGeneratorPanel
          isOpen={isGeneratorOpen}
          onClose={() => setIsGeneratorOpen(false)}
          onChannelCreated={handleChannelCreated}
        />
      </div>
    </FirestoreErrorBoundary>
  );
}
