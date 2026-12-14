import React, { useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Database,
  Download,
  LogIn,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  AgentSpec,
  AvatarVaultSpec,
  DarkChannelBlueprint,
  GraphNodeSpec,
  SkillSpec,
} from '../types/studio';
import {
  createNewSkillInDb,
  deleteRecordFromDb,
  updateAgentPromptInDb,
  updateAvatarInDb,
  updateChannelThesisInDb,
  updateSkillContentInDb,
  updateWorkspaceMetaInDb,
  WorkspaceMetaRecord,
} from '../services/projectDbService';

interface DatabaseExplorerSectionProps {
  user: User | null;
  authReady: boolean;
  isDbLoading: boolean;
  isSyncingSeed: boolean;
  workspace: WorkspaceMetaRecord | null;
  skills: SkillSpec[];
  agents: AgentSpec[];
  graphNodes: GraphNodeSpec[];
  channels: DarkChannelBlueprint[];
  avatars: AvatarVaultSpec[];
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onSeedDatabase: () => Promise<void>;
  onReloadDatabase: () => Promise<void>;
}

type DbTab =
  | 'avatars'
  | 'channels'
  | 'scripts'
  | 'skills'
  | 'agents'
  | 'graph_nodes'
  | 'workspace';

export const DatabaseExplorerSection: React.FC<DatabaseExplorerSectionProps> = ({
  user,
  authReady,
  isDbLoading,
  isSyncingSeed,
  workspace,
  skills,
  agents,
  graphNodes,
  channels,
  avatars,
  onSignIn,
  onSignOut,
  onSeedDatabase,
  onReloadDatabase,
}) => {
  const [activeTab, setActiveTab] = useState<DbTab>('avatars');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);

  // Edit states
  const [editingSkill, setEditingSkill] = useState<SkillSpec | null>(null);
  const [creatingSkill, setCreatingSkill] = useState(false);
  const [newSkillDraft, setNewSkillDraft] = useState({
    slug: 'nova-skill-viral',
    title: 'Nova Skill de Retenção',
    category: 'Skill Customizada',
    summary: 'Resumo operacional da nova skill.',
    markdownContent: '# Nova Skill\n\nDescreva os gatilhos validados aqui.',
  });

  const [editingAgent, setEditingAgent] = useState<AgentSpec | null>(null);
  const [editingChannel, setEditingChannel] = useState<{
    id: string;
    name: string;
    viralThesis: string;
    leadMagnetName: string;
    visualPrompt: string;
  } | null>(null);

  const [editingAvatar, setEditingAvatar] = useState<{
    id: string;
    stageName: string;
    archetype: string;
    promptLipSync9x16: string;
    bibleMarkdown: string;
  } | null>(null);

  const [wsDraft, setWsDraft] = useState<{
    projectName: string;
    affiliateGoal: string;
    pythonGraphCode: string;
  } | null>(null);

  const allScripts = useMemo(() => {
    return channels.flatMap((ch) =>
      ch.scripts.map((sc) => ({
        ...sc,
        channelId: ch.id,
        channelName: ch.name,
      }))
    );
  }, [channels]);

  const isSeededInCloud = Boolean(workspace?.isSeeded);

  const notify = (msg: string) => {
    setStatusNotice(msg);
    setTimeout(() => setStatusNotice(null), 3500);
  };

  const handleExportFullDatabaseJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      workspace,
      counts: {
        avatars: avatars.length,
        skills: skills.length,
        agents: agents.length,
        graphNodes: graphNodes.length,
        channels: channels.length,
        scripts: allScripts.length,
      },
      avatars,
      skills,
      agents,
      graphNodes,
      channels,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'deriv-dark-studio-database-snapshot.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSaveSkillEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill || !user) return;
    setIsSavingEdit(true);
    try {
      await updateSkillContentInDb(editingSkill.id, {
        title: editingSkill.title,
        summary: editingSkill.summary,
        markdownContent: editingSkill.markdownContent,
      });
      setEditingSkill(null);
      await onReloadDatabase();
      notify('Skill atualizada no banco de dados.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleCreateSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSavingEdit(true);
    try {
      await createNewSkillInDb(user.uid, newSkillDraft);
      setCreatingSkill(false);
      await onReloadDatabase();
      notify('Nova Skill gravada na coleção /skills.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleSaveAgentEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAgent || !user) return;
    setIsSavingEdit(true);
    try {
      await updateAgentPromptInDb(editingAgent.id, {
        name: editingAgent.name,
        summary: editingAgent.summary,
        systemPrompt: editingAgent.systemPrompt,
      });
      setEditingAgent(null);
      await onReloadDatabase();
      notify('Agente atualizado na coleção /agents.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleSaveChannelEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingChannel || !user) return;
    setIsSavingEdit(true);
    try {
      await updateChannelThesisInDb(editingChannel.id, {
        name: editingChannel.name,
        viralThesis: editingChannel.viralThesis,
        leadMagnetName: editingChannel.leadMagnetName,
        visualPrompt: editingChannel.visualPrompt,
      });
      setEditingChannel(null);
      await onReloadDatabase();
      notify('Canal atualizado na coleção /channels.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleSaveWorkspace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wsDraft || !user) return;
    setIsSavingEdit(true);
    try {
      await updateWorkspaceMetaInDb(user.uid, wsDraft);
      setWsDraft(null);
      await onReloadDatabase();
      notify('Metadados do projeto e código LangGraph salvos em /workspaces.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleSaveAvatarEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAvatar || !user) return;
    setIsSavingEdit(true);
    try {
      await updateAvatarInDb(editingAvatar.id, {
        stageName: editingAvatar.stageName,
        archetype: editingAvatar.archetype,
        promptLipSync9x16: editingAvatar.promptLipSync9x16,
        bibleMarkdown: editingAvatar.bibleMarkdown,
      });
      setEditingAvatar(null);
      await onReloadDatabase();
      notify('Avatar e Bíblia Forense atualizados na coleção /avatars.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleDeleteRecord = async (
    col: 'skills' | 'agents' | 'channels' | 'scripts' | 'avatars',
    docId: string
  ) => {
    if (!user) return;
    setIsSavingEdit(true);
    try {
      await deleteRecordFromDb(col, docId);
      await onReloadDatabase();
      notify(`Registro removido de /${col}.`);
    } finally {
      setIsSavingEdit(false);
    }
  };

  const q = searchQuery.trim().toLowerCase();

  return (
    <section id="banco" className="py-12 border-t border-slate-800/80">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs text-slate-400 mb-2">
            Etapa 05 · Persistência Estruturada em Nuvem (Firebase Firestore)
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            05. Banco de Dados Interno do Projeto
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
            Armazena e sincroniza todas as 7 tabelas do ecossistema (
            <code className="text-slate-200">avatars</code>,{' '}
            <code className="text-slate-200">channels</code>,{' '}
            <code className="text-slate-200">scripts</code>,{' '}
            <code className="text-slate-200">skills</code>,{' '}
            <code className="text-slate-200">agents</code>,{' '}
            <code className="text-slate-200">graph_nodes</code> e{' '}
            <code className="text-slate-200">workspaces</code>) com regras de segurança isoladas por conta.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <button
            type="button"
            onClick={handleExportFullDatabaseJson}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 bg-[#121824] border border-slate-700/80 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Exportar Snapshot (.json)
          </button>

          {authReady && user ? (
            <>
              <button
                type="button"
                onClick={onSeedDatabase}
                disabled={isSyncingSeed}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isSyncingSeed ? 'animate-spin' : ''}`} />
                {isSyncingSeed
                  ? 'Gravando no Banco...'
                  : isSeededInCloud
                  ? 'Ressincronizar Base Padrão'
                  : 'Popular Banco com Todo o Projeto'}
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white bg-[#121824] border border-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sair
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              disabled={!authReady}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              Entrar com Google para Ativar Banco
            </button>
          )}
        </div>
      </div>

      {statusNotice && (
        <div className="mb-6 px-4 py-2.5 rounded-lg bg-emerald-950/40 border border-emerald-800/60 text-xs text-emerald-300">
          {statusNotice}
        </div>
      )}

      {/* Estado 1: Usuário ainda não autenticado */}
      {!user ? (
        <div className="bg-[#121824] border border-slate-800/80 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Database className="w-4 h-4 text-rose-400" />
              <span>Firestore Provisionado · Aguardando Autenticação do Proprietário</span>
            </div>
            <h3 className="text-lg font-semibold text-slate-50">
              Conecte sua conta Google para gravar e editar todos os dados do projeto no Firestore
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              O banco já está configurado com 6 coleções seguras. Ao entrar e clicar em{' '}
              <strong className="text-slate-200">Popular Banco com Todo o Projeto</strong>, todas as
              4 Skills, 8 Agentes, 9 Nós do LangGraph, 4 Canais Dark e 12 Roteiros ficam salvos permanentemente —
              e todo novo canal ou roteiro gerado com IA será gravado automaticamente no seu banco.
            </p>
          </div>
          <button
            type="button"
            onClick={onSignIn}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Conectar Conta Google
          </button>
        </div>
      ) : isDbLoading ? (
        /* Estado 2: Loading Skeleton */
        <div className="bg-[#121824] border border-slate-800/80 rounded-xl p-6 space-y-3">
          <div className="h-5 w-48 bg-slate-800 rounded animate-pulse" />
          <div className="h-10 w-full bg-slate-800/60 rounded animate-pulse" />
          <div className="h-10 w-full bg-slate-800/60 rounded animate-pulse" />
          <div className="h-10 w-full bg-slate-800/60 rounded animate-pulse" />
        </div>
      ) : !isSeededInCloud ? (
        /* Estado 3: Autenticado, mas banco ainda vazio (aguardando seed explícito) */
        <div className="bg-[#121824] border border-slate-800/80 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs text-slate-400">
              Conectado como {user.email} · Banco pronto para inicialização
            </p>
            <h3 className="text-lg font-semibold text-slate-50">
              Seu banco Firestore está limpo — clique para gravar todos os 38 registros iniciais do projeto
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Esta ação grava em lote o Workspace, as 4 Skills (.md), os 8 Agentes, os 9 Nós do
              LangGraph, os 4 Canais Dark e os 12 Roteiros Virais nas coleções oficiais do banco.
            </p>
          </div>
          <button
            type="button"
            onClick={onSeedDatabase}
            disabled={isSyncingSeed}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Database className="w-4 h-4" />
            {isSyncingSeed ? 'Populando Coleções...' : 'Gravar Dados do Projeto Agora'}
          </button>
        </div>
      ) : (
        /* Estado 4: Explorador Completo do Banco Populado */
        <div className="bg-[#121824] border border-slate-800/80 rounded-xl p-6 sm:p-8 space-y-6">
          {/* Resumo Tabular das Coleções */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-800/80 text-xs text-slate-400 tabular-nums">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-emerald-400 font-medium">Banco Sincronizado</span>
              <span>·</span>
              <span>Proprietário: {user.email}</span>
              <span>·</span>
              <span>{avatars.length} avatar(es)</span>
              <span>·</span>
              <span>{channels.length} canais</span>
              <span>·</span>
              <span>{allScripts.length} roteiros</span>
              <span>·</span>
              <span>{skills.length} skills</span>
              <span>·</span>
              <span>{agents.length} agentes</span>
              <span>·</span>
              <span>{graphNodes.length} nós LangGraph</span>
            </div>
            <button
              type="button"
              onClick={onReloadDatabase}
              className="text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Recarregar do Firestore
            </button>
          </div>

          {/* Barra de Abas das Tabelas + Busca */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#0B0F17] rounded-lg">
              {(
                [
                  { id: 'avatars', label: `Avatares (${avatars.length})` },
                  { id: 'channels', label: `Canais (${channels.length})` },
                  { id: 'scripts', label: `Roteiros (${allScripts.length})` },
                  { id: 'skills', label: `Skills (${skills.length})` },
                  { id: 'agents', label: `Agentes (${agents.length})` },
                  { id: 'graph_nodes', label: `Nós Grafo (${graphNodes.length})` },
                  { id: 'workspace', label: 'Workspace & Python' },
                ] as { id: DbTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-rose-600 text-white'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab !== 'workspace' && (
              <div className="relative w-full lg:w-72">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filtrar registros na coleção..."
                  className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-rose-500"
                />
              </div>
            )}
          </div>

          {/* Tabela 0: /avatars */}
          {activeTab === 'avatars' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2.5 pr-4 font-medium">#</th>
                    <th className="py-2.5 px-4 font-medium">Fotos 9:16</th>
                    <th className="py-2.5 px-4 font-medium">Avatar &amp; Handle</th>
                    <th className="py-2.5 px-4 font-medium">Arquétipo</th>
                    <th className="py-2.5 px-4 font-medium">Voz ElevenLabs</th>
                    <th className="py-2.5 pl-4 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {avatars
                    .filter(
                      (av) =>
                        !q ||
                        av.stageName.toLowerCase().includes(q) ||
                        av.handle.toLowerCase().includes(q) ||
                        av.archetype.toLowerCase().includes(q)
                    )
                    .map((av) => (
                      <tr key={av.id} className="hover:bg-slate-800/30">
                        <td className="py-3 pr-4 font-mono text-slate-400 tabular-nums">
                          {av.avatarNumber}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1.5">
                            <img
                              src={av.frontalKeyframeUrl}
                              alt={av.stageName}
                              referrerPolicy="no-referrer"
                              className="w-8 h-12 object-cover object-top rounded border border-slate-700"
                            />
                            <img
                              src={av.candidLifestyleUrl}
                              alt={av.stageName}
                              referrerPolicy="no-referrer"
                              className="w-8 h-12 object-cover object-top rounded border border-slate-700"
                            />
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-100">{av.stageName}</div>
                          <div className="font-mono text-rose-400">{av.handle}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-300 max-w-xs truncate">
                          {av.archetype}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {av.voiceSpec.model}
                        </td>
                        <td className="py-3 pl-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingAvatar({
                                id: av.id,
                                stageName: av.stageName,
                                archetype: av.archetype,
                                promptLipSync9x16: av.masterPrompts.lipSync9x16,
                                bibleMarkdown: av.bibleMarkdown,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            Editar Bíblia (.md)
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tabela 1: /channels */}
          {activeTab === 'channels' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2.5 pr-4 font-medium">#</th>
                    <th className="py-2.5 px-4 font-medium">Canal &amp; Handle</th>
                    <th className="py-2.5 px-4 font-medium">Modalidade</th>
                    <th className="py-2.5 px-4 font-medium">Isca API Deriv (LTV)</th>
                    <th className="py-2.5 px-4 font-medium text-right">Roteiros</th>
                    <th className="py-2.5 pl-4 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {channels
                    .filter(
                      (c) =>
                        !q ||
                        c.name.toLowerCase().includes(q) ||
                        c.handle.toLowerCase().includes(q) ||
                        c.viralThesis.toLowerCase().includes(q)
                    )
                    .map((ch) => (
                      <tr key={ch.id} className="hover:bg-slate-800/30">
                        <td className="py-3 pr-4 font-mono text-slate-400 tabular-nums">
                          {ch.numberLabel}
                        </td>
                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-100">{ch.name}</div>
                          <div className="font-mono text-slate-400">{ch.handle}</div>
                        </td>
                        <td className="py-3 px-4 text-slate-300">{ch.modeLabel}</td>
                        <td className="py-3 px-4 text-slate-300 max-w-xs truncate">
                          {ch.derivApiFunnel.leadMagnetName}
                        </td>
                        <td className="py-3 px-4 text-right font-mono text-slate-200 tabular-nums">
                          {ch.scripts.length}
                        </td>
                        <td className="py-3 pl-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingChannel({
                                id: ch.id,
                                name: ch.name,
                                viralThesis: ch.viralThesis,
                                leadMagnetName: ch.derivApiFunnel.leadMagnetName,
                                visualPrompt: ch.personaOrVisualIdentity.visualPrompt,
                              })
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded mr-1 cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteRecord('channels', ch.id)}
                            disabled={isSavingEdit}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-rose-400 hover:bg-rose-950/40 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tabela 2: /scripts */}
          {activeTab === 'scripts' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2.5 pr-4 font-medium">Canal</th>
                    <th className="py-2.5 px-4 font-medium">Título do Roteiro</th>
                    <th className="py-2.5 px-4 font-medium">Gancho 0–3s</th>
                    <th className="py-2.5 px-4 font-medium">Duração</th>
                    <th className="py-2.5 pl-4 font-medium text-right">Remover</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {allScripts
                    .filter(
                      (s) =>
                        !q ||
                        s.title.toLowerCase().includes(q) ||
                        s.channelName.toLowerCase().includes(q) ||
                        s.hook0to3s.toLowerCase().includes(q)
                    )
                    .map((sc) => (
                      <tr key={sc.id} className="hover:bg-slate-800/30">
                        <td className="py-3 pr-4 text-slate-300 whitespace-nowrap">
                          {sc.channelName}
                        </td>
                        <td className="py-3 px-4 font-semibold text-slate-100">{sc.title}</td>
                        <td className="py-3 px-4 text-slate-300 max-w-md truncate">
                          {sc.hook0to3s}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-400 whitespace-nowrap tabular-nums">
                          {sc.duration}
                        </td>
                        <td className="py-3 pl-4 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteRecord('scripts', sc.id)}
                            disabled={isSavingEdit}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-rose-400 hover:bg-rose-950/40 rounded cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tabela 3: /skills */}
          {activeTab === 'skills' && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setCreatingSkill(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Nova Skill no Banco
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-400">
                      <th className="py-2.5 pr-4 font-medium">Slug</th>
                      <th className="py-2.5 px-4 font-medium">Título</th>
                      <th className="py-2.5 px-4 font-medium">Caminho</th>
                      <th className="py-2.5 pl-4 font-medium text-right">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {skills
                      .filter(
                        (s) =>
                          !q ||
                          s.slug.toLowerCase().includes(q) ||
                          s.title.toLowerCase().includes(q)
                      )
                      .map((sk) => (
                        <tr key={sk.id} className="hover:bg-slate-800/30">
                          <td className="py-3 pr-4 font-mono text-rose-400">{sk.slug}</td>
                          <td className="py-3 px-4 font-semibold text-slate-100">{sk.title}</td>
                          <td className="py-3 px-4 font-mono text-slate-400">{sk.filePath}</td>
                          <td className="py-3 pl-4 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setEditingSkill(sk)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded mr-1 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              Editar SKILL.md
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteRecord('skills', sk.id)}
                              disabled={isSavingEdit}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-rose-400 hover:bg-rose-950/40 rounded cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tabela 4: /agents */}
          {activeTab === 'agents' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2.5 pr-4 font-medium">Agente</th>
                    <th className="py-2.5 px-4 font-medium">Nó LangGraph</th>
                    <th className="py-2.5 px-4 font-medium">Camada</th>
                    <th className="py-2.5 pl-4 font-medium text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {agents
                    .filter(
                      (a) =>
                        !q ||
                        a.name.toLowerCase().includes(q) ||
                        a.nodeId.toLowerCase().includes(q)
                    )
                    .map((ag) => (
                      <tr key={ag.id} className="hover:bg-slate-800/30">
                        <td className="py-3 pr-4">
                          <div className="font-semibold text-slate-100">{ag.name}</div>
                          <div className="text-slate-400">{ag.roleTitle}</div>
                        </td>
                        <td className="py-3 px-4 font-mono text-emerald-400">{ag.nodeId}</td>
                        <td className="py-3 px-4 text-slate-300">{ag.category}</td>
                        <td className="py-3 pl-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => setEditingAgent(ag)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-slate-300 hover:text-white hover:bg-slate-800 rounded cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            Editar System Prompt
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tabela 5: /graph_nodes */}
          {activeTab === 'graph_nodes' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400">
                    <th className="py-2.5 pr-4 font-medium">Node Key</th>
                    <th className="py-2.5 px-4 font-medium">Label</th>
                    <th className="py-2.5 px-4 font-medium">Mutação de Estado</th>
                    <th className="py-2.5 pl-4 font-medium">Regra de Roteamento</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {graphNodes
                    .filter(
                      (n) =>
                        !q ||
                        n.id.toLowerCase().includes(q) ||
                        n.label.toLowerCase().includes(q)
                    )
                    .map((nd) => (
                      <tr key={nd.id} className="hover:bg-slate-800/30">
                        <td className="py-3 pr-4 font-mono text-rose-400">{nd.id}</td>
                        <td className="py-3 px-4 font-semibold text-slate-100">{nd.label}</td>
                        <td className="py-3 px-4 text-slate-300">{nd.stateMutation}</td>
                        <td className="py-3 pl-4 text-slate-400">{nd.routingLogic}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tabela 6: /workspaces/{uid} */}
          {activeTab === 'workspace' && workspace && (
            <form
              onSubmit={handleSaveWorkspace}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Nome do Projeto</label>
                  <input
                    type="text"
                    value={wsDraft ? wsDraft.projectName : workspace.projectName}
                    onChange={(e) =>
                      setWsDraft({
                        projectName: e.target.value,
                        affiliateGoal: wsDraft ? wsDraft.affiliateGoal : workspace.affiliateGoal,
                        pythonGraphCode: wsDraft
                          ? wsDraft.pythonGraphCode
                          : workspace.pythonGraphCode,
                      })
                    }
                    className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    Meta Estratégica de Afiliação Deriv
                  </label>
                  <input
                    type="text"
                    value={wsDraft ? wsDraft.affiliateGoal : workspace.affiliateGoal}
                    onChange={(e) =>
                      setWsDraft({
                        projectName: wsDraft ? wsDraft.projectName : workspace.projectName,
                        affiliateGoal: e.target.value,
                        pythonGraphCode: wsDraft
                          ? wsDraft.pythonGraphCode
                          : workspace.pythonGraphCode,
                      })
                    }
                    className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Código Python StateGraph Persistido no Banco (deriv_dark_channels_graph.py)
                </label>
                <textarea
                  rows={10}
                  value={wsDraft ? wsDraft.pythonGraphCode : workspace.pythonGraphCode}
                  onChange={(e) =>
                    setWsDraft({
                      projectName: wsDraft ? wsDraft.projectName : workspace.projectName,
                      affiliateGoal: wsDraft ? wsDraft.affiliateGoal : workspace.affiliateGoal,
                      pythonGraphCode: e.target.value,
                    })
                  }
                  className="w-full font-mono text-xs bg-[#0B0F17] border border-slate-800 rounded-lg p-4 text-slate-200 focus:outline-none focus:border-rose-500"
                />
              </div>

              {wsDraft && (
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setWsDraft(null)}
                    className="px-4 py-2 text-xs text-slate-400 hover:text-white cursor-pointer"
                  >
                    Descartar
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingEdit}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Salvar no Firestore
                  </button>
                </div>
              )}
            </form>
          )}
        </div>
      )}

      {/* Modal de Edição de Skill */}
      {editingSkill && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveSkillEdit}
            className="bg-[#121824] border border-slate-700 rounded-xl w-full max-w-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-semibold text-slate-50">
                Editar Skill no Firestore · {editingSkill.slug}
              </h3>
              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Título</label>
              <input
                type="text"
                value={editingSkill.title}
                onChange={(e) => setEditingSkill({ ...editingSkill, title: e.target.value })}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Resumo</label>
              <textarea
                rows={2}
                value={editingSkill.summary}
                onChange={(e) => setEditingSkill({ ...editingSkill, summary: e.target.value })}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Conteúdo SKILL.md</label>
              <textarea
                rows={10}
                value={editingSkill.markdownContent}
                onChange={(e) =>
                  setEditingSkill({ ...editingSkill, markdownContent: e.target.value })
                }
                required
                className="w-full font-mono text-xs bg-[#0B0F17] border border-slate-800 rounded-lg p-3 text-slate-200"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                className="px-4 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSavingEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Salvar Alterações
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Criação de Nova Skill */}
      {creatingSkill && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form
            onSubmit={handleCreateSkill}
            className="bg-[#121824] border border-slate-700 rounded-xl w-full max-w-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-semibold text-slate-50">
                Adicionar Nova Skill ao Banco (/skills)
              </h3>
              <button
                type="button"
                onClick={() => setCreatingSkill(false)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-400 mb-1">Slug (identificador)</label>
                <input
                  type="text"
                  value={newSkillDraft.slug}
                  onChange={(e) => setNewSkillDraft({ ...newSkillDraft, slug: e.target.value })}
                  required
                  className="w-full font-mono bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1">Categoria</label>
                <input
                  type="text"
                  value={newSkillDraft.category}
                  onChange={(e) =>
                    setNewSkillDraft({ ...newSkillDraft, category: e.target.value })
                  }
                  required
                  className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Título da Skill</label>
              <input
                type="text"
                value={newSkillDraft.title}
                onChange={(e) => setNewSkillDraft({ ...newSkillDraft, title: e.target.value })}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Resumo</label>
              <input
                type="text"
                value={newSkillDraft.summary}
                onChange={(e) => setNewSkillDraft({ ...newSkillDraft, summary: e.target.value })}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Conteúdo SKILL.md</label>
              <textarea
                rows={8}
                value={newSkillDraft.markdownContent}
                onChange={(e) =>
                  setNewSkillDraft({ ...newSkillDraft, markdownContent: e.target.value })
                }
                required
                className="w-full font-mono text-xs bg-[#0B0F17] border border-slate-800 rounded-lg p-3 text-slate-200"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreatingSkill(false)}
                className="px-4 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSavingEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Criar Registro
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Edição de Agente */}
      {editingAgent && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveAgentEdit}
            className="bg-[#121824] border border-slate-700 rounded-xl w-full max-w-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-semibold text-slate-50">
                Editar Agente · {editingAgent.nodeId}
              </h3>
              <button
                type="button"
                onClick={() => setEditingAgent(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Nome do Agente</label>
              <input
                type="text"
                value={editingAgent.name}
                onChange={(e) => setEditingAgent({ ...editingAgent, name: e.target.value })}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Resumo Operacional</label>
              <textarea
                rows={2}
                value={editingAgent.summary}
                onChange={(e) => setEditingAgent({ ...editingAgent, summary: e.target.value })}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">System Prompt</label>
              <textarea
                rows={7}
                value={editingAgent.systemPrompt}
                onChange={(e) =>
                  setEditingAgent({ ...editingAgent, systemPrompt: e.target.value })
                }
                required
                className="w-full font-mono text-xs bg-[#0B0F17] border border-slate-800 rounded-lg p-3 text-slate-200"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingAgent(null)}
                className="px-4 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSavingEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Salvar no Banco
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Edição de Canal */}
      {editingChannel && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveChannelEdit}
            className="bg-[#121824] border border-slate-700 rounded-xl w-full max-w-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-semibold text-slate-50">
                Editar Canal no Banco (/channels)
              </h3>
              <button
                type="button"
                onClick={() => setEditingChannel(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Nome do Canal</label>
              <input
                type="text"
                value={editingChannel.name}
                onChange={(e) => setEditingChannel({ ...editingChannel, name: e.target.value })}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Tese Central de Viralização</label>
              <textarea
                rows={2}
                value={editingChannel.viralThesis}
                onChange={(e) =>
                  setEditingChannel({ ...editingChannel, viralThesis: e.target.value })
                }
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Isca Técnica Conectada à API Deriv
              </label>
              <input
                type="text"
                value={editingChannel.leadMagnetName}
                onChange={(e) =>
                  setEditingChannel({ ...editingChannel, leadMagnetName: e.target.value })
                }
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Prompt Visual IA</label>
              <textarea
                rows={3}
                value={editingChannel.visualPrompt}
                onChange={(e) =>
                  setEditingChannel({ ...editingChannel, visualPrompt: e.target.value })
                }
                required
                className="w-full font-mono text-xs bg-[#0B0F17] border border-slate-800 rounded-lg p-3 text-slate-200"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingChannel(null)}
                className="px-4 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSavingEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Salvar no Banco
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal de Edição de Avatar Forense */}
      {editingAvatar && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveAvatarEdit}
            className="bg-[#121824] border border-slate-700 rounded-xl w-full max-w-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <h3 className="text-base font-semibold text-slate-50">
                Editar Avatar Forense no Banco (/avatars)
              </h3>
              <button
                type="button"
                onClick={() => setEditingAvatar(null)}
                className="text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Nome Artístico / Persona</label>
              <input
                type="text"
                value={editingAvatar.stageName}
                onChange={(e) =>
                  setEditingAvatar({ ...editingAvatar, stageName: e.target.value })
                }
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Matriz Arquetípica</label>
              <input
                type="text"
                value={editingAvatar.archetype}
                onChange={(e) =>
                  setEditingAvatar({ ...editingAvatar, archetype: e.target.value })
                }
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-100"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Prompt Mestre Keyframe Frontal 9:16
              </label>
              <textarea
                rows={3}
                value={editingAvatar.promptLipSync9x16}
                onChange={(e) =>
                  setEditingAvatar({ ...editingAvatar, promptLipSync9x16: e.target.value })
                }
                required
                className="w-full font-mono text-xs bg-[#0B0F17] border border-slate-800 rounded-lg p-3 text-slate-200"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">
                Bíblia Forense Integral (.md)
              </label>
              <textarea
                rows={8}
                value={editingAvatar.bibleMarkdown}
                onChange={(e) =>
                  setEditingAvatar({ ...editingAvatar, bibleMarkdown: e.target.value })
                }
                required
                className="w-full font-mono text-xs bg-[#0B0F17] border border-slate-800 rounded-lg p-3 text-slate-200"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingAvatar(null)}
                className="px-4 py-2 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={isSavingEdit}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Salvar Avatar no Firestore
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
