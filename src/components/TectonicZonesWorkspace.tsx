import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  AntiDetectContainerSpec,
  DarkChannelBlueprint,
  OpenBotScheduleJob,
  TectonicChannelZone,
  WorkspaceTabId,
  ZoneCustomModule,
  ZoneMetricsSnapshot,
  ZoneSquadAgent,
  ZoneTrackType,
} from '../types/studio';
import {
  buildPortableDockerComposeYaml,
  buildZoneOpenBotWorkerJson,
} from '../data/tectonicZonesData';
import { LANGGRAPH_PYTHON_CODE } from '../data/agentsAndGraphData';

interface TectonicZonesWorkspaceProps {
  zones: TectonicChannelZone[];
  channels: DarkChannelBlueprint[];
  selectedZoneId: string;
  onSelectZoneId: (zoneId: string) => void;
  onUpdateZone: (updated: TectonicChannelZone) => void;
  onResetDefaultZones: () => void;
  onJumpToNeuralChannel: (channelId: string) => void;
  onNavigateTab: (tab: WorkspaceTabId) => void;
}

type ZoneDetailView = 'squads' | 'antidetect' | 'openbot' | 'metrics' | 'export';

export const TectonicZonesWorkspace: React.FC<TectonicZonesWorkspaceProps> = ({
  zones,
  channels,
  selectedZoneId,
  onSelectZoneId,
  onUpdateZone,
  onResetDefaultZones,
  onJumpToNeuralChannel,
}) => {
  const [detailView, setDetailView] = useState<ZoneDetailView>('squads');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Formulário para adicionar novo Agente Especialista isolado na Zona (9:16 ou 16:9)
  const [newAgentTrack, setNewAgentTrack] = useState<ZoneTrackType>('short_9x16');
  const [newAgentName, setNewAgentName] = useState('');
  const [newAgentRole, setNewAgentRole] = useState('');
  const [newAgentProcess, setNewAgentProcess] = useState('');
  const [newAgentCadence, setNewAgentCadence] = useState('Diário · Automático');

  // Formulário para agendar novo Job no OpenBot da Zona
  const [jobTrack, setJobTrack] = useState<ZoneTrackType>('short_9x16');
  const [jobSeries, setJobSeries] = useState('');
  const [jobPlatform, setJobPlatform] = useState('TikTok + YouTube Shorts');
  const [jobCron, setJobCron] = useState('30 20 * * *');
  const [jobWindow, setJobWindow] = useState('Diário · 20:30 BRT');
  const [jobJitter, setJobJitter] = useState(10);

  // Formulário para adicionar Módulo / Processo Extra na Zona ("adicionar várias coisas")
  const [modName, setModName] = useState('');
  const [modCategory, setModCategory] = useState('Automação');
  const [modTrack, setModTrack] = useState<'Ambos' | 'Curtos 9:16' | 'Longos 16:9'>('Ambos');
  const [modEndpoint, setModEndpoint] = useState('');
  const [modNotes, setModNotes] = useState('');

  const activeZone = useMemo(
    () => zones.find((z) => z.zoneId === selectedZoneId) || zones[0],
    [zones, selectedZoneId]
  );

  const linkedChannel = useMemo(
    () => channels.find((c) => c.id === activeZone?.channelId),
    [channels, activeZone]
  );

  const portfolioSummary = useMemo(() => {
    const totalAgents = zones.reduce((acc, z) => acc + z.squadAgents.length, 0);
    const activeOpenBotJobs = zones.reduce(
      (acc, z) => acc + z.openBotJobs.filter((j) => j.autoPostEnabled).length,
      0
    );
    const weeklyShorts = zones.reduce((acc, z) => acc + z.metrics.shortsTargetWeek, 0);
    const weeklyLongs = zones.reduce((acc, z) => acc + z.metrics.longsTargetWeek, 0);
    const totalTokens7d = zones.reduce((acc, z) => acc + z.metrics.demoApiTokens7d, 0);
    const totalActiveLtv = zones.reduce((acc, z) => acc + z.metrics.activeLtvAccounts, 0);
    return {
      totalAgents,
      activeOpenBotJobs,
      weeklyShorts,
      weeklyLongs,
      totalTokens7d,
      totalActiveLtv,
    };
  }, [zones]);

  if (!activeZone) return null;

  const shortSquad = activeZone.squadAgents
    .filter((a) => a.track === 'short_9x16')
    .sort((a, b) => a.stepOrder - b.stepOrder);

  const longSquad = activeZone.squadAgents
    .filter((a) => a.track === 'long_16x9')
    .sort((a, b) => a.stepOrder - b.stepOrder);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Fallback silencioso em iframe restrito
    }
  };

  const downloadFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleToggleAgent = (agentId: string) => {
    const nextAgents = activeZone.squadAgents.map((a) =>
      a.id === agentId ? { ...a, active: !a.active } : a
    );
    onUpdateZone({ ...activeZone, squadAgents: nextAgents });
  };

  const handleRemoveAgent = (agentId: string) => {
    const remaining = activeZone.squadAgents.filter((a) => a.id !== agentId);
    onUpdateZone({ ...activeZone, squadAgents: remaining });
  };

  const handleAddSquadAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgentName.trim() || !newAgentProcess.trim()) return;
    const sameTrackCount = activeZone.squadAgents.filter((a) => a.track === newAgentTrack).length;
    const prefix = activeZone.zoneCode.toLowerCase().replace('-', '');
    const slug = newAgentName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .slice(0, 22);

    const created: ZoneSquadAgent = {
      id: `${prefix}-${newAgentTrack}-${Date.now()}`,
      track: newAgentTrack,
      stepOrder: sameTrackCount + 1,
      agentName: newAgentName.trim(),
      role: newAgentRole.trim() || 'Especialista Dedicado da Zona',
      automatedProcess: newAgentProcess.trim(),
      inputStateKey: `${prefix}.${newAgentTrack}_in_${sameTrackCount + 1}`,
      outputStateKey: `${prefix}.${slug}_out`,
      runtimeCadence: newAgentCadence.trim() || 'Automático',
      active: true,
    };

    onUpdateZone({
      ...activeZone,
      squadAgents: [...activeZone.squadAgents, created],
    });
    setNewAgentName('');
    setNewAgentRole('');
    setNewAgentProcess('');
  };

  const handleAntiDetectChange = <K extends keyof AntiDetectContainerSpec>(
    field: K,
    value: AntiDetectContainerSpec[K]
  ) => {
    onUpdateZone({
      ...activeZone,
      antiDetect: {
        ...activeZone.antiDetect,
        [field]: value,
      },
    });
  };

  const handleToggleOpenBotJob = (jobId: string) => {
    const nextJobs = activeZone.openBotJobs.map((j) =>
      j.id === jobId ? { ...j, autoPostEnabled: !j.autoPostEnabled } : j
    );
    onUpdateZone({ ...activeZone, openBotJobs: nextJobs });
  };

  const handleToggleExifClean = (jobId: string) => {
    const nextJobs = activeZone.openBotJobs.map((j) =>
      j.id === jobId ? { ...j, exifAndHashClean: !j.exifAndHashClean } : j
    );
    onUpdateZone({ ...activeZone, openBotJobs: nextJobs });
  };

  const handleDeleteOpenBotJob = (jobId: string) => {
    onUpdateZone({
      ...activeZone,
      openBotJobs: activeZone.openBotJobs.filter((j) => j.id !== jobId),
    });
  };

  const handleAddOpenBotJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobSeries.trim()) return;
    const created: OpenBotScheduleJob = {
      id: `ob-${activeZone.zoneCode.toLowerCase()}-${Date.now()}`,
      track: jobTrack,
      seriesOrFormat: jobSeries.trim(),
      targetPlatform: jobPlatform.trim() || 'TikTok + Shorts',
      cronExpression: jobCron.trim() || '00 20 * * *',
      humanWindowLabel: jobWindow.trim() || 'Diário · 20:00',
      jitterWindowMin: Math.max(0, Math.min(45, Number(jobJitter) || 8)),
      exifAndHashClean: true,
      autoPostEnabled: true,
      statusLabel: 'Agendado',
    };
    onUpdateZone({
      ...activeZone,
      openBotJobs: [...activeZone.openBotJobs, created],
    });
    setJobSeries('');
  };

  const handleMetricChange = (field: keyof ZoneMetricsSnapshot, rawValue: string) => {
    const parsed = Number(rawValue);
    if (Number.isNaN(parsed)) return;
    onUpdateZone({
      ...activeZone,
      metrics: {
        ...activeZone.metrics,
        [field]: Math.max(0, parsed),
      },
    });
  };

  const handleAddCustomModule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modName.trim()) return;
    const created: ZoneCustomModule = {
      id: `mod-${Date.now()}`,
      name: modName.trim(),
      category: modCategory.trim() || 'Automação',
      targetTrack: modTrack,
      endpointOrScript:
        modEndpoint.trim() ||
        `python .${activeZone.namespaceDir}modules/custom_worker.py`,
      notes: modNotes.trim() || 'Módulo isolado dentro do container desta Zona.',
      enabled: true,
    };
    onUpdateZone({
      ...activeZone,
      customModules: [...activeZone.customModules, created],
    });
    setModName('');
    setModEndpoint('');
    setModNotes('');
  };

  const handleToggleModule = (modId: string) => {
    onUpdateZone({
      ...activeZone,
      customModules: activeZone.customModules.map((m) =>
        m.id === modId ? { ...m, enabled: !m.enabled } : m
      ),
    });
  };

  const handleDeleteModule = (modId: string) => {
    onUpdateZone({
      ...activeZone,
      customModules: activeZone.customModules.filter((m) => m.id !== modId),
    });
  };

  const fullManifestJson = useMemo(
    () =>
      JSON.stringify(
        {
          architecture: 'Deriv Dark Studio · Tectonic Multi-Zone Air-Gap v2.0',
          exportedAt: new Date().toISOString(),
          isolationContract:
            'Cada Zona possui estado LangGraph próprio, Squads separados para Curtos 9:16 e Longos 16:9, Browser Anti-Detect dedicado via CDP e fila OpenBot independente.',
          zones,
        },
        null,
        2
      ),
    [zones]
  );

  const dockerComposeYaml = useMemo(() => buildPortableDockerComposeYaml(zones), [zones]);
  const zoneWorkerJson = useMemo(() => buildZoneOpenBotWorkerJson(activeZone), [activeZone]);

  return (
    <div className="py-6 space-y-8">
      {/* Cabeçalho Editorial & Ações Portáteis */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-800/90">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-mono text-cyan-300">
            Arquitetura Tectônica · Isolamento Soberano por Canal · Anti-Detect + OpenBot
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50 font-display">
            Zonas Agênticas Isoladas &amp; Motores 9:16 / 16:9
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            Cada série opera dentro de sua própria placa isolada com Squad exclusivo de vídeos
            curtos, Squad exclusivo de vídeos longos, computador virtual Anti-Detect dedicado e
            agendador automático OpenBot — pronta para migrar intacta para outro PC ou servidor.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              downloadFile(
                'deriv_zonas_tectonicas_portatil.json',
                fullManifestJson,
                'application/json;charset=utf-8'
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar Arquitetura Portátil (.json)
          </button>
          <button
            type="button"
            onClick={onResetDefaultZones}
            title="Restaurar configuração base das 4 Zonas"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-slate-100 bg-[#08101A] border border-slate-800 hover:border-slate-700 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar Padrão
          </button>
        </div>
      </section>

      {/* Faixa Global de Telemetria Consolidada das 4 Zonas */}
      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs tabular-nums">
        <div className="bg-[#070F19] border border-slate-800/90 rounded-lg p-3.5">
          <span className="text-slate-400 block">Zonas Air-Gapped</span>
          <span className="text-lg font-semibold font-mono text-slate-50 mt-1 block">
            0{zones.length} Placas
          </span>
          <span className="text-[11px] text-cyan-300 mt-0.5 block">Zero mistura de estado</span>
        </div>
        <div className="bg-[#070F19] border border-slate-800/90 rounded-lg p-3.5">
          <span className="text-slate-400 block">Agentes Dedicados</span>
          <span className="text-lg font-semibold font-mono text-slate-50 mt-1 block">
            {portfolioSummary.totalAgents}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 block">Separados 9:16 vs 16:9</span>
        </div>
        <div className="bg-[#070F19] border border-slate-800/90 rounded-lg p-3.5">
          <span className="text-slate-400 block">VMs Anti-Detect</span>
          <span className="text-lg font-semibold font-mono text-slate-50 mt-1 block">
            0{zones.length} Perfis CDP
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 block">1 Proxy + 1 Fingerprint/Canal</span>
        </div>
        <div className="bg-[#070F19] border border-slate-800/90 rounded-lg p-3.5">
          <span className="text-slate-400 block">Fila OpenBot Ativa</span>
          <span className="text-lg font-semibold font-mono text-slate-50 mt-1 block">
            {portfolioSummary.activeOpenBotJobs} slots
          </span>
          <span className="text-[11px] text-emerald-400 mt-0.5 block">EXIF &amp; Hash limpos</span>
        </div>
        <div className="bg-[#070F19] border border-slate-800/90 rounded-lg p-3.5">
          <span className="text-slate-400 block">Cadência / Semana</span>
          <span className="text-lg font-semibold font-mono text-slate-50 mt-1 block">
            {portfolioSummary.weeklyShorts}C · {portfolioSummary.weeklyLongs}L
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 block">Curtos 9:16 · Longos 16:9</span>
        </div>
        <div className="bg-[#070F19] border border-slate-800/90 rounded-lg p-3.5">
          <span className="text-slate-400 block">Tokens Demo / LTV</span>
          <span className="text-lg font-semibold font-mono text-cyan-300 mt-1 block">
            {portfolioSummary.totalTokens7d} / {portfolioSummary.totalActiveLtv}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 block">7 dias · Contas reais</span>
        </div>
      </section>

      {/* Mapa das 4 Placas Tectônicas Isoladas (Seletor de Zona Soberana) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-semibold text-slate-200">
            01. Selecione a Placa Tectônica do Canal (Fronteiras de Isolamento Físico &amp; Lógico)
          </h2>
          <span className="text-xs font-mono text-slate-400">
            Barreira entre zonas: Memória · Léxico · Proxy IP · Fingerprint · Cookies
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
          {zones.map((zone) => {
            const isSelected = zone.zoneId === activeZone.zoneId;
            const ch = channels.find((c) => c.id === zone.channelId);
            const shortCount = zone.squadAgents.filter((a) => a.track === 'short_9x16').length;
            const longCount = zone.squadAgents.filter((a) => a.track === 'long_16x9').length;
            const activeJobs = zone.openBotJobs.filter((j) => j.autoPostEnabled).length;

            return (
              <button
                key={zone.zoneId}
                type="button"
                onClick={() => onSelectZoneId(zone.zoneId)}
                className={`text-left rounded-xl p-4 border transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#091928] border-cyan-400/80'
                    : 'bg-[#060D16] border-slate-800/90 hover:border-cyan-400/40'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                    <span className={isSelected ? 'text-cyan-300 font-semibold' : 'text-slate-400'}>
                      {zone.zoneCode} · {zone.antiDetect.vmCode}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {zone.antiDetect.browserEngine}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    {ch && (
                      <img
                        src={ch.imageUrl}
                        alt={zone.channelTitle}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-lg object-cover object-top border border-slate-700 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-50 truncate">
                        {zone.channelTitle}
                      </p>
                      <p className="text-xs font-mono text-cyan-300/90 truncate">
                        {zone.channelHandle}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {zone.plateName}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/90 space-y-1 text-[11px] font-mono text-slate-300 tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Squads Isolados</span>
                    <span>
                      {shortCount} Curtos · {longCount} Longos
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">OpenBot / Hook 3s</span>
                    <span>
                      {activeJobs} jobs · {zone.metrics.hookRate3sPct}%
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Painel Soberano da Zona Selecionada */}
      <section className="bg-[#060E17] border border-cyan-400/25 rounded-xl overflow-hidden">
        {/* Cabeçalho Interno da Zona + Sub-Navegação */}
        <div className="p-5 border-b border-slate-800/90 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-cyan-300">
                <span>{activeZone.zoneCode}</span>
                <span>·</span>
                <span>{activeZone.plateName}</span>
                <span>·</span>
                <span>Namespace {activeZone.namespaceDir}</span>
              </div>
              <h2 className="text-xl font-bold text-slate-50 font-display">
                {activeZone.channelTitle} ({activeZone.channelHandle})
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
                {activeZone.airGapGuarantee}
              </p>
            </div>

            {linkedChannel && (
              <button
                type="button"
                onClick={() => onJumpToNeuralChannel(linkedChannel.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-cyan-200 bg-[#091826] hover:bg-cyan-500/20 border border-cyan-400/40 rounded-lg transition-colors cursor-pointer whitespace-nowrap self-start"
              >
                Focar Zona no Mapa Neural
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Barra de Sub-Views da Zona */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(
              [
                {
                  id: 'squads',
                  label: `01. Squads Curtos 9:16 vs Longos 16:9 (${activeZone.squadAgents.length})`,
                },
                {
                  id: 'antidetect',
                  label: `02. Computador Virtual Anti-Detect (${activeZone.antiDetect.vmCode})`,
                },
                {
                  id: 'openbot',
                  label: `03. OpenBot · Auto-Postagem (${activeZone.openBotJobs.length})`,
                },
                {
                  id: 'metrics',
                  label: `04. Métricas & Módulos Extras (${activeZone.customModules.length})`,
                },
                {
                  id: 'export',
                  label: '05. Pacote Portátil & Docker/CDP',
                },
              ] as { id: ZoneDetailView; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDetailView(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  detailView === tab.id
                    ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                    : 'bg-[#040A11] border border-slate-800/80 text-slate-400 hover:text-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* SUB-VIEW 01: SQUADS SEPARADOS (MOTOR CURTOS 9:16 vs MOTOR LONGOS 16:9) */}
        {detailView === 'squads' && (
          <div className="p-5 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Coluna A: Motor de Vídeos Curtos 9:16 */}
              <div className="space-y-4">
                <div className="pb-3 border-b border-slate-800/90 space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-cyan-300">MOTOR VERTICAL · 9:16</span>
                    <span className="text-slate-400 tabular-nums">
                      {shortSquad.length} agentes exclusivos
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-50">
                    Squad de Vídeos Curtos (TikTok · Shorts · Reels)
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {activeZone.shortEngineSummary}
                  </p>
                </div>

                <div className="space-y-3">
                  {shortSquad.map((ag, idx) => (
                    <div
                      key={ag.id}
                      className={`p-4 rounded-lg border transition-colors ${
                        ag.active
                          ? 'bg-[#040B13] border-slate-800'
                          : 'bg-[#04090F]/50 border-slate-900 opacity-60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-0.5">
                          <p className="text-[11px] font-mono text-cyan-300 tabular-nums">
                            Etapa 0{idx + 1} · {ag.runtimeCadence}
                          </p>
                          <h4 className="text-sm font-semibold text-slate-100">{ag.agentName}</h4>
                          <p className="text-xs text-slate-400">{ag.role}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleAgent(ag.id)}
                            className={`px-2.5 py-1 text-[11px] font-mono rounded border cursor-pointer ${
                              ag.active
                                ? 'border-cyan-400/50 text-cyan-200 bg-cyan-500/10'
                                : 'border-slate-700 text-slate-400'
                            }`}
                          >
                            {ag.active ? 'Ativo' : 'Pausado'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveAgent(ag.id)}
                            aria-label="Remover agente"
                            className="p-1 text-slate-500 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed mt-2.5">
                        {ag.automatedProcess}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                        <span>Lê: {ag.inputStateKey}</span>
                        <span className="text-cyan-300/90">Grava: {ag.outputStateKey}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coluna B: Motor de Vídeos Longos 16:9 */}
              <div className="space-y-4">
                <div className="pb-3 border-b border-slate-800/90 space-y-1">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-violet-300">MOTOR HORIZONTAL · 16:9</span>
                    <span className="text-slate-400 tabular-nums">
                      {longSquad.length} agentes exclusivos
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-50">
                    Squad de Vídeos Longos (YouTube Documental · Colab · Auditoria)
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {activeZone.longEngineSummary}
                  </p>
                </div>

                <div className="space-y-3">
                  {longSquad.map((ag, idx) => (
                    <div
                      key={ag.id}
                      className={`p-4 rounded-lg border transition-colors ${
                        ag.active
                          ? 'bg-[#040B13] border-slate-800'
                          : 'bg-[#04090F]/50 border-slate-900 opacity-60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-0.5">
                          <p className="text-[11px] font-mono text-violet-300 tabular-nums">
                            Etapa 0{idx + 1} · {ag.runtimeCadence}
                          </p>
                          <h4 className="text-sm font-semibold text-slate-100">{ag.agentName}</h4>
                          <p className="text-xs text-slate-400">{ag.role}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleAgent(ag.id)}
                            className={`px-2.5 py-1 text-[11px] font-mono rounded border cursor-pointer ${
                              ag.active
                                ? 'border-violet-400/50 text-violet-200 bg-violet-500/10'
                                : 'border-slate-700 text-slate-400'
                            }`}
                          >
                            {ag.active ? 'Ativo' : 'Pausado'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveAgent(ag.id)}
                            aria-label="Remover agente"
                            className="p-1 text-slate-500 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed mt-2.5">
                        {ag.automatedProcess}
                      </p>

                      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                        <span>Lê: {ag.inputStateKey}</span>
                        <span className="text-violet-300/90">Grava: {ag.outputStateKey}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Formulário para acoplar novo Agente Especialista somente nesta Zona */}
            <form
              onSubmit={handleAddSquadAgent}
              className="pt-5 border-t border-slate-800/90 space-y-3"
            >
              <h4 className="text-xs font-semibold text-slate-200">
                Adicionar Novo Agente Automático somente na {activeZone.zoneCode} (
                {activeZone.channelHandle})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <select
                  value={newAgentTrack}
                  onChange={(e) => setNewAgentTrack(e.target.value as ZoneTrackType)}
                  className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
                >
                  <option value="short_9x16">Motor Curtos 9:16</option>
                  <option value="long_16x9">Motor Longos 16:9</option>
                </select>
                <input
                  type="text"
                  value={newAgentName}
                  onChange={(e) => setNewAgentName(e.target.value)}
                  placeholder="Nome do Agente (ex: Cliper de Comentários)"
                  className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  value={newAgentRole}
                  onChange={(e) => setNewAgentRole(e.target.value)}
                  placeholder="Função técnica resumida"
                  className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  value={newAgentCadence}
                  onChange={(e) => setNewAgentCadence(e.target.value)}
                  placeholder="Cadência (ex: Diário · 18:00)"
                  className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={newAgentProcess}
                  onChange={(e) => setNewAgentProcess(e.target.value)}
                  placeholder="Descreva o processo automático que este agente executa dentro da zona..."
                  className="flex-1 bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Adicionar ao Squad da Zona
                </button>
              </div>
            </form>
          </div>
        )}

        {/* SUB-VIEW 02: COMPUTADOR VIRTUAL ANTI-DETECT (ISOLAMENTO DE MÁQUINA/IP/COOKIES) */}
        {detailView === 'antidetect' && (
          <div className="p-5 space-y-6">
            <div className="max-w-3xl space-y-1">
              <h3 className="text-base font-semibold text-slate-50">
                Isolamento Anti-Detect Dedicado ({activeZone.antiDetect.vmCode})
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Simula um computador físico exclusivo para {activeZone.channelHandle}: navegador
                isolado, proxy residencial estático próprio, impressão digital de GPU/Canvas única e
                cofre de sessão criptografado — impedindo que TikTok, YouTube ou Instagram vinculem
                suas contas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-400 block">Motor Anti-Detect</label>
                <select
                  value={activeZone.antiDetect.browserEngine}
                  onChange={(e) =>
                    handleAntiDetectChange(
                      'browserEngine',
                      e.target.value as AntiDetectContainerSpec['browserEngine']
                    )
                  }
                  className="w-full bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-400"
                >
                  <option value="Dolphin{anty}">Dolphin{'{anty}'} Local API</option>
                  <option value="AdsPower">AdsPower Local CDP</option>
                  <option value="GoLogin">GoLogin Orbita Container</option>
                  <option value="Browserless CDP">Browserless Docker CDP</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 block">Profile ID Exclusivo do Canal</label>
                <input
                  type="text"
                  value={activeZone.antiDetect.profileId}
                  onChange={(e) => handleAntiDetectChange('profileId', e.target.value)}
                  className="w-full bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2.5 font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 block">Endpoint Proxy Residencial Fixo</label>
                <input
                  type="text"
                  value={activeZone.antiDetect.proxyEndpoint}
                  onChange={(e) => handleAntiDetectChange('proxyEndpoint', e.target.value)}
                  className="w-full bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2.5 font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 block">Região / ASN Operadora</label>
                <input
                  type="text"
                  value={activeZone.antiDetect.proxyRegionAndAsn}
                  onChange={(e) => handleAntiDetectChange('proxyRegionAndAsn', e.target.value)}
                  className="w-full bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2.5 text-slate-100 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 block">
                  Porta WebSocket CDP (Ponte para o OpenBot)
                </label>
                <input
                  type="text"
                  value={activeZone.antiDetect.cdpWebSocketUrl}
                  onChange={(e) => handleAntiDetectChange('cdpWebSocketUrl', e.target.value)}
                  className="w-full bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2.5 font-mono text-cyan-300 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 block">Hardware Fingerprint (Canvas / WebGL)</label>
                <input
                  type="text"
                  value={activeZone.antiDetect.hardwareFingerprint}
                  onChange={(e) => handleAntiDetectChange('hardwareFingerprint', e.target.value)}
                  className="w-full bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2.5 font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
              <div className="bg-[#040B13] border border-slate-800 rounded-lg p-4 space-y-2.5">
                <h4 className="text-xs font-semibold text-slate-200">
                  Regras de Blindagem Anti-Cruzamento ({activeZone.zoneCode})
                </h4>
                <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                  {activeZone.antiDetect.isolationRules.map((rule, idx) => (
                    <li key={idx}>· {rule}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#040B13] border border-slate-800 rounded-lg p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-slate-200">
                    Comando de Inicialização Headless / CDP da Zona
                  </h4>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        'cdp_cmd',
                        `openbot-cdp attach --zone ${activeZone.zoneCode} --engine "${activeZone.antiDetect.browserEngine}" --profile "${activeZone.antiDetect.profileId}" --proxy "${activeZone.antiDetect.proxyEndpoint}" --ws "${activeZone.antiDetect.cdpWebSocketUrl}"`
                      )
                    }
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] text-slate-300 hover:text-white bg-slate-900 border border-slate-700 rounded cursor-pointer"
                  >
                    {copiedKey === 'cdp_cmd' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        Copiar CLI
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-[11px] font-mono text-cyan-200/90 whitespace-pre-wrap leading-relaxed">
                  {`openbot-cdp attach \\
  --zone ${activeZone.zoneCode} \\
  --engine "${activeZone.antiDetect.browserEngine}" \\
  --profile "${activeZone.antiDetect.profileId}" \\
  --proxy "${activeZone.antiDetect.proxyEndpoint}" \\
  --cookies "${activeZone.antiDetect.cookieVaultPath}" \\
  --ws "${activeZone.antiDetect.cdpWebSocketUrl}"`}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* SUB-VIEW 03: OPENBOT · AGENDAMENTO & AUTO-POSTAGEM */}
        {detailView === 'openbot' && (
          <div className="p-5 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-3xl">
                <h3 className="text-base font-semibold text-slate-50">
                  OpenBot Auto-Poster · Fila de Agendamento de {activeZone.channelHandle}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  O worker OpenBot desta zona conecta-se exclusivamente à porta{' '}
                  <span className="font-mono text-cyan-300">
                    {activeZone.antiDetect.cdpWebSocketUrl}
                  </span>
                  , limpa metadados EXIF/FFmpeg, aplica variação humana (jitter) no horário e
                  publica vídeos curtos e longos sem intervenção manual.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText('openbot_json', zoneWorkerJson)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#040B13] hover:bg-slate-900 border border-slate-800 rounded-lg cursor-pointer whitespace-nowrap self-start"
              >
                {copiedKey === 'openbot_json' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Config JSON Copiada
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Worker JSON da Zona
                  </>
                )}
              </button>
            </div>

            {/* Tabela de Alta Densidade dos Jobs OpenBot */}
            <div className="overflow-x-auto border border-slate-800 rounded-lg">
              <table className="w-full text-left border-collapse text-xs tabular-nums">
                <thead>
                  <tr className="bg-[#040B13] border-b border-slate-800 text-slate-400 font-mono text-[11px]">
                    <th className="py-2.5 px-3.5">Motor</th>
                    <th className="py-2.5 px-3.5">Série / Formato</th>
                    <th className="py-2.5 px-3.5">Destino</th>
                    <th className="py-2.5 px-3.5">Janela &amp; Cron</th>
                    <th className="py-2.5 px-3.5 text-right">Jitter Humano</th>
                    <th className="py-2.5 px-3.5 text-center">Sanitizar Hash</th>
                    <th className="py-2.5 px-3.5 text-center">Auto-Post</th>
                    <th className="py-2.5 px-3.5 text-right">Ação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {activeZone.openBotJobs.map((job) => (
                    <tr key={job.id} className="hover:bg-[#081320]/60 transition-colors">
                      <td className="py-3 px-3.5 font-mono whitespace-nowrap">
                        <span
                          className={
                            job.track === 'short_9x16' ? 'text-cyan-300' : 'text-violet-300'
                          }
                        >
                          {job.track === 'short_9x16' ? 'Curto 9:16' : 'Longo 16:9'}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-slate-100 font-medium">
                        {job.seriesOrFormat}
                      </td>
                      <td className="py-3 px-3.5 text-slate-300">{job.targetPlatform}</td>
                      <td className="py-3 px-3.5 font-mono text-slate-300 whitespace-nowrap">
                        {job.humanWindowLabel}{' '}
                        <span className="text-slate-500">({job.cronExpression})</span>
                      </td>
                      <td className="py-3 px-3.5 text-right font-mono text-slate-300 whitespace-nowrap">
                        ±{job.jitterWindowMin} min
                      </td>
                      <td className="py-3 px-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleExifClean(job.id)}
                          className={`px-2 py-0.5 rounded font-mono text-[11px] border cursor-pointer ${
                            job.exifAndHashClean
                              ? 'border-emerald-500/50 text-emerald-300 bg-emerald-500/10'
                              : 'border-slate-700 text-slate-400'
                          }`}
                        >
                          {job.exifAndHashClean ? 'EXIF Limpo' : 'Off'}
                        </button>
                      </td>
                      <td className="py-3 px-3.5 text-center">
                        <button
                          type="button"
                          onClick={() => handleToggleOpenBotJob(job.id)}
                          className={`px-2.5 py-0.5 rounded font-mono text-[11px] border cursor-pointer ${
                            job.autoPostEnabled
                              ? 'border-cyan-400/60 text-cyan-200 bg-cyan-500/15'
                              : 'border-slate-700 text-slate-400'
                          }`}
                        >
                          {job.autoPostEnabled ? 'Ativo' : 'Pausado'}
                        </button>
                      </td>
                      <td className="py-3 px-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteOpenBotJob(job.id)}
                          aria-label="Excluir agendamento"
                          className="p-1 text-slate-500 hover:text-rose-300 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Formulário para Agendar Novo Disparo Automático no OpenBot */}
            <form
              onSubmit={handleAddOpenBotJob}
              className="pt-4 border-t border-slate-800/90 space-y-3"
            >
              <h4 className="text-xs font-semibold text-slate-200">
                Novo Slot de Postagem Automática OpenBot ({activeZone.zoneCode})
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
                <select
                  value={jobTrack}
                  onChange={(e) => setJobTrack(e.target.value as ZoneTrackType)}
                  className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
                >
                  <option value="short_9x16">Curto 9:16</option>
                  <option value="long_16x9">Longo 16:9</option>
                </select>
                <input
                  type="text"
                  value={jobSeries}
                  onChange={(e) => setJobSeries(e.target.value)}
                  placeholder="Série ou formato do vídeo..."
                  className="lg:col-span-2 bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  value={jobPlatform}
                  onChange={(e) => setJobPlatform(e.target.value)}
                  placeholder="Plataformas alvo"
                  className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <input
                  type="text"
                  value={jobWindow}
                  onChange={(e) => setJobWindow(e.target.value)}
                  placeholder="Ex: Diário · 20:30 BRT"
                  className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={jobCron}
                    onChange={(e) => setJobCron(e.target.value)}
                    placeholder="Cron"
                    title="Expressão Cron"
                    className="w-24 bg-[#040B13] border border-slate-800 rounded-lg px-2.5 py-2 text-xs font-mono text-slate-100 focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="number"
                    min={0}
                    max={45}
                    value={jobJitter}
                    onChange={(e) => setJobJitter(Number(e.target.value))}
                    title="Jitter aleatório em minutos"
                    className="w-16 bg-[#040B13] border border-slate-800 rounded-lg px-2 py-2 text-xs font-mono text-slate-100 tabular-nums focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Agendar no OpenBot desta Zona
              </button>
            </form>
          </div>
        )}

        {/* SUB-VIEW 04: MÉTRICAS DO CANAL & EXPANSÃO MODULAR ("ADICIONAR VÁRIAS COISAS") */}
        {detailView === 'metrics' && (
          <div className="p-5 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-slate-50">
                  Painel de Métricas Operacionais &amp; Conversão API ({activeZone.channelHandle})
                </h3>
                <span className="text-xs text-slate-400">
                  Valores editáveis em tempo real (salvos automaticamente na Zona)
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs tabular-nums">
                <div className="bg-[#040B13] border border-slate-800 rounded-lg p-3.5 space-y-1.5">
                  <label className="text-slate-400 block">Curtos 9:16 (Feitos / Meta Sem.)</label>
                  <div className="flex items-center gap-1.5 font-mono">
                    <input
                      type="number"
                      value={activeZone.metrics.shortsCompletedWeek}
                      onChange={(e) => handleMetricChange('shortsCompletedWeek', e.target.value)}
                      className="w-14 bg-[#071320] border border-slate-700 rounded px-2 py-1 text-slate-50"
                    />
                    <span className="text-slate-500">/</span>
                    <input
                      type="number"
                      value={activeZone.metrics.shortsTargetWeek}
                      onChange={(e) => handleMetricChange('shortsTargetWeek', e.target.value)}
                      className="w-14 bg-[#071320] border border-slate-700 rounded px-2 py-1 text-slate-300"
                    />
                  </div>
                </div>

                <div className="bg-[#040B13] border border-slate-800 rounded-lg p-3.5 space-y-1.5">
                  <label className="text-slate-400 block">Longos 16:9 (Feitos / Meta Sem.)</label>
                  <div className="flex items-center gap-1.5 font-mono">
                    <input
                      type="number"
                      value={activeZone.metrics.longsCompletedWeek}
                      onChange={(e) => handleMetricChange('longsCompletedWeek', e.target.value)}
                      className="w-14 bg-[#071320] border border-slate-700 rounded px-2 py-1 text-slate-50"
                    />
                    <span className="text-slate-500">/</span>
                    <input
                      type="number"
                      value={activeZone.metrics.longsTargetWeek}
                      onChange={(e) => handleMetricChange('longsTargetWeek', e.target.value)}
                      className="w-14 bg-[#071320] border border-slate-700 rounded px-2 py-1 text-slate-300"
                    />
                  </div>
                </div>

                <div className="bg-[#040B13] border border-slate-800 rounded-lg p-3.5 space-y-1.5">
                  <label className="text-slate-400 block">Hook Rate 0–3s (%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={activeZone.metrics.hookRate3sPct}
                    onChange={(e) => handleMetricChange('hookRate3sPct', e.target.value)}
                    className="w-full bg-[#071320] border border-slate-700 rounded px-2.5 py-1 font-mono text-cyan-300"
                  />
                </div>

                <div className="bg-[#040B13] border border-slate-800 rounded-lg p-3.5 space-y-1.5">
                  <label className="text-slate-400 block">Tokens API Demo (7 dias)</label>
                  <input
                    type="number"
                    value={activeZone.metrics.demoApiTokens7d}
                    onChange={(e) => handleMetricChange('demoApiTokens7d', e.target.value)}
                    className="w-full bg-[#071320] border border-slate-700 rounded px-2.5 py-1 font-mono text-slate-50"
                  />
                </div>

                <div className="bg-[#040B13] border border-slate-800 rounded-lg p-3.5 space-y-1.5">
                  <label className="text-slate-400 block">Contas Reais LTV Ativas</label>
                  <input
                    type="number"
                    value={activeZone.metrics.activeLtvAccounts}
                    onChange={(e) => handleMetricChange('activeLtvAccounts', e.target.value)}
                    className="w-full bg-[#071320] border border-slate-700 rounded px-2.5 py-1 font-mono text-emerald-300"
                  />
                </div>
              </div>
            </div>

            {/* Módulos & Ferramentas Extras Isoladas por Zona */}
            <div className="pt-5 border-t border-slate-800/90 space-y-4">
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-slate-100">
                  Módulos, Bots &amp; Processos Extras Acoplados na {activeZone.zoneCode}
                </h4>
                <p className="text-xs text-slate-400">
                  Adicione quantos subsistemas quiser (scrapers, webhooks, clonadores de voz,
                  scripts OBS, bots de comentário) — eles ficam contidos somente no namespace{' '}
                  <span className="font-mono text-cyan-300">{activeZone.namespaceDir}</span>.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeZone.customModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="bg-[#040B13] border border-slate-800 rounded-lg p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-mono text-cyan-300">
                            {mod.category} · {mod.targetTrack}
                          </p>
                          <h5 className="text-sm font-semibold text-slate-100">{mod.name}</h5>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleToggleModule(mod.id)}
                            className={`px-2 py-0.5 text-[11px] font-mono rounded border cursor-pointer ${
                              mod.enabled
                                ? 'border-cyan-400/50 text-cyan-200 bg-cyan-500/10'
                                : 'border-slate-700 text-slate-400'
                            }`}
                          >
                            {mod.enabled ? 'Ativo' : 'Off'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteModule(mod.id)}
                            aria-label="Remover módulo"
                            className="p-1 text-slate-500 hover:text-rose-300 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{mod.notes}</p>
                    </div>
                    <p className="text-[11px] font-mono text-slate-400 pt-2 border-t border-slate-800/80 truncate">
                      {mod.endpointOrScript}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddCustomModule} className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <input
                    type="text"
                    value={modName}
                    onChange={(e) => setModName(e.target.value)}
                    placeholder="Nome do novo módulo / automação..."
                    className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                  <input
                    type="text"
                    value={modCategory}
                    onChange={(e) => setModCategory(e.target.value)}
                    placeholder="Categoria (ex: Anti-Detect, OpenBot, Scraper)"
                    className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                  <select
                    value={modTrack}
                    onChange={(e) =>
                      setModTrack(e.target.value as 'Ambos' | 'Curtos 9:16' | 'Longos 16:9')
                    }
                    className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
                  >
                    <option value="Ambos">Aplica em Ambos (9:16 + 16:9)</option>
                    <option value="Curtos 9:16">Somente Curtos 9:16</option>
                    <option value="Longos 16:9">Somente Longos 16:9</option>
                  </select>
                  <input
                    type="text"
                    value={modEndpoint}
                    onChange={(e) => setModEndpoint(e.target.value)}
                    placeholder="Comando / Script / Webhook"
                    className="bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={modNotes}
                    onChange={(e) => setModNotes(e.target.value)}
                    placeholder="Notas operacionais deste módulo isolado..."
                    className="flex-1 bg-[#040B13] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Acoplar Módulo na {activeZone.zoneCode}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* SUB-VIEW 05: PACOTE PORTÁTIL DE MIGRAÇÃO (DOCKER + LANGGRAPH + OPENBOT) */}
        {detailView === 'export' && (
          <div className="p-5 space-y-5">
            <div className="space-y-1 max-w-3xl">
              <h3 className="text-base font-semibold text-slate-50">
                Portabilidade Total · Levar Arquitetura para Outro Computador ou VPS
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Baixe os 3 artefatos abaixo para subir exatamente esta topologia de 4 redes Docker
                isoladas (`net_zona_01_airgap` .. `net_zona_04_airgap`), cada uma ligada ao seu
                respectivo navegador Anti-Detect e worker OpenBot.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    'docker-compose.zones.yml',
                    dockerComposeYaml,
                    'text/yaml;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar docker-compose.zones.yml
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    'deriv_tectonic_zones_graph.py',
                    LANGGRAPH_PYTHON_CODE,
                    'text/x-python;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-100 bg-[#040B13] hover:bg-slate-900 border border-slate-700 rounded-lg cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar deriv_tectonic_zones_graph.py
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadFile(
                    `${activeZone.zoneCode.toLowerCase()}_openbot_worker.json`,
                    zoneWorkerJson,
                    'application/json;charset=utf-8'
                  )
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-100 bg-[#040B13] hover:bg-slate-900 border border-slate-700 rounded-lg cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar Config {activeZone.zoneCode} (.json)
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-[#040B13] border border-slate-800 rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-300">docker-compose.zones.yml</span>
                  <button
                    type="button"
                    onClick={() => copyText('docker_yml', dockerComposeYaml)}
                    className="text-[11px] font-mono text-slate-300 hover:text-white cursor-pointer"
                  >
                    {copiedKey === 'docker_yml' ? 'Copiado' : 'Copiar YAML'}
                  </button>
                </div>
                <pre className="text-[11px] font-mono text-slate-300 max-h-80 overflow-y-auto neural-scroll whitespace-pre-wrap leading-relaxed">
                  {dockerComposeYaml}
                </pre>
              </div>

              <div className="bg-[#040B13] border border-slate-800 rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-violet-300">
                    {activeZone.zoneCode.toLowerCase()}_openbot_worker.json
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText('worker_json_preview', zoneWorkerJson)}
                    className="text-[11px] font-mono text-slate-300 hover:text-white cursor-pointer"
                  >
                    {copiedKey === 'worker_json_preview' ? 'Copiado' : 'Copiar JSON'}
                  </button>
                </div>
                <pre className="text-[11px] font-mono text-slate-300 max-h-80 overflow-y-auto neural-scroll whitespace-pre-wrap leading-relaxed">
                  {zoneWorkerJson}
                </pre>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
