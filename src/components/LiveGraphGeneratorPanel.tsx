import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { ChannelMode, DarkChannelBlueprint, NodeExecutionLog } from '../types/studio';

interface LiveGraphGeneratorPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onChannelCreated: (channel: DarkChannelBlueprint) => void;
}

export const LiveGraphGeneratorPanel: React.FC<LiveGraphGeneratorPanelProps> = ({
  isOpen,
  onClose,
  onChannelCreated,
}) => {
  const [mode, setMode] = useState<ChannelMode>('expert_ia');
  const [customAngle, setCustomAngle] = useState(
    'Bots de proteção contra overtrading noturno conectados via API WebSocket em Índices Sintéticos 24/7'
  );
  const [targetPlatform, setTargetPlatform] = useState('TikTok, YouTube Shorts & YouTube Longo');
  const [derivFocus, setDerivFocus] = useState(
    'API Token Oficial Deriv + Templates Deriv Bot XML + Volatility 75'
  );
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [traceLogs, setTraceLogs] = useState<NodeExecutionLog[]>([]);

  if (!isOpen) return null;

  const handleRunGraph = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isRunning) return;
    setIsRunning(true);
    setError(null);
    setTraceLogs([]);

    try {
      const response = await fetch('/api/langgraph/generate-channel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          customAngle,
          targetPlatform,
          derivFocus,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Erro ao executar pipeline LangGraph.');
      }

      setTraceLogs(data.executionTrace || []);
      onChannelCreated(data.channel);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : 'Falha ao conectar com o motor LangGraph no servidor.'
      );
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#121824] border border-slate-700/80 rounded-xl w-full max-w-2xl p-6 sm:p-8 my-8">
        <div className="flex items-start justify-between gap-4 pb-4 mb-6 border-b border-slate-800">
          <div>
            <p className="text-xs text-slate-400 mb-1">
              Execução Real no Servidor · Orquestrador + Skills + Gate Anti-Ban
            </p>
            <h3 className="text-xl font-semibold text-slate-50">
              Executar Grafo LangGraph para Gerar Novo Canal Dark
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleRunGraph} className="space-y-5">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              Rota Condicional do Grafo (route_production_mode)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMode('expert_ia')}
                className={`px-4 py-3 text-left rounded-lg border text-xs transition-colors cursor-pointer ${
                  mode === 'expert_ia'
                    ? 'border-rose-500 bg-rose-950/20 text-slate-100'
                    : 'border-slate-800 bg-[#0B0F17] text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="font-semibold block text-sm mb-0.5">Com Expert de IA</span>
                Persona sintética realista Leica 35mm + voz clonada
              </button>
              <button
                type="button"
                onClick={() => setMode('faceless_dark')}
                className={`px-4 py-3 text-left rounded-lg border text-xs transition-colors cursor-pointer ${
                  mode === 'faceless_dark'
                    ? 'border-rose-500 bg-rose-950/20 text-slate-100'
                    : 'border-slate-800 bg-[#0B0F17] text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className="font-semibold block text-sm mb-0.5">
                  Sem Expert · 100% Dark Faceless
                </span>
                Timelapses de dados, tela técnica e storytelling forense
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Tese / Sub-nicho de Trading para Explorar
            </label>
            <textarea
              rows={2}
              value={customAngle}
              onChange={(e) => setCustomAngle(e.target.value)}
              required
              className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Plataformas Alvo
              </label>
              <input
                type="text"
                value={targetPlatform}
                onChange={(e) => setTargetPlatform(e.target.value)}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Âncora de LTV na Deriv API
              </label>
              <input
                type="text"
                value={derivFocus}
                onChange={(e) => setDerivFocus(e.target.value)}
                required
                className="w-full bg-[#0B0F17] border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-slate-100 focus:outline-none focus:border-rose-500"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400 bg-rose-950/30 px-4 py-2.5 rounded-lg">
              {error}
            </p>
          )}

          {traceLogs.length > 0 && (
            <div className="bg-[#0B0F17] rounded-lg p-4 space-y-2 max-h-48 overflow-y-auto">
              <p className="text-xs font-mono text-emerald-400">
                Canal gerado e adicionado à lista! Trace dos nós executados:
              </p>
              {traceLogs.map((log, idx) => (
                <div key={idx} className="text-xs text-slate-300">
                  <span className="font-mono text-slate-400">{log.nodeId}:</span> {log.outputSummary}
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fechar
            </button>
            <button
              type="submit"
              disabled={isRunning}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 disabled:opacity-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              {isRunning ? 'Executando Nós do LangGraph...' : 'Gerar Canal Completo'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
