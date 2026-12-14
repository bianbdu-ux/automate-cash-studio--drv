import React, { useState } from 'react';
import { Check, Copy, Download, FileText, Plus, Sparkles } from 'lucide-react';
import { ChannelMarkdownDoc, DarkChannelBlueprint, ViralScript } from '../types/studio';

interface GeneratedChannelsSectionProps {
  channels: DarkChannelBlueprint[];
  onAddScriptToChannel: (channelId: string, newScript: ViralScript) => void;
  onOpenNewChannelGenerator: () => void;
}

export const GeneratedChannelsSection: React.FC<GeneratedChannelsSectionProps> = ({
  channels,
  onAddScriptToChannel,
  onOpenNewChannelGenerator,
}) => {
  const [modeFilter, setModeFilter] = useState<'all' | 'expert_ia' | 'faceless_dark'>('all');
  const [selectedChannelId, setSelectedChannelId] = useState<string>(channels[0]?.id || '');
  const [detailTab, setDetailTab] = useState<
    'funnel' | 'production' | 'scripts' | 'dossier25d'
  >('funnel');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [activeDocIndex, setActiveDocIndex] = useState(0);

  // Estado para gerar novo roteiro viral via Gemini Server-Side
  const [topicIdea, setTopicIdea] = useState('');
  const [isGeneratingScript, setIsGeneratingScript] = useState(false);
  const [scriptError, setScriptError] = useState<string | null>(null);

  const filteredChannels =
    modeFilter === 'all'
      ? channels
      : channels.filter((ch) => ch.mode === modeFilter);

  const activeChannel =
    filteredChannels.find((ch) => ch.id === selectedChannelId) ||
    filteredChannels[0] ||
    channels[0];

  const copyText = async (key: string, textValue: string) => {
    try {
      await navigator.clipboard.writeText(textValue);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const handleDownloadMarkdownDoc = (docItem: ChannelMarkdownDoc) => {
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

  const handleGenerateNewScript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChannel || isGeneratingScript) return;
    setIsGeneratingScript(true);
    setScriptError(null);

    try {
      const response = await fetch('/api/langgraph/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channelName: activeChannel.name,
          mode: activeChannel.modeLabel,
          viralThesis: activeChannel.viralThesis,
          leadMagnetName: activeChannel.derivApiFunnel.leadMagnetName,
          topicIdea: topicIdea.trim() || undefined,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Erro ao gerar roteiro com IA.');
      }

      onAddScriptToChannel(activeChannel.id, data.script);
      setTopicIdea('');
    } catch (err: unknown) {
      setScriptError(
        err instanceof Error ? err.message : 'Falha na comunicação com o servidor.'
      );
    } finally {
      setIsGeneratingScript(false);
    }
  };

  if (!activeChannel) return null;

  const dossier = activeChannel.forensicDossier;
  const effectiveTab =
    detailTab === 'dossier25d' && !dossier ? 'funnel' : detailTab;

  return (
    <section id="canais" className="py-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-mono text-cyan-300/90 mb-2">
            Etapa 04 · Saída Auditada do Grafo LangGraph para Afiliação Deriv
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            04. Portfólio Oficial de Canais Dark &amp; Experts IA ({channels.length} Armazenados)
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
            Portfólio sem canibalização combinando <strong>Experts com IA</strong> (Lucas Quant &amp;
            Marcelo Ferraz) e <strong>Canais 100% Dark Faceless</strong> (Laboratório 24/7 Tela Pura
            OBS 9:16 &amp; Autópsia do Gráfico Motion 2.5D), todos ancorados na{' '}
            <strong>API Oficial da Deriv</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          <div className="flex items-center gap-1 p-1 bg-[#06111B]/90 border border-cyan-400/25 rounded-lg">
            {[
              { id: 'all', label: `Todos (${channels.length})` },
              {
                id: 'expert_ia',
                label: `Com Expert IA (${channels.filter((c) => c.mode === 'expert_ia').length})`,
              },
              {
                id: 'faceless_dark',
                label: `Sem Expert · Dark (${channels.filter((c) => c.mode === 'faceless_dark').length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  const nextFilter = tab.id as 'all' | 'expert_ia' | 'faceless_dark';
                  setModeFilter(nextFilter);
                  const first =
                    nextFilter === 'all'
                      ? channels[0]
                      : channels.find((c) => c.mode === nextFilter);
                  if (first) setSelectedChannelId(first.id);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  modeFilter === tab.id
                    ? 'bg-cyan-500/25 border border-cyan-400/60 text-cyan-50'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenNewChannelGenerator}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-cyan-500/25 border border-cyan-400/70 text-cyan-50 hover:bg-cyan-500/35 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Rodar Grafo para Novo Canal
          </button>
        </div>
      </div>

      {/* Grade dos Canais Gerados */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {filteredChannels.map((channel) => {
          const isSelected = channel.id === activeChannel.id;
          const imgFailed = brokenImages[channel.id];

          return (
            <button
              key={channel.id}
              type="button"
              onClick={() => {
                setSelectedChannelId(channel.id);
                setActiveDocIndex(0);
                if (channel.forensicDossier) {
                  setDetailTab('dossier25d');
                }
              }}
              className={`text-left bg-[#06111B]/88 rounded-xl overflow-hidden border transition-all flex flex-col cursor-pointer ${
                isSelected
                  ? 'border-cyan-400 shadow-[0_0_24px_rgba(56,189,248,0.22)]'
                  : 'border-cyan-400/15 hover:border-cyan-400/50'
              }`}
            >
              <div className="aspect-[4/3] w-full bg-[#040B12] relative overflow-hidden">
                {!imgFailed ? (
                  <img
                    src={channel.imageUrl}
                    alt={channel.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [channel.id]: true }))
                    }
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-slate-900 to-[#040B12]">
                    <span className="font-mono text-xs text-cyan-300 mb-1">
                      Canal {channel.numberLabel}
                    </span>
                    <span className="text-sm font-semibold text-slate-200">
                      {channel.name}
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-8 pb-3">
                  <p className="text-[11px] text-cyan-200 font-mono">
                    Canal {channel.numberLabel} · {channel.modeLabel}
                  </p>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-50 leading-snug">
                    {channel.name}
                  </h3>
                  <p className="text-xs font-mono text-cyan-300/90 mt-0.5">{channel.handle}</p>
                  <p className="text-xs text-slate-300 mt-2.5 line-clamp-3 leading-relaxed">
                    {channel.viralThesis}
                  </p>
                </div>

                <div className="pt-3 mt-4 border-t border-cyan-400/15 flex items-center justify-between text-xs text-slate-400 tabular-nums">
                  <span>Hook: {channel.retentionBenchmarks.hookRate3s}</span>
                  <span>·</span>
                  <span>
                    {channel.forensicDossier
                      ? channel.forensicDossier.referenceVideos.length > 0
                        ? `${channel.forensicDossier.referenceVideos.length} vídeos · ${channel.forensicDossier.documents.length} .md`
                        : `${channel.forensicDossier.referenceImages?.length || 2} telas 9:16 · .md`
                      : `${channel.scripts.length} roteiros`}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Dossiê Completo do Canal Selecionado */}
      <div className="bg-[#06111B]/88 border border-cyan-400/20 rounded-xl p-6 sm:p-8 shadow-[0_16px_48px_rgba(0,0,0,0.45)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-cyan-400/15 items-stretch">
          <div className="lg:col-span-4">
            <div className="aspect-[4/3] lg:h-full rounded-lg overflow-hidden bg-[#040B12] border border-cyan-400/20">
              {!brokenImages[activeChannel.id] ? (
                <img
                  src={activeChannel.imageUrl}
                  alt={activeChannel.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [activeChannel.id]: true }))
                  }
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 bg-slate-900 text-slate-300 text-sm">
                  {activeChannel.name}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                <span>Canal {activeChannel.numberLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-cyan-300 font-medium">{activeChannel.modeLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-200">{activeChannel.handle}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChannel.platforms.join(' / ')}</span>
              </div>

              <h3 className="text-2xl font-semibold text-slate-50">
                {activeChannel.name}
              </h3>
              <p className="text-xs text-slate-400 mt-1">{activeChannel.subNiche}</p>

              <p className="text-sm sm:text-base text-slate-200 mt-4 leading-relaxed">
                <strong>Tese Central de Viralização:</strong> {activeChannel.viralThesis}
              </p>
              <p className="text-sm text-slate-300 mt-3 leading-relaxed">
                <strong>Por que gera LTV longo na Deriv:</strong> {activeChannel.whyItScalesLtv}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-cyan-400/15 text-xs tabular-nums">
              <div>
                <span className="text-slate-400 block">Benchmark Hook 0–3s</span>
                <span className="text-slate-100 font-semibold font-mono text-sm mt-0.5 block">
                  {activeChannel.retentionBenchmarks.hookRate3s}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Retenção Média Alvo</span>
                <span className="text-slate-100 font-semibold font-mono text-sm mt-0.5 block">
                  {activeChannel.retentionBenchmarks.avgWatchDuration}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block">Cadência Recomendada</span>
                <span className="text-slate-100 font-medium mt-0.5 block">
                  {activeChannel.retentionBenchmarks.postingCadence}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sub-Abas do Dossiê do Canal */}
        <div className="flex flex-wrap items-center gap-2 py-5 border-b border-cyan-400/15">
          {[
            ...(dossier
              ? [
                  {
                    id: 'dossier25d',
                    label:
                      dossier.referenceVideos.length > 0
                        ? `00. Dossiê Forense 2.5D, Vídeos MP4 (${dossier.referenceVideos.length}) & Manuais (.md)`
                        : `00. Dossiê Forense Tela Pura 9:16, Layouts OBS (${dossier.referenceImages?.length || 2}) & Bíblia (.md)`,
                  },
                ]
              : []),
            { id: 'funnel', label: '01. Funil Perpétuo API Deriv (LTV)' },
            { id: 'production', label: '02. Setup de Produção IA (Prompt & Áudio)' },
            {
              id: 'scripts',
              label: `03. Roteiros Virais Auditados (${activeChannel.scripts.length})`,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setDetailTab(
                  tab.id as 'funnel' | 'production' | 'scripts' | 'dossier25d'
                )
              }
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                effectiveTab === tab.id
                  ? 'bg-cyan-500/25 border border-cyan-400/70 text-cyan-50'
                  : 'bg-[#040B12]/85 border border-cyan-400/15 text-slate-300 hover:text-white hover:border-cyan-400/45'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sub-Aba Especial 00: Dossiê Forense (Tela Pura OBS 9:16 do Canal 02 ou Motion 2.5D do Canal 04) */}
        {effectiveTab === 'dossier25d' && dossier && (
          <div className="pt-6 space-y-8">
            {/* 1. Mídia Oficial de Referência (Vídeos MP4 ou Layouts 9:16 OBS/Scanner) + Sistema Visual */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                {dossier.referenceVideos.length > 0
                  ? dossier.referenceVideos.map((vid) => (
                      <div key={vid.id} className="space-y-2">
                        <div className="aspect-[9/16] w-full rounded-xl overflow-hidden bg-[#040B12] border border-cyan-400/25">
                          <video
                            src={vid.url}
                            controls
                            playsInline
                            loop
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-100 truncate mr-2">
                              {vid.title}
                            </span>
                            <a
                              href={vid.url}
                              download={`${vid.id}.mp4`}
                              className="text-cyan-300 hover:text-cyan-100 underline shrink-0"
                            >
                              Baixar MP4
                            </a>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-snug">{vid.subtitle}</p>
                        </div>
                      </div>
                    ))
                  : (dossier.referenceImages || []).map((imgItem) => (
                      <div key={imgItem.id} className="space-y-2">
                        <div className="aspect-[9/16] w-full rounded-xl overflow-hidden bg-[#040B12] border border-cyan-400/25">
                          <img
                            src={imgItem.url}
                            alt={imgItem.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-100 truncate mr-2">
                              {imgItem.title}
                            </span>
                            <a
                              href={imgItem.url}
                              download={`${imgItem.id}.jpeg`}
                              className="text-cyan-300 hover:text-cyan-100 underline shrink-0"
                            >
                              Baixar 9:16
                            </a>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-snug">
                            {imgItem.subtitle}
                          </p>
                        </div>
                      </div>
                    ))}
              </div>

              <div className="lg:col-span-7 space-y-5">
                <div>
                  <span className="text-xs font-mono text-cyan-300 block mb-1">
                    {dossier.versionLabel} · {dossier.visualEngine}
                  </span>
                  <h4 className="text-lg font-semibold text-slate-50">{dossier.archetype}</h4>
                  <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                    <strong>
                      {dossier.cameraSectionHeading || 'Câmera Virtual 3D & Cursor Tracking'}:
                    </strong>{' '}
                    {dossier.camera3dSpec}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[dossier.gridModeLight, dossier.gridModeDark].map((gm) => (
                    <div
                      key={gm.title}
                      className="bg-[#040B12]/85 border border-cyan-400/20 rounded-xl p-4 space-y-2 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-100">{gm.title}</span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span
                            className="w-4 h-4 rounded border border-slate-600"
                            style={{ backgroundColor: gm.bgHex }}
                            title={`Fundo ${gm.bgHex}`}
                          />
                          <span
                            className="w-4 h-4 rounded border border-slate-600"
                            style={{ backgroundColor: gm.gridHex }}
                            title={`Destaque / Grade ${gm.gridHex}`}
                          />
                          <span
                            className="w-4 h-4 rounded border border-slate-600"
                            style={{ backgroundColor: gm.bullHex }}
                            title={`Alta / Win ${gm.bullHex}`}
                          />
                          <span
                            className="w-4 h-4 rounded border border-slate-600"
                            style={{ backgroundColor: gm.bearHex }}
                            title={`Baixa / Trava ${gm.bearHex}`}
                          />
                        </div>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{gm.spec}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-[#040B12]/85 border border-cyan-400/20 rounded-xl p-4 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-100">
                      Padronização de UI, Safe Zones &amp; Componentes Fixos
                    </span>
                    <a
                      href={activeChannel.imageUrl}
                      download={`avatar_1x1_${activeChannel.handle.replace('@', '')}.svg`}
                      className="font-mono text-[11px] text-cyan-300 hover:text-cyan-100 underline shrink-0"
                    >
                      Baixar Avatar 1:1 (.svg)
                    </a>
                  </div>
                  <ul className="space-y-1 text-slate-300 leading-relaxed pt-1">
                    {dossier.tactileUiComponents.map((comp, idx) => (
                      <li key={idx}>· {comp}</li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-[#040B12]/85 border border-cyan-400/20 rounded-xl p-4 space-y-1.5 text-xs">
                    <span className="font-mono text-cyan-300 block">
                      {dossier.audioDualSpec.primaryLabel ||
                        'Áudio Shorts 9:16 (Zero Fala · Global)'}
                    </span>
                    <p className="text-slate-300 leading-relaxed">{dossier.audioDualSpec.shorts9x16}</p>
                  </div>
                  <div className="bg-[#040B12]/85 border border-cyan-400/20 rounded-xl p-4 space-y-1.5 text-xs">
                    <span className="font-mono text-violet-300 block">
                      {dossier.audioDualSpec.secondaryLabel ||
                        'Áudio YouTube Longo 16:9 (8–12 min)'}
                    </span>
                    <p className="text-slate-300 leading-relaxed">
                      {dossier.audioDualSpec.longform16x9}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Matriz Oficial de Séries / Formatos */}
            <div className="space-y-3 pt-6 border-t border-cyan-400/15">
              <h4 className="text-sm font-semibold text-slate-100">
                {dossier.formatsSectionHeading ||
                  'Matriz Oficial de Formatos 2.5D (5–7 Shorts/sem + 1 YouTube Longo/sem reaproveitando 80%)'}
              </h4>
              <div className="overflow-x-auto rounded-xl border border-cyan-400/20 bg-[#040B12]/85">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-cyan-400/20 bg-[#071522]/90">
                      <th className="py-3 px-4 font-mono text-cyan-300">Código</th>
                      <th className="py-3 px-4 font-semibold text-slate-100">Série / Formato</th>
                      <th className="py-3 px-4 font-semibold text-slate-100">Proporção &amp; Duração</th>
                      <th className="py-3 px-4 font-semibold text-slate-100">Layout / Grade</th>
                      <th className="py-3 px-4 font-semibold text-slate-100">Objetivo no Funil Deriv</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {dossier.officialFormats.map((fmt) => (
                      <tr key={fmt.code} className="hover:bg-cyan-500/5">
                        <td className="py-3 px-4 font-mono text-cyan-200 whitespace-nowrap">
                          {fmt.code}
                        </td>
                        <td className="py-3 px-4 font-medium text-slate-100">{fmt.name}</td>
                        <td className="py-3 px-4 font-mono text-slate-300 whitespace-nowrap tabular-nums">
                          {fmt.ratioAndDuration}
                        </td>
                        <td className="py-3 px-4 text-slate-300">{fmt.gridMode}</td>
                        <td className="py-3 px-4 text-slate-200">{fmt.funnelGoal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 3. Engrenagens / Rotas de Produção + Checklist Forense */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 border-t border-cyan-400/15">
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-slate-100">
                  {dossier.productionSectionHeading ||
                    'Stack Técnico de Fabricação Rápida (Duas Rotas)'}
                </h4>
                {dossier.productionRoutes.map((route) => (
                  <div
                    key={route.title}
                    className="bg-[#040B12]/85 border border-cyan-400/20 rounded-xl p-4 space-y-2 text-xs"
                  >
                    <span className="font-semibold text-cyan-200 block">{route.title}</span>
                    <ul className="space-y-1.5 text-slate-300 leading-relaxed">
                      {route.steps.map((st, idx) => (
                        <li key={idx}>· {st}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-slate-100">
                  {dossier.checklistSectionHeading ||
                    'Checklist Forense de Qualidade (7 Regras Inegociáveis)'}
                </h4>
                <div className="divide-y divide-slate-800/80 bg-[#040B12]/85 border border-cyan-400/20 rounded-xl px-4">
                  {dossier.qualityChecklist.map((rule, idx) => (
                    <div key={idx} className="py-3 text-xs text-slate-300 leading-relaxed">
                      {rule}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 4. Leitor e Download dos 2 Manuais Oficiais (.md) */}
            <div className="space-y-3 pt-6 border-t border-cyan-400/15">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {dossier.documents.map((docItem, idx) => (
                    <button
                      key={docItem.id}
                      type="button"
                      onClick={() => setActiveDocIndex(idx)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        activeDocIndex === idx
                          ? 'bg-cyan-500/25 border border-cyan-400/70 text-cyan-50'
                          : 'bg-[#040B12]/85 border border-cyan-400/15 text-slate-300 hover:text-white'
                      }`}
                    >
                      0{idx + 1}. {docItem.title}
                    </button>
                  ))}
                </div>

                {dossier.documents[activeDocIndex] && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadMarkdownDoc(dossier.documents[activeDocIndex])}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium bg-cyan-500/25 border border-cyan-400/70 text-cyan-50 hover:bg-cyan-500/35 rounded-lg cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Baixar .md
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          dossier.documents[activeDocIndex].id,
                          dossier.documents[activeDocIndex].markdownContent
                        )
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-200 bg-[#040B12]/85 border border-cyan-400/25 rounded-lg cursor-pointer"
                    >
                      {copiedKey === dossier.documents[activeDocIndex].id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          Copiado
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copiar Markdown
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {dossier.documents[activeDocIndex] && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                    <FileText className="w-4 h-4" />
                    <span>{dossier.documents[activeDocIndex].assetUrl}</span>
                  </div>
                  <pre className="text-xs font-mono text-slate-300 bg-[#040B12]/85 border border-cyan-400/20 p-5 rounded-xl overflow-x-auto max-h-[520px] overflow-y-auto neural-scroll whitespace-pre-wrap leading-relaxed">
                    {dossier.documents[activeDocIndex].markdownContent}
                  </pre>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Conteúdo da Sub-Aba 01: Funil */}
        {effectiveTab === 'funnel' && (
          <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs text-slate-400 mb-1">Isca Técnica Gratuita (Lead Magnet)</p>
                <h4 className="text-lg font-semibold text-slate-50">
                  {activeChannel.derivApiFunnel.leadMagnetName}
                </h4>
              </div>

              <div>
                <p className="text-xs text-slate-400 mb-1">Mercados &amp; Endpoints Deriv Utilizados</p>
                <p className="text-sm font-mono text-emerald-400">
                  {activeChannel.derivApiFunnel.derivMarketFocus}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400 mb-1">Mecanismo de Travamento Ético no Link de Afiliada</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeChannel.derivApiFunnel.apiMechanism}
                </p>
              </div>

              <div className="pt-4 border-t border-cyan-400/15">
                <p className="text-xs text-slate-400 mb-2">Gatilhos Psicológicos Aplicados neste Canal</p>
                <ul className="space-y-1.5 text-sm text-slate-300">
                  {activeChannel.viralTriggersApplied.map((trig, i) => (
                    <li key={i}>· {trig}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <h4 className="text-sm font-semibold text-slate-100">
                Jornada View Orgânica &rarr; API Token &rarr; Comissão Recorrente
              </h4>
              <div className="divide-y divide-slate-800/80 bg-[#040B12]/85 border border-cyan-400/20 rounded-xl px-5">
                {activeChannel.derivApiFunnel.stepByStepConversion.map((step, idx) => (
                  <div key={idx} className="py-4 flex items-start gap-3.5">
                    <span className="font-mono text-xs text-cyan-300 mt-0.5 tabular-nums">
                      Passo 0{idx + 1}
                    </span>
                    <p className="text-sm text-slate-300 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Público-Alvo Principal: {activeChannel.targetAudience}
              </p>
            </div>
          </div>
        )}

        {effectiveTab === 'production' && (
          <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <p className="text-xs text-slate-400 mb-1">Diretriz de Identidade / Motor Visual</p>
                <h4 className="text-base font-semibold text-slate-100">
                  {activeChannel.personaOrVisualIdentity.headline}
                </h4>
              </div>

              <div>
                <p className="text-xs text-slate-400 mb-1">Direção de Áudio, Voz TTS &amp; Cadência</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeChannel.personaOrVisualIdentity.voiceAndCadence}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400 mb-1">Ritmo de Cortes &amp; Retenção Visual</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeChannel.personaOrVisualIdentity.editingRhythm}
                </p>
              </div>

              {activeChannel.secondaryImageUrl && (
                <div className="pt-4 border-t border-cyan-400/15 space-y-2">
                  <span className="text-xs text-slate-300 font-medium block">
                    Referências Fotográficas Oficiais 9:16 Armazenadas
                  </span>
                  <div className="grid grid-cols-2 gap-3 max-w-xs">
                    <img
                      src={activeChannel.imageUrl}
                      alt={`${activeChannel.name} - Keyframe Frontal`}
                      referrerPolicy="no-referrer"
                      className="aspect-[9/16] w-full rounded-lg object-cover object-top border border-cyan-400/25"
                    />
                    <img
                      src={activeChannel.secondaryImageUrl}
                      alt={`${activeChannel.name} - Setup Lifestyle`}
                      referrerPolicy="no-referrer"
                      className="aspect-[9/16] w-full rounded-lg object-cover object-top border border-cyan-400/25"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <div className="flex items-center justify-between gap-4 mb-2">
                <p className="text-xs font-semibold text-slate-300">
                  Prompt Mestre de Consistência Visual (Imagem / Keyframe Vídeo IA)
                </p>
                <button
                  type="button"
                  onClick={() =>
                    copyText('visual_prompt', activeChannel.personaOrVisualIdentity.visualPrompt)
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-300 hover:text-white bg-[#040B12]/85 border border-cyan-400/20 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedKey === 'visual_prompt' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      Copiado
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar Prompt
                    </>
                  )}
                </button>
              </div>
              <pre className="text-xs font-mono text-slate-300 bg-[#040B12]/85 border border-cyan-400/20 p-5 rounded-xl whitespace-pre-wrap leading-relaxed">
                {activeChannel.personaOrVisualIdentity.visualPrompt}
              </pre>
            </div>
          </div>
        )}

        {effectiveTab === 'scripts' && (
          <div className="pt-6 space-y-8">
            {/* Gerador de Novo Roteiro ao Vivo para este Canal */}
            <form
              onSubmit={handleGenerateNewScript}
              className="bg-[#040B12]/85 border border-cyan-400/20 p-4 sm:p-5 rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
            >
              <input
                type="text"
                value={topicIdea}
                onChange={(e) => setTopicIdea(e.target.value)}
                placeholder={`Pedir novo roteiro para ${activeChannel.name}...`}
                className="flex-1 bg-[#06111B] border border-cyan-400/25 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={isGeneratingScript}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium bg-cyan-500/25 border border-cyan-400/70 text-cyan-50 hover:bg-cyan-500/35 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {isGeneratingScript ? 'Gerando Roteiro...' : 'Gerar Novo Roteiro IA'}
              </button>
            </form>

            {scriptError && (
              <p className="text-xs text-amber-300 bg-amber-950/30 px-4 py-2.5 rounded-lg">
                {scriptError}
              </p>
            )}

            {/* Lista de Roteiros Completos Segundo a Segundo */}
            <div className="divide-y divide-slate-800/80">
              {activeChannel.scripts.map((script, idx) => (
                <div key={script.id} className="py-6 first:pt-0 last:pb-0 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-xs text-slate-400">
                        Roteiro 0{idx + 1} · {script.platform} · {script.duration} · Gatilho:{' '}
                        {script.triggerUsed}
                      </p>
                      <h4 className="text-lg font-semibold text-slate-50 mt-0.5">
                        {script.title}
                      </h4>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div className="space-y-3">
                      <div>
                        <span className="text-xs font-mono text-cyan-300 block mb-1">
                          00s–03s · Gancho Visual / Choque Cognitivo
                        </span>
                        <p className="text-sm text-slate-100 font-medium leading-relaxed">
                          &ldquo;{script.hook0to3s}&rdquo;
                        </p>
                      </div>

                      <div>
                        <span className="text-xs font-mono text-amber-400 block mb-1">
                          Construção &amp; Loop Zeigarnik
                        </span>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          &ldquo;{script.retentionLoop12s}&rdquo;
                        </p>
                      </div>

                      <div>
                        <span className="text-xs font-mono text-slate-400 block mb-1">
                          Interrupção Forense &amp; Desenvolvimento
                        </span>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          &ldquo;{script.bodyDevelopment}&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <span className="text-xs font-mono text-emerald-400 block mb-1">
                          Payoff &amp; Ponte para API Deriv (LTV)
                        </span>
                        <p className="text-sm text-slate-200 leading-relaxed">
                          &ldquo;{script.payoffAndApiBridge}&rdquo;
                        </p>
                      </div>

                      <div className="pt-2 border-t border-cyan-400/15">
                        <span className="text-xs font-mono text-slate-400 block mb-1">
                          Direção Visual 2.5D / Edição
                        </span>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {script.visualDirection}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
