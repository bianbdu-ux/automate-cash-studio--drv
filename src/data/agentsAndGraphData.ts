import { AgentSpec, GraphEdgeSpec, GraphNodeSpec } from '../types/studio';

export const LANGGRAPH_EXPERT_PROFILE = {
  name: 'Arquiteto-Chefe LangGraph (Systems Graph Expert)',
  role: 'Especialista em StateGraph, Roteamento Condicional, Fan-Out Paralelo (Send API) e Persistência com Checkpointer',
  architecturalDecisions: [
    {
      title: '01. Estado Tipado Único (DarkChannelGraphState)',
      detail:
        'Em vez de agentes conversando em texto solto (que perde contexto e alucina), cada nó lê e grava chaves estritas num TypedDict compartilhado com redutores Annotated[list, operator.add].'
    },
    {
      title: '02. Roteamento Condicional Duplo (Expert IA vs. Faceless Dark)',
      detail:
        'Uma aresta condicional (route_production_mode) bifurca o grafo após a descoberta de ângulo: canais com rosto vão para o nó ai_expert_forge e canais sem rosto vão para faceless_visual_forge.'
    },
    {
      title: '03. Gate Crítico com Loop de Auto-Correção (Anti-Ban & Retenção)',
      detail:
        'O nó retention_compliance_critic audita se o Hook de 3s atinge o padrão da Skill e se há termos de risco de shadowban. Se reprovar, a conditional_edge devolve automaticamente ao roteirista com feedback cirúrgico (máx. 2 iterações).'
    },
    {
      title: '04. Fan-Out Paralelo via Send() para Lotes de 4 Canais',
      detail:
        'O Orquestrador dispara 4 sub-execuções paralelas isoladas usando a primitiva Send() do LangGraph para gerar simultaneamente um portfólio balanceado (2 canais Com Expert IA + 2 canais 100% Faceless Dark).'
    }
  ]
};

