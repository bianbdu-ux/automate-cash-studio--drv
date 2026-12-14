# Esquadrão Multi-Agente, Orquestrador & Expert LangGraph

## 1. Orquestrador Mestre (`orchestrator_supervisor`)
- Recebe a meta de afiliação LTV da Deriv e divide o portfólio em 4 missões sem canibalização (2 canais **Com Expert IA** + 2 canais **100% Dark Faceless**) usando `Send()` paralelo no LangGraph.

## 2. Expert em LangGraph (`graph_topology_controller`)
- Modela o `StateGraph` tipado (`TypedDict`), injeta as `SKILL.md` apenas nos nós correspondentes, controla a bifurcação condicional `route_production_mode` e limita loops de revisão (`revision_count <= 2`) com persistência `MemorySaver`.

## 3. Agentes Especialistas (Workers)
1. **Radar de Arbitragem & Ângulos (`trend_arbitrage_scout`)**: Mapeia experimentos contrarianos e oportunidades 24/7 em Índices Sintéticos.
2. **Forjador de Expert com IA (`ai_expert_forge`)**: Cria persona sintética Leica 35mm, voz 150–155 WPM e regra 35/65.
3. **Diretor Dark 100% Faceless (`faceless_visual_forge`)**: Cria layouts de timelapse, autópsia gráfica e sound design tátil.
4. **Roteirista Algorítmico (`viral_hook_scriptwriter`)**: Escreve roteiros segundo a segundo (Hook 0–3s <= 14 palavras + Loop Zeigarnik aos 12s).
5. **Arquiteto de Funil Deriv API (`deriv_api_funnel_architect`)**: Conecta o vídeo a uma isca gratuita que exige criar conta e gerar `API Token` na Deriv.
6. **Gate Crítico Anti-Shadowban (`retention_compliance_critic`)**: Nó auditor condicional — reprova promessas financeiras proibidas e devolve ao roteirista se necessário antes de aprovar para `END`.
