import React, { useState } from 'react';
import { Check, Copy, Download, Play, RotateCcw } from 'lucide-react';
import {
  AGENTS_SQUAD,
  GRAPH_EDGES,
  GRAPH_NODES,
  LANGGRAPH_EXPERT_PROFILE,
  LANGGRAPH_PYTHON_CODE,
} from '../data/agentsAndGraphData';
import { AgentSpec, GraphNodeSpec } from '../types/studio';

interface LangGraphSectionProps {
  nodes?: GraphNodeSpec[];
  agents?: AgentSpec[];
  pythonCode?: string;
}

export const LangGraphSection: React.FC<LangGraphSectionProps> = ({
  nodes = GRAPH_NODES,
  agents = AGENTS_SQUAD,
  pythonCode = LANGGRAPH_PYTHON_CODE,
}) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('orchestrator_supervisor');
  const [activeTab, setActiveTab] = useState<'topology' | 'python'>('topology');
  const [copiedCode, setCopiedCode] = useState(false);
  const [simStep, setSimStep] = useState<number>(-1);
  const [isSimulating, setIsSimulating] = useState(false);

  const traversalOrder = [
    'start_node',
    'orchestrator_supervisor',
    'trend_arbitrage_scout',
    'ai_expert_forge',
    'faceless_visual_forge',
    'viral_hook_scriptwriter',
    'deriv_api_funnel_architect',
    'retention_compliance_critic',
    'end_node',
  ];

  const selectedNode: GraphNodeSpec =
    nodes.find((n) => n.id === selectedNodeId) || nodes[1] || GRAPH_NODES[1];

  const linkedAgent = selectedNode.agentId
    ? agents.find((a) => a.id === selectedNode.agentId)
    : undefined;

  const runTraversalSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(0);
    setSelectedNodeId(traversalOrder[0]);

    traversalOrder.forEach((nodeId, idx) => {
      if (idx === 0) return;
      setTimeout(() => {
        setSimStep(idx);
        setSelectedNodeId(nodeId);
        if (idx === traversalOrder.length - 1) {
          setIsSimulating(false);
        }
      }, idx * 650);
    });
  };

  const resetSimulation = () => {
    setSimStep(-1);
    setIsSimulating(false);
    setSelectedNodeId('orchestrator_supervisor');
  };

  const handleCopyPython = async () => {
    try {
      await navigator.clipboard.writeText(pythonCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const handleDownloadPython = () => {
    const blob = new Blob([pythonCode], { type: 'text/x-python;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'deriv_dark_channels_graph.py';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section id="langgraph" className="py-12 border-b border-slate-800/80">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs text-slate-400 mb-2">
            Etapa 03 · Engenharia de Estado, Nós &amp; Arestas Condicionais
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-50">
            03. Arquitetura LangGraph Amarrada (Grafo + Código Python Oficial)
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
            Projetado pelo <strong>{LANGGRAPH_EXPERT_PROFILE.name}</strong>: une o Orquestrador, o Fan-Out{' '}
            <code className="text-slate-200">Send()</code> para 4 canais simultâneos, a bifurcação condicional
            (Expert IA vs. Faceless) e o loop de auditoria Anti-Ban.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#121824] border border-slate-800/80 rounded-lg self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('topology')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'topology'
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            Topologia Visual dos Nós
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('python')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'python'
                ? 'bg-rose-600 text-white'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            Código Python StateGraph (.py)
          </button>
        </div>
      </div>

      {activeTab === 'topology' ? (
        <div className="space-y-8">
          {/* Canvas Interativo do Grafo LangGraph */}
          <div className="bg-[#121824] border border-slate-800/80 rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800/80">
              <div className="text-xs text-slate-400">
                Clique em qualquer nó do grafo para inspecionar mutação de estado, Skills acopladas e condição de roteamento.
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={runTraversalSimulation}
                  disabled={isSimulating}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  {isSimulating ? 'Executando Nós...' : 'Simular Execução do Grafo'}
                </button>
                {simStep >= 0 && (
                  <button
                    type="button"
                    onClick={resetSimulation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Resetar
                  </button>
                )}
              </div>
            </div>

            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 1430 420"
                className="w-full min-w-[980px] h-auto select-none"
                role="img"
                aria-label="Diagrama StateGraph do LangGraph para geração de canais dark Deriv"
              >
                <defs>
                  <marker
                    id="arrow-solid"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
                  </marker>
                  <marker
                    id="arrow-cond"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#F43F5E" />
                  </marker>
                </defs>

                {/* Arestas */}
                {GRAPH_EDGES.map((edge) => {
                  const fromNode = nodes.find((n) => n.id === edge.from);
                  const toNode = nodes.find((n) => n.id === edge.to);
                  if (!fromNode || !toNode) return null;

                  const isFeedbackLoop =
                    edge.from === 'retention_compliance_critic' &&
                    edge.to === 'viral_hook_scriptwriter';

                  let pathD = '';
                  let labelX = (fromNode.x + toNode.x) / 2;
                  let labelY = (fromNode.y + toNode.y) / 2 - 10;

                  if (isFeedbackLoop) {
                    pathD = `M ${fromNode.x} ${fromNode.y - 34} C ${fromNode.x} 28, ${toNode.x} 28, ${toNode.x} ${toNode.y - 34}`;
                    labelX = (fromNode.x + toNode.x) / 2;
                    labelY = 36;
                  } else {
                    const startX = fromNode.x + (fromNode.kind === 'entry' ? 42 : 76);
                    const endX = toNode.x - (toNode.kind === 'end' ? 42 : 76);
                    const midX = (startX + endX) / 2;
                    pathD = `M ${startX} ${fromNode.y} C ${midX} ${fromNode.y}, ${midX} ${toNode.y}, ${endX} ${toNode.y}`;
                    labelX = midX;
                    labelY = (fromNode.y + toNode.y) / 2 - 10;
                  }

                  return (
                    <g key={edge.id}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={edge.conditional ? '#F43F5E' : '#475569'}
                        strokeWidth={edge.conditional ? 1.8 : 1.5}
                        strokeDasharray={edge.conditional ? '5 4' : undefined}
                        markerEnd={edge.conditional ? 'url(#arrow-cond)' : 'url(#arrow-solid)'}
                      />
                      {edge.label && (
                        <text
                          x={labelX}
                          y={labelY}
                          textAnchor="middle"
                          className="fill-slate-400 text-[10px] font-mono"
                        >
                          {edge.label}
                        </text>
                      )}
                    </g>
                  );
                })}

                {/* Nós */}
                {nodes.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  const nodeSimIndex = traversalOrder.indexOf(node.id);
                  const isVisitedInSim = simStep >= 0 && nodeSimIndex <= simStep;
                  const isTerminal = node.kind === 'entry' || node.kind === 'end';
                  const width = isTerminal ? 84 : 152;
                  const height = isTerminal ? 52 : 66;

                  let strokeColor = '#334155';
                  if (isSelected) strokeColor = '#F43F5E';
                  else if (isVisitedInSim) strokeColor = '#10B981';

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.x - width / 2}, ${node.y - height / 2})`}
                      onClick={() => setSelectedNodeId(node.id)}
                      className="cursor-pointer"
                    >
                      <rect
                        width={width}
                        height={height}
                        rx={10}
                        fill={isSelected ? '#1E293B' : '#0B0F17'}
                        stroke={strokeColor}
                        strokeWidth={isSelected ? 2.2 : 1.3}
                      />
                      <text
                        x={width / 2}
                        y={isTerminal ? 24 : 26}
                        textAnchor="middle"
                        className="fill-slate-100 text-[11px] font-semibold"
                      >
                        {node.label}
                      </text>
                      <text
                        x={width / 2}
                        y={isTerminal ? 40 : 45}
                        textAnchor="middle"
                        className="fill-slate-400 text-[9.5px] font-mono"
                      >
                        {node.sublabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Inspetor do Nó Selecionado */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 mt-4 border-t border-slate-800/80">
              <div>
                <p className="text-xs text-slate-400 mb-1">Nó Inspecionado</p>
                <p className="text-sm font-semibold text-slate-100">{selectedNode.label}</p>
                <p className="text-xs font-mono text-rose-400 mt-0.5">{selectedNode.id}</p>
                {linkedAgent && (
                  <p className="text-xs text-slate-400 mt-2">
                    Agente Responsável: <span className="text-slate-200">{linkedAgent.name}</span>
                  </p>
                )}
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Mutação no TypedDict (State)</p>
                <p className="text-sm text-slate-200 leading-relaxed">{selectedNode.stateMutation}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">Regra de Transição / Aresta</p>
                <p className="text-sm text-slate-200 leading-relaxed">{selectedNode.routingLogic}</p>
              </div>
            </div>
          </div>

          {/* 4 Decisões de Engenharia do Expert em LangGraph */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LANGGRAPH_EXPERT_PROFILE.architecturalDecisions.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#121824] border border-slate-800/80 rounded-xl p-6"
              >
                <h3 className="text-base font-semibold text-slate-100 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Aba de Código Python LangGraph Pronto para Produção */
        <div className="bg-[#121824] border border-slate-800/80 rounded-xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800/80">
            <div>
              <h3 className="text-base font-semibold text-slate-100 font-mono">
                deriv_dark_channels_graph.py
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Implementação completa com StateGraph, Send() paralelo, conditional_edges, Pydantic AuditVerdict e MemorySaver.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPython}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Código Copiado
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copiar Python
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadPython}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Baixar .py
              </button>
            </div>
          </div>

          <pre className="text-xs font-mono text-slate-300 bg-[#0B0F17] p-5 rounded-lg overflow-x-auto max-h-[580px] overflow-y-auto leading-relaxed">
            {pythonCode}
          </pre>
        </div>
      )}
    </section>
  );
};