export const AGENTS_SQUAD: AgentSpec[] = [
  {
    id: 'agent-orchestrator',
    name: 'Orquestrador Mestre (Supervisor)',
    roleTitle: 'Coordenação Global de Portfólio & Alocação de Sub-Nichos',
    nodeId: 'orchestrator_supervisor',
    category: 'orchestrator',
    attachedSkillIds: ['skill-viral-dark-engine', 'skill-deriv-api-ltv'],
    readsFromState: ['affiliate_goal', 'portfolio_size', 'target_platforms'],
    writesToState: ['channel_missions', 'selected_mode', 'deriv_market_allocation'],
    summary:
      'Recebe a meta de afiliação LTV da Deriv e distribui ângulos complementares (sem canibalização de público) entre canais com Expert IA e canais 100% Dark Faceless.',
    operationalRules: [
      'Garantir equilíbrio estratégico: canais com Expert IA geram confiança rápida e autoridade técnica; canais Faceless escalam volume e tradução multilíngue.',
      'Proibir que dois canais do portfólio disputem exatamente a mesma isca de API ou o mesmo formato visual.',
      'Injetar o contexto da API Oficial da Deriv (WebSocket v3, DBot XML, Índices Sintéticos 24/7) como espinha dorsal de monetização.'
    ],
    systemPrompt: `Você é o Orquestrador Mestre do ecossistema Deriv Dark Studio. Sua função é decompor a meta de aquisição orgânica de alto LTV em missões independentes de canais dark para TikTok e YouTube. Para cada canal, defina: sub-nicho de trading, modalidade (expert_ia ou faceless_dark), ativo foco na Deriv e tese contrariana central.`
  },
  {
    id: 'agent-langgraph-architect',
    name: 'Expert em LangGraph (Graph & State Engineer)',
    roleTitle: 'Engenharia de Grafos, Nós, Redutores de Estado e Arestas Condicionais',
    nodeId: 'graph_topology_controller',
    category: 'langgraph_expert',
    attachedSkillIds: ['skill-viral-dark-engine', 'skill-deriv-api-ltv', 'skill-ai-expert-forge', 'skill-faceless-quant-visuals'],
    readsFromState: ['schema_contract', 'node_execution_trace', 'revision_count'],
    writesToState: ['compiled_state_graph', 'checkpoint_thread_id', 'routing_decision'],
    summary:
      'Amarra todas as Skills e Agentes dentro de uma máquina de estados determinística em LangGraph, garantindo tipagem rigorosa, execução paralela via Send() e loops seguros de revisão.',
    operationalRules: [
      'Injetar apenas a SKILL.md relevante no contexto de cada nó para economizar tokens e maximizar precisão.',
      'Controlar o contador revision_count <= 2 no loop condicional do Critic Gate para evitar ciclos infinitos.',
      'Persistir checkpoints por thread_id com MemorySaver/PostgresSaver permitindo retomar e expandir canais existentes.'
    ],
    systemPrompt: `Você é o Arquiteto Principal de Sistemas LangGraph. Modele fluxos multi-agentes usando StateGraph, TypedDict com redutores explícitos, conditional_edges determinísticas e fan-out via Send API.`
  },
  {
    id: 'agent-trend-scout',
    name: 'Agente Radar de Arbitragem & Ângulos',
    roleTitle: 'Mapeamento de Padrões Virais em Trading, Quant & Automação',
    nodeId: 'trend_arbitrage_scout',
    category: 'specialist',
    attachedSkillIds: ['skill-viral-dark-engine'],
    readsFromState: ['channel_missions', 'deriv_market_allocation'],
    writesToState: ['viral_angle_matrix', 'contrarian_belief_target'],
    summary:
      'Identifica as dores reais do trader pessoa física (overtrading noturno, atraso de indicadores, mercado fechado no fim de semana) e transforma em ângulos virais de curiosidade.',
    operationalRules: [
      'Substituir temas saturados ("melhor estratégia de médias móveis") por experimentos concretos ("1.000 ordens via API vs. 1 trader cansado").',
      'Explorar o diferencial 24/7 dos Índices Sintéticos da Deriv para capturar picos de audiência no sábado e domingo.'
    ],
    systemPrompt: `Você é o Radar de Arbitragem de Conteúdo Financeiro. Encontre assimetrias de atenção no TikTok e YouTube onde experimentos com automação e API vencem o conteúdo tradicional de day trade manual.`
  },
  {
    id: 'agent-expert-forge',
    name: 'Agente Forjador de Expert com IA',
    roleTitle: 'Direção de Avatar Sintético, Cenário Fixo Leica 35mm & Clonagem Vocal',
    nodeId: 'ai_expert_forge',
    category: 'specialist',
    attachedSkillIds: ['skill-ai-expert-forge'],
    readsFromState: ['selected_mode', 'viral_angle_matrix'],
    writesToState: ['production_identity_spec'],
    summary:
      'Ativado pela aresta condicional quando mode == "expert_ia". Constrói personas sintéticas hiper-realistas (como Lucas Quant ou Marcelo Ferraz) aplicando realismo cru de smartphone (iPhone 24mm Deep DoF) e regra 35% Avatar / 65% B-Roll Técnico.',
    operationalRules: [
      'Definir prompt mestre de imagem fixo com iluminação natural lateral e escritório arquitetônico sóbrio.',
      'Especificar ritmo de voz (150–158 WPM), pausas respiratórias e postura anti-ostentação.'
    ],
    systemPrompt: `Você é o Diretor de Criação de Experts Sintéticos com IA. Crie personas críveis, maduras e analíticas seguindo estritamente a SKILL ai-expert-persona-forge.`
  },
  {
    id: 'agent-faceless-forge',
    name: 'Agente Diretor Dark 100% Faceless',
    roleTitle: 'Arquitetura Visual Sem Rosto, Timelapses de Backtest & Autópsia Gráfica',
    nodeId: 'faceless_visual_forge',
    category: 'specialist',
    attachedSkillIds: ['skill-faceless-quant-visuals'],
    readsFromState: ['selected_mode', 'viral_angle_matrix'],
    writesToState: ['production_identity_spec'],
    summary:
      'Ativado pela aresta condicional quando mode == "faceless_dark". Desenha sistemas visuais hipnóticos de alta retenção prontos para escala em Português, Espanhol e Inglês.',
    operationalRules: [
      'Estruturar layouts verticais 9:16 de alto contraste com contadores monoespaçados e simulação acelerada.',
      'Projetar sound design minimalista e narração documental que dispensam presença humana em câmera.'
    ],
    systemPrompt: `Você é o Diretor Visual de Canais Dark Faceless. Projete identidades visuais baseadas em dados em movimento, timelapses de API e autópsias forenses de gráfico.`
  },
  {
    id: 'agent-hook-scriptwriter',
    name: 'Agente Roteirista de Retenção Algorítmica',
    roleTitle: 'Engenharia de Gancho 0–3s, Loops Zeigarnik & Storyboard Segundo a Segundo',
    nodeId: 'viral_hook_scriptwriter',
    category: 'specialist',
    attachedSkillIds: ['skill-viral-dark-engine'],
    readsFromState: ['viral_angle_matrix', 'production_identity_spec', 'critic_feedback'],
    writesToState: ['draft_scripts', 'retention_hooks'],
    summary:
      'Escreve os roteiros prontos para gravação com timecodes exatos: frame 0.0s, gancho verbal <= 14 palavras, loop aberto aos 12s, cortes a cada 4.5s e fechamento em loop infinito.',
    operationalRules: [
      'Nunca iniciar roteiro com saudação ou apresentação.',
      'Integrar a direção visual de tela (o que aparece no monitor/gráfico) sincronizada com cada frase narrada.'
    ],
    systemPrompt: `Você é o Roteirista-Chefe de Viralização Financeira. Aplique a SKILL dark-channel-viral-engine para escrever roteiros com Hook Rate projetado acima de 72% nos primeiros 3 segundos.`
  },
  {
    id: 'agent-deriv-api-architect',
    name: 'Agente Arquiteto de Funil Deriv API (LTV)',
    roleTitle: 'Engenharia de Iscas Técnicas Conectadas ao API Token da Deriv',
    nodeId: 'deriv_api_funnel_architect',
    category: 'specialist',
    attachedSkillIds: ['skill-deriv-api-ltv'],
    readsFromState: ['draft_scripts', 'deriv_market_allocation'],
    writesToState: ['deriv_api_funnel_spec', 'final_scripts_with_bridge'],
    summary:
      'Acopla a ponte invisível de monetização: define o utilitário gratuito (Script WebSocket, Trava de Drawdown via API ou XML DBot) que leva o espectador a criar conta pelo link de afiliada e operar no longo prazo.',
    operationalRules: [
      'Priorizar onboarding via Conta Demo oficial + geração de API Token (Read/Trade) para maximizar taxa de ativação.',
      'Criar recorrência através de atualizações modulares que mantêm o usuário fiel à mesma conta Deriv.'
    ],
    systemPrompt: `Você é o Estrategista de Monetização e LTV via Deriv API. Conecte cada conteúdo viral a uma ferramenta prática que exige API Token oficial na plataforma Deriv.`
  },
  {
    id: 'agent-critic-gate',
    name: 'Agente Auditor Anti-Ban & Gate de Retenção',
    roleTitle: 'Validação Condicional de Compliance TikTok/YouTube & Força do Gancho',
    nodeId: 'retention_compliance_critic',
    category: 'critic',
    attachedSkillIds: ['skill-viral-dark-engine', 'skill-deriv-api-ltv'],
    readsFromState: ['final_scripts_with_bridge', 'deriv_api_funnel_spec', 'revision_count'],
    writesToState: ['audit_passed', 'critic_feedback', 'revision_count'],
    summary:
      'Nó avaliador final antes do empacotamento. Reprova automaticamente qualquer roteiro com promessa de ganho fácil (risco de shadowban) ou gancho fraco/lento nos 3 primeiros segundos.',
    operationalRules: [
      'Verificar ausência total de palavras banidas ("lucro garantido", "dinheiro automático", "100% winrate").',
      'Se reprovar e revision_count < 2, retornar rota "revise_script" de volta ao nó viral_hook_scriptwriter.'
    ],
    systemPrompt: `Você é o Auditor de Retenção e Compliance Financeiro. Avalie rigorosamente o gancho de 3s, os loops de retenção e a segurança contra shadowban nas diretrizes de TikTok e YouTube.`
  }
];

