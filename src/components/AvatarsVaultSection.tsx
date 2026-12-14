import React, { useState } from 'react';
import { Check, Copy, Download, FileText } from 'lucide-react';
import { AvatarVaultSpec } from '../types/studio';
import { ANTI_CANNIBALIZATION_MATRIX } from '../data/avatarsData';

interface AvatarsVaultSectionProps {
  avatars: AvatarVaultSpec[];
}

export const AvatarsVaultSection: React.FC<AvatarsVaultSectionProps> = ({ avatars }) => {
  const [selectedAvatarId, setSelectedAvatarId] = useState<string>(avatars[0]?.id || '');
  const [activeTab, setActiveTab] = useState<
    'biometrics' | 'prompts' | 'checklist' | 'bible' | 'matrix'
  >('biometrics');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [brokenImg, setBrokenImg] = useState<Record<string, boolean>>({});
  const [activeSecondaryPhoto, setActiveSecondaryPhoto] = useState<Record<string, string>>({});

  const activeAvatar =
    avatars.find((av) => av.id === selectedAvatarId) || avatars[0];

  if (!activeAvatar) return null;

  const gallery =
    activeAvatar.galleryImages && activeAvatar.galleryImages.length > 0
      ? activeAvatar.galleryImages
      : [
          {
            id: `${activeAvatar.id}-01`,
            label: 'Ref 01 · Keyframe Frontal 9:16 (Lip-Sync)',
            url: activeAvatar.frontalKeyframeUrl,
          },
          {
            id: `${activeAvatar.id}-02`,
            label: 'Ref 02 · Setup & Ambiente Brasileiro',
            url: activeAvatar.candidLifestyleUrl,
          },
        ];

  const currentSecondaryUrl =
    activeSecondaryPhoto[activeAvatar.id] || activeAvatar.candidLifestyleUrl;
  const currentSecondaryMeta =
    gallery.find((g) => g.url === currentSecondaryUrl) || gallery[1] || gallery[0];

  const allPrompts = [
    {
      key: 'p_9x16',
      title: 'Prompt Mestre 01 · Keyframe Frontal 9:16 Smartphone (Pronto para Lip-Sync)',
      text: activeAvatar.masterPrompts.lipSync9x16,
    },
    {
      key: 'p_16x9',
      title: 'Prompt Mestre 02 · Variação Horizontal 16:9 (YouTube Longo & Thumbnails)',
      text: activeAvatar.masterPrompts.youtube16x9,
    },
    {
      key: 'p_motion',
      title: 'Prompt Mestre 03 · Movimento Image-to-Video (Kling / HeyGen / Hedra)',
      text: activeAvatar.masterPrompts.motionI2V,
    },
    ...(activeAvatar.extraPrompts || []),
  ];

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

  return (
    <section id="avatares" className="py-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs font-mono text-cyan-300/90 mb-2">
            Cofre Oficial de Personagens Sintéticos · Biometria, Galeria Base &amp; SOP de Produção
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            Cofre Forense de Avatares Armazenados ({avatars.length})
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
            Dossiês completos de consistência visual, referências fotográficas oficiais prontas para
            lip-sync e turnaround, engenharia vocal ElevenLabs e Matriz Anti-Canibalização do portfólio.
          </p>
        </div>

        {avatars.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#06111B]/90 border border-cyan-400/25 rounded-lg self-start lg:self-auto">
            {avatars.map((av) => (
              <button
                key={av.id}
                type="button"
                onClick={() => setSelectedAvatarId(av.id)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  av.id === activeAvatar.id
                    ? 'bg-cyan-500/25 border border-cyan-400/70 text-cyan-50 shadow-[0_0_16px_rgba(56,189,248,0.22)]'
                    : 'text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                Avatar {av.avatarNumber} · {av.handle}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Painel Principal do Avatar Armazenado */}
      <div className="bg-[#06111B]/88 border border-cyan-400/20 rounded-xl p-6 sm:p-8 space-y-8 shadow-[0_16px_48px_rgba(0,0,0,0.45)]">
        {/* Cabeçalho + Dupla Principal + Galeria Completa de Fotos Anexadas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="aspect-[9/16] w-full rounded-lg overflow-hidden bg-[#040B12] border border-cyan-400/25">
                  {!brokenImg[`${activeAvatar.id}_frontal`] ? (
                    <img
                      src={activeAvatar.frontalKeyframeUrl}
                      alt={`${activeAvatar.stageName} - Keyframe Frontal 9:16 para Lip-Sync`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImg((prev) => ({
                          ...prev,
                          [`${activeAvatar.id}_frontal`]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-xs text-slate-400 text-center">
                      Keyframe Frontal 9:16
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="truncate mr-2">Ref 01 · Frontal Lip-Sync</span>
                  <a
                    href={activeAvatar.frontalKeyframeUrl}
                    download={`avatar_${activeAvatar.avatarNumber}_frontal_9x16.jpeg`}
                    className="text-cyan-300 hover:text-cyan-100 underline underline-offset-2 shrink-0"
                  >
                    Baixar
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                <div className="aspect-[9/16] w-full rounded-lg overflow-hidden bg-[#040B12] border border-cyan-400/25">
                  {!brokenImg[`${activeAvatar.id}_${currentSecondaryUrl}`] ? (
                    <img
                      src={currentSecondaryUrl}
                      alt={`${activeAvatar.stageName} - ${currentSecondaryMeta?.label || 'Referência'}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setBrokenImg((prev) => ({
                          ...prev,
                          [`${activeAvatar.id}_${currentSecondaryUrl}`]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-xs text-slate-400 text-center">
                      Referência Oficial
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span className="truncate mr-2">
                    {currentSecondaryMeta?.label || 'Ref 02 · Setup & Ambiente'}
                  </span>
                  <a
                    href={currentSecondaryUrl}
                    download={`avatar_${activeAvatar.avatarNumber}_referencia.jpeg`}
                    className="text-cyan-300 hover:text-cyan-100 underline underline-offset-2 shrink-0"
                  >
                    Baixar
                  </a>
                </div>
              </div>
            </div>

            {/* Galeria Completa das Referências Anexadas (ex.: 7 fotos de Marcelo Ferraz) */}
            {gallery.length > 2 && (
              <div className="pt-3 border-t border-cyan-400/15 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    Galeria Forense Oficial ({gallery.length} fotos armazenadas)
                  </span>
                  <span className="text-[11px] font-mono text-cyan-300">
                    Clique na miniatura para ampliar
                  </span>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-7 lg:grid-cols-4 gap-2">
                  {gallery.map((photo, idx) => {
                    const isSelected = currentSecondaryUrl === photo.url;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() =>
                          setActiveSecondaryPhoto((prev) => ({
                            ...prev,
                            [activeAvatar.id]: photo.url,
                          }))
                        }
                        title={photo.label}
                        className={`relative aspect-square rounded-lg overflow-hidden border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-cyan-300 shadow-[0_0_14px_rgba(56,189,248,0.45)]'
                            : 'border-slate-800 hover:border-cyan-400/60'
                        }`}
                      >
                        <img
                          src={photo.url}
                          alt={photo.label}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-[#03070D]/85 text-[10px] font-mono text-cyan-200 tabular-nums">
                          0{idx + 1}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Ficha Executiva do Avatar */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
                <span className="text-emerald-400 font-medium">
                  Avatar {activeAvatar.avatarNumber} Armazenado
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-cyan-300">{activeAvatar.handle}</span>
                <span aria-hidden="true">·</span>
                <span>{activeAvatar.age}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-slate-300 tabular-nums">
                  {gallery.length} fotos · {allPrompts.length} prompts
                </span>
              </div>
              <h3 className="text-2xl font-semibold text-slate-50">
                {activeAvatar.stageName}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Nome Civil: {activeAvatar.fullName} · Vinculado ao{' '}
                <span className="text-cyan-300 font-medium">
                  {activeAvatar.linkedChannelLabel || 'Canal Oficial'}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-cyan-400/15 text-xs">
              <div>
                <span className="text-slate-400 block mb-1">Matriz Arquetípica</span>
                <span className="text-slate-100 font-medium leading-relaxed block">
                  {activeAvatar.archetype}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block mb-1">Estética Diretora Anti-IA</span>
                <span className="text-slate-100 font-medium leading-relaxed block">
                  {activeAvatar.aesthetic}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-cyan-400/15 space-y-2">
              <span className="text-xs font-semibold text-slate-200 block">
                Configuração Acústica &amp; Prosódia (ElevenLabs)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-[#040B12]/85 border border-cyan-400/20 p-4 rounded-lg tabular-nums">
                <div>
                  <span className="text-slate-400 block">Modelo</span>
                  <span className="text-slate-100 font-mono mt-0.5 block">
                    {activeAvatar.voiceSpec.model}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Stability</span>
                  <span className="text-slate-100 font-mono mt-0.5 block">
                    {activeAvatar.voiceSpec.stability}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Similarity</span>
                  <span className="text-slate-100 font-mono mt-0.5 block">
                    {activeAvatar.voiceSpec.similarityBoost}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block">Style</span>
                  <span className="text-slate-100 font-mono mt-0.5 block">
                    {activeAvatar.voiceSpec.styleExaggeration}
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-1">
                <strong>Ritmo:</strong> {activeAvatar.voiceSpec.wpm} ·{' '}
                <strong>Pós-Processamento:</strong> {activeAvatar.voiceSpec.postProcessing}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleDownloadBible(activeAvatar)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-cyan-500/25 border border-cyan-400/70 text-cyan-50 hover:bg-cyan-500/35 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar Bíblia Forense Completa (.md)
              </button>
              <button
                type="button"
                onClick={() => copyText('full_bible', activeAvatar.bibleMarkdown)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-slate-200 bg-[#040B12]/85 border border-cyan-400/25 hover:border-cyan-300/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedKey === 'full_bible' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Dossiê Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Bíblia Completa
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Sub-Abas Técnicas do Avatar + Matriz Anti-Canibalização */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-cyan-400/15">
          {[
            { id: 'biometrics', label: '01. Biometria Fixa & Cenário Real' },
            { id: 'prompts', label: `02. Prompts Mestres (${allPrompts.length})` },
            { id: 'checklist', label: '03. Checklist 7 Testes Anti-Fake' },
            { id: 'bible', label: '04. Documento Integral da Bíblia (.md)' },
            { id: 'matrix', label: '05. Matriz Anti-Canibalização (Avatar 01 vs 02)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() =>
                setActiveTab(
                  tab.id as 'biometrics' | 'prompts' | 'checklist' | 'bible' | 'matrix'
                )
              }
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-cyan-500/25 border border-cyan-400/70 text-cyan-50'
                  : 'bg-[#040B12]/85 border border-cyan-400/15 text-slate-300 hover:text-white hover:border-cyan-400/45'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'biometrics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-100">
                Assinaturas Biométricas Imutáveis (Character Seed)
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {activeAvatar.biometricAnchors.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    · {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-slate-100">
                Cenografia Forense (Apartamento Brasileiro Real)
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {activeAvatar.scenicProps.map((prop, idx) => (
                  <li key={idx} className="leading-relaxed">
                    · {prop}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'prompts' && (
          <div className="space-y-6">
            {allPrompts.map((p) => (
              <div key={p.key} className="space-y-2">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-slate-200">{p.title}</span>
                  <button
                    type="button"
                    onClick={() => copyText(p.key, p.text)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-slate-300 hover:text-white bg-[#040B12]/85 border border-cyan-400/20 hover:border-cyan-300/60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedKey === p.key ? (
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
                <pre className="text-xs font-mono text-slate-300 bg-[#040B12]/85 border border-cyan-400/20 p-4 rounded-lg whitespace-pre-wrap leading-relaxed">
                  {p.text}
                </pre>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'checklist' && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-100">
              7 Testes Anti-Fake Obrigatórios Antes de Publicar
            </h4>
            <div className="divide-y divide-slate-800/80 bg-[#040B12]/85 border border-cyan-400/20 rounded-xl px-5">
              {activeAvatar.antiFakeChecklist.map((check, idx) => (
                <div key={idx} className="py-3.5 text-sm text-slate-300 leading-relaxed">
                  {check}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bible' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-300">
                <FileText className="w-4 h-4" />
                <span>{activeAvatar.markdownAssetUrl}</span>
              </div>
              <button
                type="button"
                onClick={() => copyText('raw_md', activeAvatar.bibleMarkdown)}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-xs text-slate-300 hover:text-white bg-[#040B12]/85 border border-cyan-400/20 rounded-md cursor-pointer"
              >
                {copiedKey === 'raw_md' ? (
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
            <pre className="text-xs font-mono text-slate-300 bg-[#040B12]/85 border border-cyan-400/20 p-5 rounded-xl overflow-x-auto max-h-[540px] overflow-y-auto neural-scroll whitespace-pre-wrap leading-relaxed">
              {activeAvatar.bibleMarkdown}
            </pre>
          </div>
        )}

        {activeTab === 'matrix' && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-slate-100">
                Matriz Oficial Anti-Canibalização no Portfólio (Avatar 01 vs. Avatar 02)
              </h4>
              <p className="text-xs text-slate-400 mt-1">
                Separação cirúrgica de horário, luz, biometria, figurino, público e isca na API Deriv
                para capturar tanto volume de contas jovens quanto alto ticket LTV sem sobreposição.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-cyan-400/20 bg-[#040B12]/85">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-cyan-400/20 bg-[#071522]/90">
                    <th className="py-3 px-4 font-mono text-cyan-300 w-1/4">Dimensão</th>
                    <th className="py-3 px-4 font-semibold text-slate-100 w-[37.5%]">
                      Avatar 01: Lucas Quant (@lucasquant.api) · Canal 01
                    </th>
                    <th className="py-3 px-4 font-semibold text-slate-100 w-[37.5%]">
                      Avatar 02: Marcelo Ferraz (@marceloferraz.risco) · Canal 03
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {ANTI_CANNIBALIZATION_MATRIX.map((row) => (
                    <tr key={row.dimension} className="hover:bg-cyan-500/5 transition-colors">
                      <td className="py-3 px-4 font-mono text-cyan-200/90 align-top">
                        {row.dimension}
                      </td>
                      <td className="py-3 px-4 text-slate-300 leading-relaxed align-top">
                        {row.avatar01Lucas}
                      </td>
                      <td className="py-3 px-4 text-slate-200 leading-relaxed align-top">
                        {row.avatar02Marcelo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
