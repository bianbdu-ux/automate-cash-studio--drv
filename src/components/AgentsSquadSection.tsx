import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { AgentSpec, SkillSpec } from '../types/studio';

interface AgentsSquadSectionProps {
  agents: AgentSpec[];
  skills: SkillSpec[];
}

export const AgentsSquadSection: React.FC<AgentsSquadSectionProps> = ({ agents, skills }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeAgentId, setActiveAgentId] = useState<string>(agents[0].id);
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  const filteredAgents =
    selectedCategory === 'all'
      ? agents
      : agents.filter((a) => a.category === selectedCategory);

  const activeAgent =
    agents.find((a) => a.id === activeAgentId) || filteredAgents[0] || agents[0];

  const handleCopyPrompt = async (agent: AgentSpec) => {
    try {
      await navigator.clipboard.writeText(agent.systemPrompt);
      setCopiedPromptId(agent.id);
      setTimeout(() => setCopiedPromptId(null), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const getCategoryLabel = (cat: AgentSpec['category']) => {
    switch (cat) {
      case 'orchestrator':
        return 'Orquestrador Mestre';
      case 'langgraph_expert':
        return 'Expert em LangGraph';
      case 'critic':
        return 'Auditor & Gate Condicional';
      default:
        return 'Agente Especialista';
    }
  };

  return (
    <section id="agentes" className="py-12 border-b border-slate-800/80">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs text-slate-400 mb-2">
            Etapa 02 · Esquadrão Multi-Agente &amp; Supervisor
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            02. Orquestrador, Expert LangGraph &amp; Agentes Especialistas
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
            Cada agente possui responsabilidade única, lê chaves estritas do estado global, carrega apenas as{' '}
            <code className="text-slate-200">SKILL.md</code> necessárias e devolve artefatos auditáveis para o próximo nó.
          </p>
        </div>

        {/* Filtro funcional de camada */}
        <div className="flex items-center gap-1 p-1 bg-[#121824] border border-slate-800/80 rounded-lg self-start lg:self-auto">
          {[
            { id: 'all', label: 'Todos (8)' },
            { id: 'orchestrator', label: 'Orquestrador' },
            { id: 'langgraph_expert', label: 'Expert LangGraph' },
            { id: 'specialist', label: 'Especialistas' },
            { id: 'critic', label: 'Gate Anti-Ban' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setSelectedCategory(tab.id);
                const firstMatch =
                  tab.id === 'all' ? agents[0] : agents.find((a) => a.category === tab.id);
                if (firstMatch) setActiveAgentId(firstMatch.id);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === tab.id
                  ? 'bg-slate-800 text-slate-50'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Lista de Agentes (Tabela densa limpa) */}
        <div className="lg:col-span-5 bg-[#121824] border border-slate-800/80 rounded-xl divide-y divide-slate-800/80">
          {filteredAgents.map((agent, index) => {
            const isSelected = agent.id === activeAgent.id;
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => setActiveAgentId(agent.id)}
                className={`w-full text-left px-5 py-4 transition-colors cursor-pointer ${
                  isSelected ? 'bg-slate-800/60' : 'hover:bg-slate-800/30'
                }`}
              >
                <div className="flex items-center justify-between gap-3 text-xs text-slate-400 mb-1">
                  <span>
                    0{index + 1} · {getCategoryLabel(agent.category)}
                  </span>
                  <span className="font-mono text-slate-400">{agent.nodeId}</span>
                </div>
                <div className="text-sm font-semibold text-slate-100">{agent.name}</div>
                <div className="text-xs text-slate-400 mt-0.5">{agent.roleTitle}</div>
              </button>
            );
          })}
        </div>

        {/* Detalhe Técnico do Agente Selecionado */}
        <div className="lg:col-span-7 bg-[#121824] border border-slate-800/80 rounded-xl p-6 sm:p-8 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-2">
              <span>{getCategoryLabel(activeAgent.category)}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-rose-400">node: {activeAgent.nodeId}</span>
            </div>
            <h3 className="text-xl font-semibold text-slate-50">{activeAgent.name}</h3>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">{activeAgent.summary}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-800/80">
            <div>
              <h4 className="text-xs font-semibold text-slate-300 mb-2">
                Lê do Estado (State Input)
              </h4>
              <p className="text-xs font-mono text-slate-400 leading-relaxed">
                {activeAgent.readsFromState.join(' · ')}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-slate-300 mb-2">
                Grava no Estado (State Mutation)
              </h4>
              <p className="text-xs font-mono text-emerald-400 leading-relaxed">
                {activeAgent.writesToState.join(' · ')}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-800/80">
            <h4 className="text-xs font-semibold text-slate-300 mb-2">
              Skills Acopladas a este Nó
            </h4>
            <div className="text-xs text-slate-300">
              {activeAgent.attachedSkillIds
                .map((sid) => skills.find((s) => s.id === sid)?.slug || sid)
                .join('  /  ')}
            </div>
          </div>

          <div className="pt-5 border-t border-slate-800/80">
            <h4 className="text-sm font-semibold text-slate-100 mb-3">
              Diretrizes Operacionais Obrigatórias
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              {activeAgent.operationalRules.map((rule, idx) => (
                <li key={idx} className="leading-relaxed">
                  · {rule}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-5 border-t border-slate-800/80">
            <div className="flex items-center justify-between gap-4 mb-2">
              <h4 className="text-xs font-semibold text-slate-300">
                System Prompt Base do Agente
              </h4>
              <button
                type="button"
                onClick={() => handleCopyPrompt(activeAgent)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedPromptId === activeAgent.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Prompt Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Prompt
                  </>
                )}
              </button>
            </div>
            <pre className="text-xs font-mono text-slate-300 bg-[#0B0F17] p-4 rounded-lg whitespace-pre-wrap leading-relaxed">
              {activeAgent.systemPrompt}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