export const GRAPH_NODES: GraphNodeSpec[] = [
  {
    id: 'start_node',
    label: 'START',
    sublabel: 'Meta Afiliada Deriv',
    kind: 'entry',
    x: 70,
    y: 210,
    stateMutation: 'Inicializa DarkChannelState com meta LTV + link afiliada Deriv',
    routingLogic: 'Segue direto para orchestrator_supervisor'
  },
  {
    id: 'orchestrator_supervisor',
    label: 'Orquestrador Mestre',
    sublabel: 'Fan-Out Send() · 4 Missões',
    kind: 'orchestrator',
    x: 230,
    y: 210,
    agentId: 'agent-orchestrator',
    stateMutation: 'Gera 4 missões complementares (2 Expert IA + 2 Faceless Dark)',
    routingLogic: 'Dispara Send("trend_arbitrage_scout", mission) para cada canal'
  },
  {
    id: 'trend_arbitrage_scout',
    label: 'Radar de Arbitragem',
    sublabel: 'Ângulos & Sintéticos 24/7',
    kind: 'worker',
    x: 420,
    y: 210,
    agentId: 'agent-trend-scout',
    stateMutation: 'Grava viral_angle_matrix e crença alvo a ser quebrada',
    routingLogic: 'Aresta condicional route_production_mode(state)'
  },
  {
    id: 'ai_expert_forge',
    label: 'Forja Expert com IA',
    sublabel: 'Avatar Leica 35mm + Voz',
    kind: 'router',
    x: 625,
    y: 105,
    agentId: 'agent-expert-forge',
    stateMutation: 'Cria persona sintética + regra 35% Avatar / 65% B-Roll',
    routingLogic: 'Converge para viral_hook_scriptwriter'
  },
  {
    id: 'faceless_visual_forge',
    label: 'Forja 100% Faceless',
    sublabel: 'Timelapses & Autópsias',
    kind: 'router',
    x: 625,
    y: 315,
    agentId: 'agent-faceless-forge',
    stateMutation: 'Cria sistema visual escuro + templates escaláveis multilíngues',
    routingLogic: 'Converge para viral_hook_scriptwriter'
  },
  {
    id: 'viral_hook_scriptwriter',
    label: 'Roteirista Viral',
    sublabel: 'Hook 0-3s + Loop 12s',
    kind: 'worker',
    x: 830,
    y: 210,
    agentId: 'agent-hook-scriptwriter',
    stateMutation: 'Escreve 3 roteiros segundo a segundo aplicando SKILL viral',
    routingLogic: 'Passa para deriv_api_funnel_architect'
  },
  {
    id: 'deriv_api_funnel_architect',
    label: 'Funil Deriv API (LTV)',
    sublabel: 'Isca WebSocket / DBot',
    kind: 'worker',
    x: 1020,
    y: 210,
    agentId: 'agent-deriv-api-architect',
    stateMutation: 'Acopla artefato gratuito que requer API Token oficial Deriv',
    routingLogic: 'Envia pacote para retention_compliance_critic'
  },
  {
    id: 'retention_compliance_critic',
    label: 'Gate Crítico Anti-Ban',
    sublabel: 'Auditoria Retenção & Léxico',
    kind: 'critic',
    x: 1205,
    y: 210,
    agentId: 'agent-critic-gate',
    stateMutation: 'Valida Hook >= 72% benchmark e zero promessa proibida',
    routingLogic: 'Se aprovado -> END | Se reprovado (rev < 2) -> Roteirista'
  },
  {
    id: 'end_node',
    label: 'END',
    sublabel: '4 Canais Empacotados',
    kind: 'end',
    x: 1355,
    y: 210,
    stateMutation: 'Consolida blueprints prontos no portfólio final',
    routingLogic: 'Checkpoint salvo via MemorySaver'
  }
];

