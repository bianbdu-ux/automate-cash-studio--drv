import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Sparkles,
} from 'lucide-react';
import {
  AgentSpec,
  AvatarVaultSpec,
  ChannelMarkdownDoc,
  DarkChannelBlueprint,
  SkillSpec,
  TectonicChannelZone,
  ViralScript,
  WorkspaceTabId,
} from '../types/studio';
import { ANTI_CANNIBALIZATION_MATRIX } from '../data/avatarsData';

export type SatelliteKind = 'identity' | 'prompts' | 'funnel' | 'scripts' | 'bible';

export type GraphSelection =
  | { kind: 'core' }
  | { kind: 'avatar'; channelId: string }
  | { kind: 'satellite'; channelId: string; satellite: SatelliteKind };

interface AgenticGraphInspectorProps {
  selection: GraphSelection;
  channels: DarkChannelBlueprint[];
  avatars: AvatarVaultSpec[];
  skills: SkillSpec[];
  agents: AgentSpec[];
  zones: TectonicChannelZone[];
  onSelect: (next: GraphSelection, focusCamera?: boolean) => void;
  onAddScriptToChannel: (channelId: string, newScript: ViralScript) => Promise<void> | void;
  onNavigateTab: (tab: WorkspaceTabId) => void;
  onOpenZoneForChannel: (channelId: string) => void;
  onOpenNewChannelGenerator: () => void;
}

