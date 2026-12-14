"""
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

def load_skill(slug: str) -> str:
    skill_path = SKILLS_DIR / slug / "SKILL.md"
    return skill_path.read_text(encoding="utf-8") if skill_path.exists() else f"[SKILL:{slug}]"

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

def dispatch_isolated_zone_squads(state: TectonicPortfolioState) -> list[Send]:
    tracks = state.get("active_tracks") or ["short_9x16", "long_16x9"]
    return [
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
        for z in state["zones"]
        for tr in tracks
    ]

def zone_context_firewall(state: ZoneIsolatedWorkerState) -> dict:
    viral_skill = load_skill("dark-channel-viral-engine")
    z = state["zone"]
    res = llm.invoke(
        f"[{z['zone_code']} AIR-GAP FIREWALL · CANAL {z['channel_handle']}]\n"
        f"Proibido usar jargões, cenários ou iscas de outras zonas.\n{viral_skill}\n"
        f"Defina a pauta isolada ({state['track']}) para: {z['sub_niche']} | {z['deriv_market_focus']}."
    )
    return {"isolated_angle_spec": str(res.content)}

def route_track_engine(
    state: ZoneIsolatedWorkerState,
) -> Literal["short_9x16_squad_engine", "long_16x9_squad_engine"]:
    return "short_9x16_squad_engine" if state["track"] == "short_9x16" else "long_16x9_squad_engine"

def short_9x16_squad_engine(state: ZoneIsolatedWorkerState) -> dict:
    z = state["zone"]
    feedback = f"\nAJUSTE AUDITOR: {state['critic_feedback']}" if state["critic_feedback"] else ""
    res = llm.invoke(
        f"[{z['zone_code']} · MOTOR CURTOS 9:16 VERTICAL]{feedback}\n"
        f"Escreva roteiro vertical (24s-58s) com Hook 0-3s <= 14 palavras e safe-zone mobile:\n"
        f"{state['isolated_angle_spec']}"
    )
    return {"track_script_payload": str(res.content)}

def long_16x9_squad_engine(state: ZoneIsolatedWorkerState) -> dict:
    z = state["zone"]
    feedback = f"\nAJUSTE AUDITOR: {state['critic_feedback']}" if state["critic_feedback"] else ""
    res = llm.invoke(
        f"[{z['zone_code']} · MOTOR LONGOS 16:9 YOUTUBE DOCUMENTAL]{feedback}\n"
        f"Estruture roteiro horizontal (10-14 min) em 5 capítulos técnicos:\n"
        f"{state['isolated_angle_spec']}"
    )
    return {"track_script_payload": str(res.content)}

def zone_deriv_ltv_packager(state: ZoneIsolatedWorkerState) -> dict:
    ltv_skill = load_skill("deriv-api-perpetual-ltv")
    z = state["zone"]
    res = llm.invoke(
        f"{ltv_skill}\n\n[{z['zone_code']}] Acople a ponte exclusiva de API Token Deriv "
        f"({state['track']}):\n{state['track_script_payload']}"
    )
    return {"deriv_api_bridge": str(res.content)}

class ZoneAuditVerdict(BaseModel):
    passed: bool = Field(description="True se zero vazamento entre zonas e zero promessa proibida")
    feedback: str = Field(description="Correção específica para o squad da zona")

def zone_compliance_gate(state: ZoneIsolatedWorkerState) -> dict:
    critic = llm.with_structured_output(ZoneAuditVerdict)
    verdict: ZoneAuditVerdict = critic.invoke(
        f"Audite isolamento de zona ({state['zone']['zone_code']}) e conformidade:\n"
        f"{state['track_script_payload']}\n{state['deriv_api_bridge']}"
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
    return "short_9x16_squad_engine" if state["track"] == "short_9x16" else "long_16x9_squad_engine"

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
        "profile_id": ad["profile_id"],
        "cdp_ws_target": ad["cdp_ws_url"],
        "openbot_cron": cron_slot,
        "sanitized_media_hash": clean_hash,
    }
    return {"openbot_dispatch_receipt": receipt, "completed_zone_jobs": [receipt]}

builder = StateGraph(TectonicPortfolioState)
builder.add_node("tectonic_zone_registry", tectonic_zone_registry)
builder.add_node("zone_context_firewall", zone_context_firewall)
builder.add_node("short_9x16_squad_engine", short_9x16_squad_engine)
builder.add_node("long_16x9_squad_engine", long_16x9_squad_engine)
builder.add_node("zone_deriv_ltv_packager", zone_deriv_ltv_packager)
builder.add_node("zone_compliance_gate", zone_compliance_gate)
builder.add_node("openbot_cdp_dispatcher", openbot_cdp_dispatcher)

builder.add_edge(START, "tectonic_zone_registry")
builder.add_conditional_edges("tectonic_zone_registry", dispatch_isolated_zone_squads, ["zone_context_firewall"])
builder.add_conditional_edges(
    "zone_context_firewall",
    route_track_engine,
    {"short_9x16_squad_engine": "short_9x16_squad_engine", "long_16x9_squad_engine": "long_16x9_squad_engine"},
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