export const GRAPH_EDGES: GraphEdgeSpec[] = [
  { id: 'e1', from: 'start_node', to: 'orchestrator_supervisor' },
  { id: 'e2', from: 'orchestrator_supervisor', to: 'trend_arbitrage_scout', label: 'Send(4x)' },
  {
    id: 'e3',
    from: 'trend_arbitrage_scout',
    to: 'ai_expert_forge',
    label: 'mode == "expert_ia"',
    conditional: true
  },
  {
    id: 'e4',
    from: 'trend_arbitrage_scout',
    to: 'faceless_visual_forge',
    label: 'mode == "faceless_dark"',
    conditional: true
  },
  { id: 'e5', from: 'ai_expert_forge', to: 'viral_hook_scriptwriter' },
  { id: 'e6', from: 'faceless_visual_forge', to: 'viral_hook_scriptwriter' },
  { id: 'e7', from: 'viral_hook_scriptwriter', to: 'deriv_api_funnel_architect' },
  { id: 'e8', from: 'deriv_api_funnel_architect', to: 'retention_compliance_critic' },
  {
    id: 'e9',
    from: 'retention_compliance_critic',
    to: 'viral_hook_scriptwriter',
    label: 'revisar (rev < 2)',
    conditional: true
  },
  {
    id: 'e10',
    from: 'retention_compliance_critic',
    to: 'end_node',
    label: 'aprovado',
    conditional: true
  }
];