export const AgenticGraphInspector: React.FC<AgenticGraphInspectorProps> = ({
  selection,
  channels,
  avatars,
  skills,
  agents,
  zones,
  onSelect,
  onAddScriptToChannel,
  onNavigateTab,
  onOpenZoneForChannel,
  onOpenNewChannelGenerator,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [checkedQa, setCheckedQa] = useState<Record<string, boolean>>({});
  const [topicIdea, setTopicIdea] = useState('');
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [scriptError, setScriptError] = useState<string | null>(null);
  const [brokenImg, setBrokenImg] = useState<Record<string, boolean>>({});
  const [selectedGalleryUrl, setSelectedGalleryUrl] = useState<Record<string, string>>({});
  const [selectedDocIdx, setSelectedDocIdx] = useState<Record<string, number>>({});

  const copyText = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const handleDownloadBible = (avatar: AvatarVaultSpec) => {
    const blob = new Blob([avatar.bibleMarkdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `avatar_${avatar.avatarNumber}_${avatar.handle.replace('@', '')}_biblia_forense.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleDownloadChannelDoc = (docItem: ChannelMarkdownDoc) => {
    const blob = new Blob([docItem.markdownContent], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = docItem.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const findLinkedAvatar = (channel: DarkChannelBlueprint): AvatarVaultSpec | undefined => {
    return avatars.find(
      (av) =>
        av.channelId === channel.id ||
        av.handle.toLowerCase() === channel.handle.toLowerCase()
    );
  };

  // 1. Inspetor do Núcleo Agêntico
  if (selection.kind === 'core') {
    return (
      <div className="h-full flex flex-col">
        <div className="px-5 py-4 border-b border-cyan-400/20">
          <p className="text-xs text-cyan-300 font-mono">Núcleo Orquestrador · LangGraph</p>
          <h2 className="text-lg font-semibold text-slate-50 mt-0.5">
            Cérebro Multi-Agente Deriv
          </h2>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            Coordena todas as Skills, Agentes e Regras de retenção que alimentam os{' '}
            {channels.length} avatares e canais conectados no grafo.
          </p>
        </div>

        <div className="flex-1 overflow-y-auto neural-scroll px-5 py-5 space-y-6">
          <div className="grid grid-cols-3 gap-3 text-xs tabular-nums">
            <div className="bg-[#040B12]/75 border border-cyan-400/20 rounded-lg p-3">
              <span className="text-slate-400 block">Skills</span>
              <span className="text-base font-semibold font-mono text-slate-50 mt-0.5 block">
                {String(skills.length).padStart(2, '0')}
              </span>
            </div>
            <div className="bg-[#040B12]/75 border border-cyan-400/20 rounded-lg p-3">
              <span className="text-slate-400 block">Agentes</span>
              <span className="text-base font-semibold font-mono text-slate-50 mt-0.5 block">
                {String(agents.length).padStart(2, '0')}
              </span>
            </div>
            <div className="bg-[#040B12]/75 border border-cyan-400/20 rounded-lg p-3">
              <span className="text-slate-400 block">Canais</span>
              <span className="text-base font-semibold font-mono text-slate-50 mt-0.5 block">
                {String(channels.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-300">
              Avatares &amp; Canais Conectados (Clique para dar Zoom)
            </h3>
            <div className="divide-y divide-slate-800/80 bg-[#040B12]/75 border border-cyan-400/20 rounded-xl px-4">
              {channels.map((ch) => {
                const av = findLinkedAvatar(ch);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onSelect({ kind: 'avatar', channelId: ch.id }, true)}
                    className="w-full py-3 flex items-center justify-between gap-3 text-left hover:text-white transition-colors cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={ch.imageUrl}
                        alt={ch.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-lg object-cover object-top border border-slate-800 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-100 truncate group-hover:text-cyan-300 transition-colors">
                          {ch.numberLabel}. {ch.name}
                        </p>
                        <p className="text-[11px] font-mono text-slate-400 truncate">
                          {ch.handle} ·{' '}
                          {av
                            ? 'Bíblia Forense'
                            : ch.forensicDossier
                            ? ch.forensicDossier.referenceVideos.length > 0
                              ? 'Dossiê 2.5D · 2 Vídeos'
                              : 'Tela Pura 9:16 · 2 Layouts'
                            : ch.mode === 'expert_ia'
                            ? 'Expert IA'
                            : 'Dark Faceless'}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-semibold text-slate-300">
                Matriz Anti-Canibalização (Avatar 01 vs. 02)
              </h3>
              <button
                type="button"
                onClick={() => onNavigateTab('vault')}
                className="text-[11px] font-mono text-cyan-300 hover:text-cyan-200 cursor-pointer"
              >
                Abrir Cofre &rarr;
              </button>
            </div>
            <div className="bg-[#040B12]/75 border border-cyan-400/20 rounded-xl divide-y divide-slate-800/80 text-[11px]">
              {ANTI_CANNIBALIZATION_MATRIX.slice(0, 5).map((row) => (
                <div key={row.dimension} className="p-2.5 space-y-1">
                  <span className="font-mono text-[10px] text-cyan-300 block">
                    {row.dimension}
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-slate-300 leading-snug">
                    <div>
                      <span className="text-[10px] text-slate-500 block">01 · Lucas Quant</span>
                      {row.avatar01Lucas}
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-500 block">02 · Marcelo Ferraz</span>
                      {row.avatar02Marcelo}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold text-slate-300">
              Arquitetura Tectônica &amp; Engenharia
            </h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab('zones')}
                className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg flex items-center justify-between cursor-pointer"
              >
                <span>Abrir 4 Zonas Isoladas · Anti-Detect &amp; OpenBot</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-cyan-200" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('engineering')}
                className="w-full px-3.5 py-2.5 text-left text-xs font-medium text-slate-200 bg-[#040B12]/75 border border-slate-800 hover:border-slate-700 rounded-lg flex items-center justify-between cursor-pointer"
              >
                <span>Grafo LangGraph Multi-Zona, Skills &amp; Squad Global</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
              <button
                type="button"
                onClick={onOpenNewChannelGenerator}
                className="w-full px-3.5 py-2.5 text-center text-xs font-medium bg-[#040B12]/80 border border-violet-400/50 text-violet-200 hover:bg-violet-500/20 rounded-lg transition-colors cursor-pointer"
              >
                Gerar Novo Avatar / Canal com IA
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const channel = channels.find((c) => c.id === selection.channelId) || channels[0];
  if (!channel) return null;

  const linkedAvatar = findLinkedAvatar(channel);
  const linkedZone = zones.find((z) => z.channelId === channel.id);
  const activeSatellite: SatelliteKind | null =
    selection.kind === 'satellite' ? selection.satellite : null;

  const handleGenerateNewScript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isGeneratingScript) return;
    setIsGeneratingScript(true);
    setScriptError(null);
    try {
      const response = await fetch('/api/langgraph/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelName: channel.name,
          mode: channel.modeLabel,
          viralThesis: channel.viralThesis,
          leadMagnetName: channel.derivApiFunnel.leadMagnetName,
          topicIdea: topicIdea.trim() || undefined,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Erro ao gerar roteiro com IA.');
      await onAddScriptToChannel(channel.id, data.script);
      setTopicIdea('');
    } catch (err: unknown) {
      setScriptError(err instanceof Error ? err.message : 'Falha na comunicação com o servidor.');
    } finally {
      setIsGeneratingScript(false);
    }
  };

  const dossier = channel.forensicDossier;

  const satelliteNav: { id: SatelliteKind; label: string }[] = [
    {
      id: 'identity',
      label: dossier ? dossier.tabShortMediaLabel || '2.5D & Vídeos' : 'Identidade',
    },
    {
      id: 'prompts',
      label: dossier ? dossier.tabShortFormatsLabel || 'Áudio & Formatos' : 'Voz & Prompts',
    },
    { id: 'funnel', label: 'Funil API' },
    { id: 'scripts', label: `Roteiros (${channel.scripts.length})` },
    { id: 'bible', label: linkedAvatar || dossier ? 'Bíblia & QA' : 'Diretriz' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Cabeçalho Fixo do Avatar Selecionado */}
      <div className="px-5 py-4 border-b border-cyan-400/20 space-y-3">
        <div className="flex items-start gap-3">
          {!brokenImg[channel.id] ? (
            <img
              src={channel.imageUrl}
              alt={channel.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setBrokenImg((prev) => ({ ...prev, [channel.id]: true }))}
              className="w-12 h-12 rounded-lg object-cover object-top border border-slate-700 shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-xs text-cyan-300 shrink-0">
              {channel.numberLabel}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <span className="font-mono text-cyan-300">Canal {channel.numberLabel}</span>
              <span>·</span>
              <span className="truncate">{channel.handle}</span>
            </div>
            <h2 className="text-base font-semibold text-slate-50 leading-snug truncate">
              {channel.name}
            </h2>
            <p className="text-[11px] text-slate-400 truncate mt-0.5">
              {linkedAvatar
                ? `Avatar ${linkedAvatar.avatarNumber} Forense · ${linkedAvatar.age}`
                : dossier
                ? dossier.referenceVideos.length > 0
                  ? `${dossier.versionLabel} · ${dossier.referenceVideos.length} Vídeos MP4`
                  : `${dossier.versionLabel} · ${dossier.referenceImages?.length || 2} Telas 9:16`
                : channel.modeLabel}
            </p>
          </div>
        </div>

        {/* Barra Segmentada dos 5 Nós Satélites (sincronizada com o Zoom do Grafo) */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => onSelect({ kind: 'avatar', channelId: channel.id }, true)}
            className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSatellite === null
                ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                : 'bg-[#040B12]/75 text-slate-400 hover:text-slate-100'
            }`}
          >
            Resumo
          </button>
          {satelliteNav.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                onSelect({ kind: 'satellite', channelId: channel.id, satellite: tab.id }, true)
              }
              className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeSatellite === tab.id
                  ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                  : 'bg-[#040B12]/75 text-slate-400 hover:text-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Corpo Rolável do Inspetor */}
      <div className="flex-1 overflow-y-auto neural-scroll px-5 py-5 space-y-5">
        {/* A. Resumo do Avatar / Canal */}
        {activeSatellite === null && (
          <>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-300">Tese Central de Viralização</p>
              <p className="text-sm text-slate-200 leading-relaxed">{channel.viralThesis}</p>
            </div>

            <div className="space-y-2 pt-4 border-t border-cyan-400/20">
              <p className="text-xs font-semibold text-slate-300">Por que escala LTV na Deriv</p>
              <p className="text-xs text-slate-300 leading-relaxed">{channel.whyItScalesLtv}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-cyan-400/20 text-xs tabular-nums">
              <div className="bg-[#040B12]/75 border border-cyan-400/20 rounded-lg p-3">
                <span className="text-slate-400 block">Hook 0–3s</span>
                <span className="text-slate-100 font-mono font-semibold mt-0.5 block">
                  {channel.retentionBenchmarks.hookRate3s}
                </span>
              </div>
              <div className="bg-[#040B12]/75 border border-cyan-400/20 rounded-lg p-3">
                <span className="text-slate-400 block">Retenção Alvo</span>
                <span className="text-slate-100 font-mono font-semibold mt-0.5 block">
                  {channel.retentionBenchmarks.avgWatchDuration}
                </span>
              </div>
            </div>

            {linkedZone && (
              <div className="bg-[#040B12]/85 border border-cyan-400/30 rounded-xl p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                  <span className="text-cyan-300 font-semibold">
                    {linkedZone.zoneCode} · {linkedZone.antiDetect.vmCode}
                  </span>
                  <span className="text-slate-400 tabular-nums">
                    {linkedZone.antiDetect.browserEngine}
                  </span>
                </div>
                <p className="text-slate-300 leading-relaxed">
                  Squads separados:{' '}
                  <span className="font-mono text-cyan-200 tabular-nums">
                    {linkedZone.squadAgents.filter((a) => a.track === 'short_9x16').length} Curtos
                    9:16
                  </span>{' '}
                  ·{' '}
                  <span className="font-mono text-violet-200 tabular-nums">
                    {linkedZone.squadAgents.filter((a) => a.track === 'long_16x9').length} Longos
                    16:9
                  </span>{' '}
                  ·{' '}
                  <span className="font-mono text-emerald-300 tabular-nums">
                    {linkedZone.openBotJobs.filter((j) => j.autoPostEnabled).length} slots OpenBot
                  </span>
                </p>
                <button
                  type="button"
                  onClick={() => onOpenZoneForChannel(channel.id)}
                  className="w-full px-3 py-2 text-xs font-medium text-cyan-50 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 rounded-lg flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>Abrir Zona Isolada, Anti-Detect &amp; OpenBot</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="space-y-2 pt-4 border-t border-cyan-400/20">
              <p className="text-xs font-semibold text-slate-300">
                Dar Zoom nos Nós de Informação deste Avatar
              </p>
              <div className="grid grid-cols-1 gap-2">
                {satelliteNav.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      onSelect(
                        { kind: 'satellite', channelId: channel.id, satellite: item.id },
                        true
                      )
                    }
                    className="w-full px-3.5 py-2.5 text-left text-xs text-slate-200 bg-[#040B12]/75 border border-cyan-400/20 hover:border-cyan-300/70 rounded-lg flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>
                      <span className="font-mono text-cyan-300 mr-2">0{idx + 1}</span>
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* B. Nó Satélite 01 — Identidade & Fotos Oficiais */}
        {activeSatellite === 'identity' && (
          <>
            {linkedAvatar ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <div className="aspect-[9/16] rounded-lg overflow-hidden bg-[#040B12]/75 border border-cyan-400/25">
                      <img
                        src={linkedAvatar.frontalKeyframeUrl}
                        alt={`${linkedAvatar.stageName} Frontal`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>Ref 01 · Lip-Sync</span>
                      <a
                        href={linkedAvatar.frontalKeyframeUrl}
                        download={`avatar_${linkedAvatar.avatarNumber}_frontal.jpeg`}
                        className="text-cyan-300 hover:text-cyan-100 underline"
                      >
                        Baixar
                      </a>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <div className="aspect-[9/16] rounded-lg overflow-hidden bg-[#040B12]/75 border border-cyan-400/25">
                      <img
                        src={
                          selectedGalleryUrl[linkedAvatar.id] ||
                          linkedAvatar.candidLifestyleUrl
                        }
                        alt={`${linkedAvatar.stageName} Referência`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span className="truncate mr-1">
                        {linkedAvatar.galleryImages?.find(
                          (g) => g.url === selectedGalleryUrl[linkedAvatar.id]
                        )?.label || 'Ref 02 · Setup'}
                      </span>
                      <a
                        href={
                          selectedGalleryUrl[linkedAvatar.id] ||
                          linkedAvatar.candidLifestyleUrl
                        }
                        download={`avatar_${linkedAvatar.avatarNumber}_ref.jpeg`}
                        className="text-cyan-300 hover:text-cyan-100 underline shrink-0"
                      >
                        Baixar
                      </a>
                    </div>
                  </div>
                </div>

                {linkedAvatar.galleryImages && linkedAvatar.galleryImages.length > 2 && (
                  <div className="space-y-2 pt-2 border-t border-cyan-400/20">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-slate-200">
                        Galeria Forense Oficial ({linkedAvatar.galleryImages.length} fotos)
                      </span>
                      <span className="font-mono text-[10px] text-cyan-300">
                        Clique para inspecionar
                      </span>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {linkedAvatar.galleryImages.map((img, gIdx) => {
                        const isCurrent =
                          (selectedGalleryUrl[linkedAvatar.id] ||
                            linkedAvatar.candidLifestyleUrl) === img.url;
                        return (
                          <button
                            key={img.id}
                            type="button"
                            onClick={() =>
                              setSelectedGalleryUrl((prev) => ({
                                ...prev,
                                [linkedAvatar.id]: img.url,
                              }))
                            }
                            title={img.label}
                            className={`group relative aspect-square rounded-md overflow-hidden border transition-all cursor-pointer ${
                              isCurrent
                                ? 'border-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                                : 'border-slate-800 hover:border-cyan-400/60'
                            }`}
                          >
                            <img
                              src={img.url}
                              alt={img.label}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                            />
                            <span className="absolute bottom-0.5 right-0.5 px-1 rounded bg-[#03070D]/85 text-[9px] font-mono text-cyan-200 tabular-nums">
                              0{gIdx + 1}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : dossier && dossier.referenceVideos.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-200">
                    Vídeos de Referência 2.5D Armazenados ({dossier.referenceVideos.length})
                  </span>
                  <span className="font-mono text-[10px] text-cyan-300">9:16 · MP4</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {dossier.referenceVideos.map((vid) => (
                    <div key={vid.id} className="space-y-1.5">
                      <div className="aspect-[9/16] rounded-lg overflow-hidden bg-[#040B12] border border-cyan-400/25">
                        <video
                          src={vid.url}
                          controls
                          playsInline
                          loop
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 gap-1">
                        <span className="truncate" title={vid.subtitle}>
                          {vid.title}
                        </span>
                        <a
                          href={vid.url}
                          download={`${vid.id}.mp4`}
                          className="text-cyan-300 hover:text-cyan-100 underline shrink-0"
                        >
                          Baixar
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : dossier && dossier.referenceImages && dossier.referenceImages.length > 0 ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-slate-200">
                    Layouts Verticais 9:16 Armazenados ({dossier.referenceImages.length})
                  </span>
                  <a
                    href={channel.imageUrl}
                    download="avatar_universal_1x1_247.svg"
                    className="font-mono text-[10px] text-cyan-300 hover:text-cyan-100 underline"
                  >
                    Avatar 1:1 (.svg)
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {dossier.referenceImages.map((imgItem) => (
                    <div key={imgItem.id} className="space-y-1.5">
                      <div className="aspect-[9/16] rounded-lg overflow-hidden bg-[#040B12] border border-cyan-400/25">
                        <img
                          src={imgItem.url}
                          alt={imgItem.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 gap-1">
                        <span className="truncate" title={imgItem.subtitle}>
                          {imgItem.title}
                        </span>
                        <a
                          href={imgItem.url}
                          download={`${imgItem.id}.jpeg`}
                          className="text-cyan-300 hover:text-cyan-100 underline shrink-0"
                        >
                          Baixar
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-[#040B12]/75 border border-slate-800">
                <img
                  src={channel.imageUrl}
                  alt={channel.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            )}

            <div className="space-y-1.5 pt-2 border-t border-cyan-400/20">
              <p className="text-xs text-slate-400">Persona &amp; Posicionamento</p>
              <p className="text-sm font-medium text-slate-100 leading-relaxed">
                {linkedAvatar
                  ? `${linkedAvatar.fullName} · ${linkedAvatar.archetype}`
                  : dossier
                  ? dossier.archetype
                  : channel.personaOrVisualIdentity.headline}
              </p>
              {linkedAvatar && (
                <p className="text-xs text-slate-400">{linkedAvatar.aesthetic}</p>
              )}
              {dossier && (
                <p className="text-xs font-mono text-cyan-300">{dossier.visualEngine}</p>
              )}
            </div>

            {linkedAvatar ? (
              <>
                <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    Biometria Fixa (Character Seed)
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {linkedAvatar.biometricAnchors.map((item, idx) => (
                      <li key={idx}>· {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">Cenografia Forense</p>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {linkedAvatar.scenicProps.map((item, idx) => (
                      <li key={idx}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : dossier ? (
              <>
                <div className="space-y-2.5 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    {dossier.dualSystemHeading ||
                      'Sistema Dual de Grades 2.5D (Teoria vs. Arena API)'}
                  </p>
                  <div className="space-y-2 text-xs">
                    {[dossier.gridModeLight, dossier.gridModeDark].map((gm) => (
                      <div
                        key={gm.title}
                        className="bg-[#040B12]/75 border border-cyan-400/20 rounded-lg p-3 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-100">{gm.title}</span>
                          <div className="flex items-center gap-1 shrink-0">
                            <span
                              className="w-3.5 h-3.5 rounded border border-slate-600"
                              style={{ backgroundColor: gm.bgHex }}
                              title={`Fundo ${gm.bgHex}`}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded border border-slate-600"
                              style={{ backgroundColor: gm.gridHex }}
                              title={`Destaque / Grade ${gm.gridHex}`}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded border border-slate-600"
                              style={{ backgroundColor: gm.bullHex }}
                              title={`Alta / Win ${gm.bullHex}`}
                            />
                            <span
                              className="w-3.5 h-3.5 rounded border border-slate-600"
                              style={{ backgroundColor: gm.bearHex }}
                              title={`Baixa / Trava ${gm.bearHex}`}
                            />
                          </div>
                        </div>
                        <p className="text-slate-300 leading-relaxed">{gm.spec}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    {dossier.cameraSectionHeading || 'Câmera Virtual 3D & UI Tátil'}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">{dossier.camera3dSpec}</p>
                  <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed pt-1">
                    {dossier.tactileUiComponents.map((item, idx) => (
                      <li key={idx}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </>
            ) : (
              <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                <p className="text-xs font-semibold text-slate-200">Público-Alvo &amp; Edição</p>
                <p className="text-xs text-slate-300 leading-relaxed">{channel.targetAudience}</p>
                <p className="text-xs text-slate-400 leading-relaxed pt-2">
                  {channel.personaOrVisualIdentity.editingRhythm}
                </p>
              </div>
            )}
          </>
        )}

        {/* C. Nó Satélite 02 — Voz ElevenLabs & Prompts Mestres */}
        {activeSatellite === 'prompts' && (
          <>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-200">
                Configuração de Voz &amp; Prosódia
              </p>
              {linkedAvatar ? (
                <div className="grid grid-cols-2 gap-2.5 text-xs bg-[#040B12]/75 border border-cyan-400/20 p-3.5 rounded-lg tabular-nums">
                  <div>
                    <span className="text-slate-400 block">Modelo</span>
                    <span className="text-slate-100 font-mono">{linkedAvatar.voiceSpec.model}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Stability</span>
                    <span className="text-slate-100 font-mono">{linkedAvatar.voiceSpec.stability}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Similarity</span>
                    <span className="text-slate-100 font-mono">{linkedAvatar.voiceSpec.similarityBoost}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Style</span>
                    <span className="text-slate-100 font-mono">{linkedAvatar.voiceSpec.styleExaggeration}</span>
                  </div>
                  <div className="col-span-2 pt-2 border-t border-cyan-400/20 text-slate-300">
                    {linkedAvatar.voiceSpec.wpm} · {linkedAvatar.voiceSpec.postProcessing}
                  </div>
                </div>
              ) : dossier ? (
                <div className="space-y-2.5 text-xs">
                  <div className="bg-[#040B12]/75 border border-cyan-400/20 p-3 rounded-lg space-y-1">
                    <span className="font-mono text-[10px] text-cyan-300 block">
                      {dossier.audioDualSpec.primaryLabel || 'Shorts 9:16 (22s–35s · Sem Voz)'}
                    </span>
                    <p className="text-slate-200 leading-relaxed">{dossier.audioDualSpec.shorts9x16}</p>
                  </div>
                  <div className="bg-[#040B12]/75 border border-cyan-400/20 p-3 rounded-lg space-y-1">
                    <span className="font-mono text-[10px] text-violet-300 block">
                      {dossier.audioDualSpec.secondaryLabel ||
                        'YouTube Longo 16:9 (8–12 min · Documental)'}
                    </span>
                    <p className="text-slate-200 leading-relaxed">{dossier.audioDualSpec.longform16x9}</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-300 bg-[#040B12]/75 border border-cyan-400/20 p-3.5 rounded-lg leading-relaxed">
                  {channel.personaOrVisualIdentity.voiceAndCadence}
                </p>
              )}
            </div>

            {dossier && (
              <>
                <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    {dossier.formatsSectionHeading || 'Matriz de 5 Formatos Oficiais (9:16 + 16:9)'}
                  </p>
                  <div className="divide-y divide-slate-800/80 bg-[#040B12]/75 border border-cyan-400/20 rounded-xl px-3">
                    {dossier.officialFormats.map((fmt) => (
                      <div key={fmt.code} className="py-2.5 space-y-0.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-cyan-300 font-semibold">
                            {fmt.code} · {fmt.name}
                          </span>
                          <span className="font-mono text-[10px] text-slate-400 shrink-0 tabular-nums">
                            {fmt.ratioAndDuration}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">{fmt.gridMode}</p>
                        <p className="text-[11px] text-slate-200">{fmt.funnelGoal}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    {dossier.productionSectionHeading || 'Stack Técnico de Produção 2.5D'}
                  </p>
                  {dossier.productionRoutes.map((route) => (
                    <div
                      key={route.title}
                      className="bg-[#040B12]/75 border border-cyan-400/20 rounded-lg p-3 space-y-1.5 text-xs"
                    >
                      <span className="font-semibold text-cyan-200 block">{route.title}</span>
                      <ul className="space-y-1 text-slate-300 leading-relaxed">
                        {route.steps.map((st, i) => (
                          <li key={i}>· {st}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </>
            )}

            <div className="space-y-4 pt-3 border-t border-cyan-400/20">
              {(linkedAvatar
                ? [
                    {
                      key: 'lipSync9x16',
                      title: 'Prompt 01 · Keyframe Frontal 9:16 (Lip-Sync)',
                      text: linkedAvatar.masterPrompts.lipSync9x16,
                    },
                    {
                      key: 'youtube16x9',
                      title: 'Prompt 02 · Horizontal 16:9 (YouTube & Thumb)',
                      text: linkedAvatar.masterPrompts.youtube16x9,
                    },
                    {
                      key: 'motionI2V',
                      title: 'Prompt 03 · Movimento Image-to-Video',
                      text: linkedAvatar.masterPrompts.motionI2V,
                    },
                    ...(linkedAvatar.extraPrompts || []),
                  ]
                : [
                    {
                      key: 'visual_prompt',
                      title: 'Prompt Mestre de Consistência Visual',
                      text: channel.personaOrVisualIdentity.visualPrompt,
                    },
                  ]
              ).map((item) => (
                <div key={item.key} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-200">{item.title}</span>
                    <button
                      type="button"
                      onClick={() => copyText(item.key, item.text)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] text-slate-300 hover:text-white hover:bg-slate-800 rounded cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedKey === item.key ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          Copiar
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-300 bg-[#040B12]/75 border border-cyan-400/20 p-3.5 rounded-lg whitespace-pre-wrap leading-relaxed">
                    {item.text}
                  </pre>
                </div>
              ))}
            </div>
          </>
        )}

        {/* D. Nó Satélite 03 — Funil Perpétuo API Deriv */}
        {activeSatellite === 'funnel' && (
          <>
            <div className="space-y-1">
              <p className="text-xs text-slate-400">Isca Técnica Gratuita (Lead Magnet)</p>
              <h3 className="text-sm font-semibold text-slate-50 leading-snug">
                {channel.derivApiFunnel.leadMagnetName}
              </h3>
            </div>

            <div className="space-y-1 pt-3 border-t border-cyan-400/20">
              <p className="text-xs text-slate-400">Mercados &amp; Endpoints Deriv</p>
              <p className="text-xs font-mono text-emerald-400 break-words">
                {channel.derivApiFunnel.derivMarketFocus}
              </p>
            </div>

            <div className="space-y-1 pt-3 border-t border-cyan-400/20">
              <p className="text-xs text-slate-400">Mecanismo de Retenção no Link de Afiliada</p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {channel.derivApiFunnel.apiMechanism}
              </p>
            </div>

            <div className="space-y-2 pt-3 border-t border-cyan-400/20">
              <p className="text-xs font-semibold text-slate-200">
                Jornada View &rarr; API Token &rarr; LTV Recorrente
              </p>
              <div className="divide-y divide-slate-800/80 bg-[#040B12]/75 border border-cyan-400/20 rounded-xl px-4">
                {channel.derivApiFunnel.stepByStepConversion.map((step, idx) => (
                  <div key={idx} className="py-3 flex items-start gap-2.5 text-xs">
                    <span className="font-mono text-cyan-300 shrink-0 tabular-nums">
                      0{idx + 1}
                    </span>
                    <p className="text-slate-300 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* E. Nó Satélite 04 — Roteiros Virais + Gerador IA */}
        {activeSatellite === 'scripts' && (
          <>
            <form
              onSubmit={handleGenerateNewScript}
              className="bg-[#040B12]/75 border border-cyan-400/20 p-3.5 rounded-xl space-y-2.5"
            >
              <input
                type="text"
                value={topicIdea}
                onChange={(e) => setTopicIdea(e.target.value)}
                placeholder="Tema para novo roteiro IA deste avatar..."
                className="w-full bg-[#06111B] border border-cyan-400/25 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={isGeneratingScript}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-cyan-500/25 border border-cyan-400/60 text-cyan-50 hover:bg-cyan-500/35 disabled:opacity-50 rounded-lg transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isGeneratingScript ? 'Gerando Roteiro...' : 'Gerar Novo Roteiro IA'}
              </button>
              {scriptError && <p className="text-[11px] text-cyan-300">{scriptError}</p>}
            </form>

            <div className="space-y-4">
              {channel.scripts.map((sc, idx) => (
                <div
                  key={sc.id}
                  className="bg-[#040B12]/75 border border-cyan-400/20 rounded-xl p-4 space-y-3"
                >
                  <div>
                    <p className="text-[11px] text-slate-400 font-mono">
                      Roteiro 0{idx + 1} · {sc.duration} · {sc.platform}
                    </p>
                    <h4 className="text-sm font-semibold text-slate-100 mt-0.5">{sc.title}</h4>
                  </div>
                  <div className="space-y-2 text-xs leading-relaxed">
                    <div>
                      <span className="font-mono text-[11px] text-cyan-300 block">
                        00–03s · Gancho
                      </span>
                      <p className="text-slate-100">&ldquo;{sc.hook0to3s}&rdquo;</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-amber-400 block">
                        04–14s · Loop Zeigarnik
                      </span>
                      <p className="text-slate-300">&ldquo;{sc.retentionLoop12s}&rdquo;</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-slate-400 block">
                        Desenvolvimento &amp; Prova
                      </span>
                      <p className="text-slate-300">{sc.bodyDevelopment}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-emerald-400 block">
                        CTA · Ponte API Deriv
                      </span>
                      <p className="text-slate-200">&ldquo;{sc.payoffAndApiBridge}&rdquo;</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* F. Nó Satélite 05 — Bíblia Forense & QA Anti-Fake */}
        {activeSatellite === 'bible' && (
          <>
            {linkedAvatar ? (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleDownloadBible(linkedAvatar)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-cyan-500/25 border border-cyan-400/60 text-cyan-50 hover:bg-cyan-500/35 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Baixar Bíblia (.md)
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText('bible_md', linkedAvatar.bibleMarkdown)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-[#040B12]/75 border border-slate-800 hover:bg-slate-800 rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedKey === 'bible_md' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copiada
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar .md
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-2 pt-2 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    Checklist Anti-Fake (Marque antes de postar)
                  </p>
                  <div className="space-y-2">
                    {linkedAvatar.antiFakeChecklist.map((rule, idx) => {
                      const key = `${linkedAvatar.id}_${idx}`;
                      const checked = Boolean(checkedQa[key]);
                      return (
                        <label
                          key={key}
                          className="flex items-start gap-2.5 text-xs text-slate-300 bg-[#040B12]/75 border border-cyan-400/20 p-3 rounded-lg cursor-pointer hover:border-slate-700"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setCheckedQa((prev) => ({ ...prev, [key]: !prev[key] }))
                            }
                            className="mt-0.5 accent-cyan-400"
                          />
                          <span className={checked ? 'line-through text-slate-500' : ''}>
                            {rule}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Bíblia Forense Integral (.md)</span>
                  </div>
                  <pre className="text-[11px] font-mono text-slate-300 bg-[#040B12]/75 border border-cyan-400/20 p-3.5 rounded-lg whitespace-pre-wrap max-h-96 overflow-y-auto neural-scroll leading-relaxed">
                    {linkedAvatar.bibleMarkdown}
                  </pre>
                </div>
              </>
            ) : dossier ? (
              <>
                {/* Seletor dos 2 Manuais Forenses .md do Canal 04 */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-200">
                    Documentos Oficiais Armazenados ({dossier.documents.length} arquivos .md)
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {dossier.documents.map((docItem, dIdx) => {
                      const activeIdx = selectedDocIdx[channel.id] ?? 0;
                      const isCurrentDoc = activeIdx === dIdx;
                      return (
                        <div
                          key={docItem.id}
                          className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 ${
                            isCurrentDoc
                              ? 'bg-cyan-500/15 border-cyan-400/60'
                              : 'bg-[#040B12]/75 border-cyan-400/20'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedDocIdx((prev) => ({ ...prev, [channel.id]: dIdx }))
                            }
                            className="text-left text-xs font-medium text-slate-100 hover:text-cyan-200 truncate cursor-pointer flex-1"
                          >
                            0{dIdx + 1}. {docItem.title}
                          </button>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDownloadChannelDoc(docItem)}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] bg-cyan-500/25 border border-cyan-400/60 text-cyan-50 rounded cursor-pointer"
                            >
                              <Download className="w-3 h-3" />
                              .md
                            </button>
                            <button
                              type="button"
                              onClick={() => copyText(docItem.id, docItem.markdownContent)}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] bg-[#040B12] border border-slate-700 text-slate-200 rounded cursor-pointer"
                            >
                              {copiedKey === docItem.id ? (
                                <Check className="w-3 h-3 text-emerald-400" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    {dossier.checklistSectionHeading ||
                      'Checklist Forense (7 Regras Inegociáveis 2.5D)'}
                  </p>
                  <div className="space-y-2">
                    {dossier.qualityChecklist.map((rule, idx) => {
                      const key = `${channel.id}_qa_${idx}`;
                      const checked = Boolean(checkedQa[key]);
                      return (
                        <label
                          key={key}
                          className="flex items-start gap-2.5 text-xs text-slate-300 bg-[#040B12]/75 border border-cyan-400/20 p-3 rounded-lg cursor-pointer hover:border-cyan-400/50"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setCheckedQa((prev) => ({ ...prev, [key]: !prev[key] }))
                            }
                            className="mt-0.5 accent-cyan-400"
                          />
                          <span className={checked ? 'line-through text-slate-500' : ''}>
                            {rule}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {dossier.documents[selectedDocIdx[channel.id] ?? 0] && (
                  <div className="space-y-2 pt-3 border-t border-cyan-400/20">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-300">
                      <FileText className="w-3.5 h-3.5" />
                      <span className="truncate">
                        {dossier.documents[selectedDocIdx[channel.id] ?? 0].title}
                      </span>
                    </div>
                    <pre className="text-[11px] font-mono text-slate-300 bg-[#040B12]/75 border border-cyan-400/20 p-3.5 rounded-lg whitespace-pre-wrap max-h-96 overflow-y-auto neural-scroll leading-relaxed">
                      {dossier.documents[selectedDocIdx[channel.id] ?? 0].markdownContent}
                    </pre>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-200">
                    Gatilhos Virais Validados
                  </p>
                  <ul className="space-y-2 text-xs text-slate-300 leading-relaxed">
                    {channel.viralTriggersApplied.map((t, idx) => (
                      <li key={idx}>· {t}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-cyan-400/20">
                  <p className="text-xs font-semibold text-slate-200">
                    Ritmo de Edição &amp; Cadência
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {channel.personaOrVisualIdentity.editingRhythm}
                  </p>
                  <p className="text-xs font-mono text-slate-400 pt-1">
                    {channel.retentionBenchmarks.postingCadence}
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