export const LANGGRAPH_PYTHON_CODE = `"""
Deriv Dark Studio — Arquitetura Tectônica Multi-Zona (Python 3.11+ / LangGraph)
4 Zonas Air-Gapped (Zero Contaminação entre Canais) + Motores Separados (Curtos 9:16 vs Longos 16:9)
Integração Nativa: Containers Anti-Detect via CDP WebSocket + Agendador OpenBot Auto-Poster
Dependências: pip install langgraph langchain-google-genai pydantic playwright
"""

from __future__ import annotations
import hashlib
import operator
from pathlib import Path
from typing import Annotated, Literal, TypedDict
from pydantic import BaseModel, Field

from langchain_google_genai import ChatGoogleGenerativeAI
from langgraph.checkpoint.memory import MemorySaver
from langgraph.constants import Send
from langgraph.graph import END, START, StateGraph

SKILLS_DIR = Path("./skills")
ZONES_ROOT = Path("./zones")

def load_skill(slug: str) -> str:
    skill_path = SKILLS_DIR / slug / "SKILL.md"
    return skill_path.read_text(encoding="utf-8") if skill_path.exists() else f"[SKILL:{slug}]"

# 1. Contrato Air-Gapped por Zona (Cada Canal roda em Namespace, Proxy, CDP e Thread Isolados)
class AntiDetectProfileSpec(TypedDict):
    vm_code: str
    engine: Literal["Dolphin{anty}", "AdsPower", "GoLogin", "Browserless CDP"]
    profile_id: str
    proxy_endpoint: str
    cdp_ws_url: str
    cookie_vault_path: str

class ZoneBlueprintSpec(TypedDict):
    zone_code: Literal["ZONA-01", "ZONA-02", "ZONA-03", "ZONA-04"]
    channel_handle: str
    mode: Literal["expert_ia", "faceless_dark"]
    namespace_dir: str
    sub_niche: str
    deriv_market_focus: str
    antidetect: AntiDetectProfileSpec
    openbot_cron_short: str
    openbot_cron_long: str

class ZoneIsolatedWorkerState(TypedDict):
    zone: ZoneBlueprintSpec
    track: Literal["short_9x16", "long_16x9"]
    isolated_angle_spec: str
    track_script_payload: str
    deriv_api_bridge: str
    critic_feedback: str
    revision_count: int
    audit_passed: bool
    openbot_dispatch_receipt: dict
    completed_zone_jobs: Annotated[list[dict], operator.add]

class TectonicPortfolioState(TypedDict):
    affiliate_goal: str
    active_tracks: list[Literal["short_9x16", "long_16x9"]]
    zones: list[ZoneBlueprintSpec]
    completed_zone_jobs: Annotated[list[dict], operator.add]

llm = ChatGoogleGenerativeAI(model="gemini-2.5-pro", temperature=0.35)

# 2. Registro Soberano das 4 Placas Tectônicas (Nenhum estado ou cookie cruza fronteiras)
def tectonic_zone_registry(state: TectonicPortfolioState) -> dict:
    zones: list[ZoneBlueprintSpec] = [
        {
            "zone_code": "ZONA-01",
            "channel_handle": "@lucasquant.api",
            "mode": "expert_ia",
            "namespace_dir": "./zones/zona_01_lucas_quant",
            "sub_niche": "Dev Noturno Python & Conexão Direta WebSocket v3 (38ms vs 450ms)",
            "deriv_market_focus": "Volatility 75 & 1HZ100V via Kit Starter Google Colab",
            "antidetect": {
                "vm_code": "VM-ALPHA-01",
                "engine": "Dolphin{anty}",
                "profile_id": "dlp_br_sp_98412_lucas",
                "proxy_endpoint": "socks5://br-sp-static-01.residencial.local:10801",
                "cdp_ws_url": "ws://127.0.0.1:9221/devtools/browser/zone01-alpha",
                "cookie_vault_path": "./zones/zona_01_lucas_quant/.vault/cookies.json",
            },
            "openbot_cron_short": "25 22 * * *",
            "openbot_cron_long": "00 20 * * 4",
        },
        {
            "zone_code": "ZONA-02",
            "channel_handle": "@lab247.sinteticos",
            "mode": "faceless_dark",
            "namespace_dir": "./zones/zona_02_lab247_sinteticos",
            "sub_niche": "Tela Pura Vertical 9:16 Chrome --app DBot + OBS 2fps->60fps (PT-BR + ES-LATAM)",
            "deriv_market_focus": "app.deriv.com/bot XML Sem Martingale + Scanner WebSocket 24/7",
            "antidetect": {
                "vm_code": "VM-BETA-02",
                "engine": "AdsPower",
                "profile_id": "adsp_curitiba_02a_pt + adsp_mx_02b_es",
                "proxy_endpoint": "socks5://br-pr-static-02.residencial.local:10802",
                "cdp_ws_url": "ws://127.0.0.1:9222/devtools/browser/zone02-beta",
                "cookie_vault_path": "./zones/zona_02_lab247_sinteticos/.vault/dual_cookies.json",
            },
            "openbot_cron_short": "15 11 * * *",
            "openbot_cron_long": "45 19 * * 5",
        },
        {
            "zone_code": "ZONA-03",
            "channel_handle": "@marceloferraz.risco",
            "mode": "expert_ia",
            "namespace_dir": "./zones/zona_03_marcelo_ferraz",
            "sub_niche": "Guardião Institucional Matinal (41 anos) & Proteção Patrimonial Alto-Ticket",
            "deriv_market_focus": "Disjuntor Diário 2.0% & Auditoria profit_table (Ouro, Forex, R_25)",
            "antidetect": {
                "vm_code": "VM-GAMMA-03",
                "engine": "GoLogin",
                "profile_id": "gl_br_rj_44109_marcelo_exec",
                "proxy_endpoint": "socks5://br-rj-static-03.residencial.local:10803",
                "cdp_ws_url": "ws://127.0.0.1:9223/devtools/browser/zone03-gamma",
                "cookie_vault_path": "./zones/zona_03_marcelo_ferraz/.vault/cookies.json",
            },
            "openbot_cron_short": "45 07 * * 1-5",
            "openbot_cron_long": "30 08 * * 0",
        },
        {
            "zone_code": "ZONA-04",
            "channel_handle": "@autopsiadografico",
            "mode": "faceless_dark",
            "namespace_dir": "./zones/zona_04_autopsia_25d",
            "sub_niche": "Motion Tátil 2.5D Dual-Grid (#F4F5F7 Papel vs #0B0E14 Arena API) Global",
            "deriv_market_focus": "Atlas 20 Padrões + Bot XML Circuit Breaker (80% Reuso 9:16 -> 16:9)",
            "antidetect": {
                "vm_code": "VM-DELTA-04",
                "engine": "Dolphin{anty}",
                "profile_id": "dlp_global_04_autopsia25d",
                "proxy_endpoint": "socks5://us-mia-static-04.residencial.local:10804",
                "cdp_ws_url": "ws://127.0.0.1:9224/devtools/browser/zone04-delta",
                "cookie_vault_path": "./zones/zona_04_autopsia_25d/.vault/cookies.json",
            },
            "openbot_cron_short": "00 15 * * *",
            "openbot_cron_long": "00 18 * * 0",
        },
    ]
    return {"zones": zones}

# Fan-Out Isolado: Cada Zona dispara seus Squads separados de Curtos (9:16) e Longos (16:9)
def dispatch_isolated_zone_squads(state: TectonicPortfolioState) -> list[Send]:
    tracks = state.get("active_tracks") or ["short_9x16", "long_16x9"]
    dispatches: list[Send] = []
    for z in state["zones"]:
        for tr in tracks:
            dispatches.append(
                Send(
                    "zone_context_firewall",
                    {
                        "zone": z,
                        "track": tr,
                        "isolated_angle_spec": "",
                        "track_script_payload": "",
                        "deriv_api_bridge": "",
                        "critic_feedback": "",
                        "revision_count": 0,
                        "audit_passed": False,
                        "openbot_dispatch_receipt": {},
                        "completed_zone_jobs": [],
                    },
                )
            )
    return dispatches

# 3. Firewall de Contexto + Bifurcação Estrita Motor Curtos (9:16) vs Motor Longos (16:9)
def zone_context_firewall(state: ZoneIsolatedWorkerState) -> dict:
    viral_skill = load_skill("dark-channel-viral-engine")
    z = state["zone"]
    res = llm.invoke(
        f"[{z['zone_code']} AIR-GAP FIREWALL · CANAL {z['channel_handle']}]\\n"
        f"Proibido usar jargões, cenários ou iscas de outras zonas.\\n{viral_skill}\\n"
        f"Defina a pauta isolada ({state['track']}) para: {z['sub_niche']} | {z['deriv_market_focus']}."
    )
    return {"isolated_angle_spec": str(res.content)}

def route_track_engine(
    state: ZoneIsolatedWorkerState,
) -> Literal["short_9x16_squad_engine", "long_16x9_squad_engine"]:
    return (
        "short_9x16_squad_engine"
        if state["track"] == "short_9x16"
        else "long_16x9_squad_engine"
    )

def short_9x16_squad_engine(state: ZoneIsolatedWorkerState) -> dict:
    z = state["zone"]
    feedback = f"\\nAJUSTE AUDITOR: {state['critic_feedback']}" if state["critic_feedback"] else ""
    res = llm.invoke(
        f"[{z['zone_code']} · MOTOR CURTOS 9:16 VERTICAL]{feedback}\\n"
        f"Escreva roteiro vertical (24s-58s) com Hook 0-3s <= 14 palavras, Loop Zeigarnik 12s, "
        f"safe-zone mobile (140px/220px) para:\\n{state['isolated_angle_spec']}"
    )
    return {"track_script_payload": str(res.content)}

def long_16x9_squad_engine(state: ZoneIsolatedWorkerState) -> dict:
    z = state["zone"]
    feedback = f"\\nAJUSTE AUDITOR: {state['critic_feedback']}" if state["critic_feedback"] else ""
    res = llm.invoke(
        f"[{z['zone_code']} · MOTOR LONGOS 16:9 YOUTUBE DOCUMENTAL]{feedback}\\n"
        f"Estruture roteiro horizontal (10-14 min) em 5 capítulos técnicos com prova prática, "
        f"demonstração de tela/API e retenção de alto LTV para:\\n{state['isolated_angle_spec']}"
    )
    return {"track_script_payload": str(res.content)}

def zone_deriv_ltv_packager(state: ZoneIsolatedWorkerState) -> dict:
    ltv_skill = load_skill("deriv-api-perpetual-ltv")
    z = state["zone"]
    res = llm.invoke(
        f"{ltv_skill}\\n\\n[{z['zone_code']}] Acople a ponte exclusiva de API Token Deriv "
        f"(Conta Demo -> LTV Real) no formato {state['track']}:\\n{state['track_script_payload']}"
    )
    return {"deriv_api_bridge": str(res.content)}

class ZoneAuditVerdict(BaseModel):
    passed: bool = Field(description="True se zero vazamento entre zonas e zero promessa proibida")
    feedback: str = Field(description="Correção específica para o squad da zona")

def zone_compliance_gate(state: ZoneIsolatedWorkerState) -> dict:
    critic = llm.with_structured_output(ZoneAuditVerdict)
    verdict: ZoneAuditVerdict = critic.invoke(
        f"Audite isolamento de zona ({state['zone']['zone_code']}), conformidade anti-shadowban e "
        f"força de retenção ({state['track']}):\\n{state['track_script_payload']}\\n{state['deriv_api_bridge']}"
    )
    if verdict.passed or state["revision_count"] >= 2:
        return {"audit_passed": True}
    return {
        "audit_passed": False,
        "critic_feedback": verdict.feedback,
        "revision_count": state["revision_count"] + 1,
    }

def route_after_zone_gate(
    state: ZoneIsolatedWorkerState,
) -> Literal["short_9x16_squad_engine", "long_16x9_squad_engine", "openbot_cdp_dispatcher"]:
    if state["audit_passed"]:
        return "openbot_cdp_dispatcher"
    return (
        "short_9x16_squad_engine"
        if state["track"] == "short_9x16"
        else "long_16x9_squad_engine"
    )

# 4. Nó OpenBot Auto-Poster conectado ao Container Anti-Detect exclusivo da Zona
def openbot_cdp_dispatcher(state: ZoneIsolatedWorkerState) -> dict:
    z = state["zone"]
    ad = z["antidetect"]
    cron_slot = z["openbot_cron_short"] if state["track"] == "short_9x16" else z["openbot_cron_long"]
    clean_hash = hashlib.sha256(
        f"{z['zone_code']}:{state['track']}:{state['track_script_payload'][:120]}".encode("utf-8")
    ).hexdigest()[:16]

    receipt = {
        "zone_code": z["zone_code"],
        "channel_handle": z["channel_handle"],
        "track": state["track"],
        "antidetect_vm": ad["vm_code"],
        "antidetect_engine": ad["engine"],
        "profile_id": ad["profile_id"],
        "isolated_proxy": ad["proxy_endpoint"],
        "cdp_ws_target": ad["cdp_ws_url"],
        "openbot_cron": cron_slot,
        "sanitized_media_hash": clean_hash,
    }
    return {
        "openbot_dispatch_receipt": receipt,
        "completed_zone_jobs": [receipt],
    }

# 5. Compilação do StateGraph Multi-Zona Portátil
builder = StateGraph(TectonicPortfolioState)
builder.add_node("tectonic_zone_registry", tectonic_zone_registry)
builder.add_node("zone_context_firewall", zone_context_firewall)
builder.add_node("short_9x16_squad_engine", short_9x16_squad_engine)
builder.add_node("long_16x9_squad_engine", long_16x9_squad_engine)
builder.add_node("zone_deriv_ltv_packager", zone_deriv_ltv_packager)
builder.add_node("zone_compliance_gate", zone_compliance_gate)
builder.add_node("openbot_cdp_dispatcher", openbot_cdp_dispatcher)

builder.add_edge(START, "tectonic_zone_registry")
builder.add_conditional_edges(
    "tectonic_zone_registry",
    dispatch_isolated_zone_squads,
    ["zone_context_firewall"],
)
builder.add_conditional_edges(
    "zone_context_firewall",
    route_track_engine,
    {
        "short_9x16_squad_engine": "short_9x16_squad_engine",
        "long_16x9_squad_engine": "long_16x9_squad_engine",
    },
)
builder.add_edge("short_9x16_squad_engine", "zone_deriv_ltv_packager")
builder.add_edge("long_16x9_squad_engine", "zone_deriv_ltv_packager")
builder.add_edge("zone_deriv_ltv_packager", "zone_compliance_gate")
builder.add_conditional_edges(
    "zone_compliance_gate",
    route_after_zone_gate,
    {
        "short_9x16_squad_engine": "short_9x16_squad_engine",
        "long_16x9_squad_engine": "long_16x9_squad_engine",
        "openbot_cdp_dispatcher": "openbot_cdp_dispatcher",
    },
)
builder.add_edge("openbot_cdp_dispatcher", END)

deriv_tectonic_graph = builder.compile(checkpointer=MemorySaver())

if __name__ == "__main__":
    cfg = {"configurable": {"thread_id": "tectonic-airgap-production-v2"}}
    out = deriv_tectonic_graph.invoke(
        {
            "affiliate_goal": "Operação isolada em 4 Zonas com Squads 9:16 + 16:9, Anti-Detect e OpenBot",
            "active_tracks": ["short_9x16", "long_16x9"],
        },
        config=cfg,
    )
    print(f"Pipelines isolados despachados ao OpenBot: {len(out['completed_zone_jobs'])}")
`;

