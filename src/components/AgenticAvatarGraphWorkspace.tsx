import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  Database,
  Eye,
  EyeOff,
  Maximize2,
  Minus,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  Sparkles,
  Zap,
} from 'lucide-react';
import {
  AgentSpec,
  AvatarVaultSpec,
  DarkChannelBlueprint,
  SkillSpec,
  TectonicChannelZone,
  ViralScript,
  WorkspaceTabId,
} from '../types/studio';
import {
  AgenticGraphInspector,
  GraphSelection,
  SatelliteKind,
} from './AgenticGraphInspector';

interface AgenticAvatarGraphWorkspaceProps {
  channels: DarkChannelBlueprint[];
  avatars: AvatarVaultSpec[];
  skills: SkillSpec[];
  agents: AgentSpec[];
  zones: TectonicChannelZone[];
  isDbSynced: boolean;
  onAddScriptToChannel: (channelId: string, newScript: ViralScript) => Promise<void> | void;
  onNavigateTab: (tab: WorkspaceTabId) => void;
  onOpenZoneForChannel: (channelId: string) => void;
  onOpenNewChannelGenerator: () => void;
  externalFocusChannelId?: string | null;
}

interface Point {
  x: number;
  y: number;
}

const WORLD_WIDTH = 2200;
const WORLD_HEIGHT = 1560;
const CORE_CENTER: Point = { x: 1100, y: 780 };

const SATELLITE_META: {
  kind: SatelliteKind;
  code: string;
  shortLabel: string;
  label: string;
  tint: 'cyan' | 'violet';
}[] = [
  { kind: 'identity', code: '01', shortLabel: 'Identidade', label: 'Identidade & Fotos', tint: 'cyan' },
  { kind: 'prompts', code: '02', shortLabel: 'Voz & Prompts', label: 'Voz & Prompts IA', tint: 'violet' },
  { kind: 'funnel', code: '03', shortLabel: 'Funil Deriv', label: 'Funil API Deriv', tint: 'cyan' },
  { kind: 'scripts', code: '04', shortLabel: 'Roteiros', label: 'Roteiros Virais', tint: 'violet' },
  { kind: 'bible', code: '05', shortLabel: 'Bíblia & QA', label: 'Bíblia & Checklist QA', tint: 'cyan' },
];

// Estrelas e constelações sutis determinísticas no fundo cósmico
const AMBIENT_STARS = [
  { x: 310, y: 210, r: 1.4, o: 0.45 },
  { x: 480, y: 150, r: 1.1, o: 0.35 },
  { x: 640, y: 290, r: 1.6, o: 0.5 },
  { x: 1480, y: 185, r: 1.5, o: 0.5 },
  { x: 1620, y: 260, r: 1.9, o: 0.6 },
  { x: 1710, y: 190, r: 1.2, o: 0.4 },
  { x: 1850, y: 310, r: 1.5, o: 0.45 },
  { x: 420, y: 1210, r: 1.4, o: 0.45 },
  { x: 560, y: 1320, r: 1.8, o: 0.55 },
  { x: 690, y: 1245, r: 1.3, o: 0.4 },
  { x: 615, y: 1410, r: 1.2, o: 0.35 },
  { x: 1540, y: 1310, r: 1.4, o: 0.45 },
  { x: 1740, y: 1180, r: 1.6, o: 0.5 },
  { x: 940, y: 195, r: 1.3, o: 0.4 },
  { x: 1280, y: 1370, r: 1.4, o: 0.45 },
  { x: 240, y: 780, r: 1.3, o: 0.35 },
  { x: 1940, y: 760, r: 1.5, o: 0.45 },
];

const CONSTELLATION_LINES: [Point, Point][] = [
  [{ x: 1480, y: 185 }, { x: 1620, y: 260 }],
  [{ x: 1620, y: 260 }, { x: 1710, y: 190 }],
  [{ x: 1710, y: 190 }, { x: 1850, y: 310 }],
  [{ x: 420, y: 1210 }, { x: 560, y: 1320 }],
  [{ x: 560, y: 1320 }, { x: 690, y: 1245 }],
  [{ x: 560, y: 1320 }, { x: 615, y: 1410 }],
];

// Gera micro-dendritos orgânicos na ponta de cada sinapse (estética neuronal)
function buildMicroDendrites(pos: Point, angle: number): string[] {
  const spreadAngles = [-0.52, -0.14, 0.24, 0.58];
  return spreadAngles.map((offset, idx) => {
    const a = angle + offset;
    const len = idx % 2 === 0 ? 18 : 25;
    const ex = pos.x + Math.cos(a) * len;
    const ey = pos.y + Math.sin(a) * len;
    const cx = pos.x + Math.cos(a + 0.16) * (len * 0.55);
    const cy = pos.y + Math.sin(a + 0.16) * (len * 0.55);
    return `M ${pos.x.toFixed(1)} ${pos.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)}, ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  });
}

// Curva Bezier orgânica com leve ondulação neuronal entre dois pontos
function buildOrganicFilament(start: Point, end: Point, bendSign: number, sway = 34): string {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;

  const cp1x = start.x + dx * 0.34 + nx * sway * bendSign;
  const cp1y = start.y + dy * 0.34 + ny * sway * bendSign;
  const cp2x = start.x + dx * 0.72 - nx * (sway * 0.65) * bendSign;
  const cp2y = start.y + dy * 0.72 - ny * (sway * 0.65) * bendSign;

  return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
}

export const AgenticAvatarGraphWorkspace: React.FC<AgenticAvatarGraphWorkspaceProps> = ({
  channels,
  avatars,
  skills,
  agents,
  zones,
  isDbSynced,
  onAddScriptToChannel,
  onNavigateTab,
  onOpenZoneForChannel,
  onOpenNewChannelGenerator,
  externalFocusChannelId,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [selection, setSelection] = useState<GraphSelection>({ kind: 'core' });

  // Câmera interativa (pan + zoom suave)
  const [camera, setCamera] = useState<{ x: number; y: number; zoom: number }>({
    x: 0,
    y: 0,
    zoom: 0.64,
  });
  const [isAnimatingCamera, setIsAnimatingCamera] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; camX: number; camY: number } | null>(
    null
  );

  // Controles HUD da Matriz Neural
  const [synapseGlow, setSynapseGlow] = useState(82); // 30 - 100
  const [isolateActiveBranch, setIsolateActiveBranch] = useState(false);
  const [showTectonicPlates, setShowTectonicPlates] = useState(true);
  const [sparkCounter, setSparkCounter] = useState(0);
  const [isLeftHudOpen, setIsLeftHudOpen] = useState(true);
  const [isRightHudOpen, setIsRightHudOpen] = useState(true);

  // Layout radial polar 360°: Núcleo Orquestrador no centro -> Avatares -> 5 Sinapses Info por Avatar
  const layout = useMemo(() => {
    const count = Math.max(1, channels.length);
    const avatarRadius = count <= 4 ? 325 : 375;

    // Ângulos ideais para 4 canais (simetria panorâmica sem colisão) ou distribuição uniforme
    const fourAnglesDeg = [-146, -34, 34, 146];

    const avatarClusters = channels.map((ch, idx) => {
      const baseAngle =
        count === 4
          ? (fourAnglesDeg[idx] * Math.PI) / 180
          : -Math.PI * 0.78 + (idx * Math.PI * 2) / count;

      const hubPos: Point = {
        x: CORE_CENTER.x + Math.cos(baseAngle) * avatarRadius,
        y: CORE_CENTER.y + Math.sin(baseAngle) * avatarRadius,
      };

      const coreAnchor: Point = {
        x: CORE_CENTER.x + Math.cos(baseAngle) * 102,
        y: CORE_CENTER.y + Math.sin(baseAngle) * 102,
      };

      const linkedAvatar = avatars.find(
        (av) => av.channelId === ch.id || av.handle.toLowerCase() === ch.handle.toLowerCase()
      );

      const isRightSide = Math.cos(baseAngle) >= 0;
      const primaryColor = ch.mode === 'expert_ia' ? '#38BDF8' : '#A855F7';
      const secondaryColor = ch.mode === 'expert_ia' ? '#2DD4BF' : '#C084FC';

      // 5 Sinapses terminais em leque orgânico a partir do Avatar
      const fanDeg = [-56, -28, 0, 28, 56];
      const satRadii = [218, 242, 258, 242, 218];

      const satellites = SATELLITE_META.map((sat, sIdx) => {
        const satAngle = baseAngle + (fanDeg[sIdx] * Math.PI) / 180;
        const dist = satRadii[sIdx];
        const pos: Point = {
          x: hubPos.x + Math.cos(satAngle) * dist,
          y: hubPos.y + Math.sin(satAngle) * dist,
        };

        let preview = '';
        let deepDetail = '';

        if (sat.kind === 'identity') {
          const photoCount = linkedAvatar?.galleryImages?.length || 2;
          preview = linkedAvatar
            ? `${photoCount} fotos · ${linkedAvatar.age}`
            : ch.forensicDossier
            ? ch.forensicDossier.referenceVideos.length > 0
              ? `${ch.forensicDossier.referenceVideos.length} vídeos 2.5D · Dual Grid`
              : `${ch.forensicDossier.referenceImages?.length || 2} telas 9:16 OBS · #0E0F14`
            : ch.mode === 'expert_ia'
            ? 'Expert Sintético IA'
            : '100% Dark Faceless';
          deepDetail = linkedAvatar
            ? linkedAvatar.archetype
            : ch.forensicDossier
            ? ch.forensicDossier.visualEngine
            : ch.personaOrVisualIdentity.headline;
        } else if (sat.kind === 'prompts') {
          const promptCount = 3 + (linkedAvatar?.extraPrompts?.length || 0);
          preview = linkedAvatar
            ? `${linkedAvatar.voiceSpec.model} · ${promptCount} prompts`
            : ch.forensicDossier
            ? ch.forensicDossier.referenceVideos.length > 0
              ? 'Phonk SFX + Barítono 145 WPM'
              : '155 WPM + Clean_Master PT/ES'
            : 'Voz TTS + Prompt Visual';
          deepDetail = linkedAvatar
            ? `Stability ${linkedAvatar.voiceSpec.stability} · Sim ${linkedAvatar.voiceSpec.similarityBoost}`
            : ch.forensicDossier
            ? ch.forensicDossier.referenceVideos.length > 0
              ? `${ch.forensicDossier.officialFormats.length} formatos · Remotion + AE`
              : `${ch.forensicDossier.officialFormats.length} séries · OBS 2fps -> 60fps`
            : ch.personaOrVisualIdentity.voiceAndCadence;
        } else if (sat.kind === 'funnel') {
          preview = ch.derivApiFunnel.leadMagnetName;
          deepDetail = ch.derivApiFunnel.derivMarketFocus;
        } else if (sat.kind === 'scripts') {
          preview = `${ch.scripts.length} roteiros auditados`;
          deepDetail = ch.scripts[0]?.hook0to3s || 'Gerar roteiro com IA';
        } else {
          preview = linkedAvatar
            ? `${linkedAvatar.antiFakeChecklist.length} testes anti-fake · .md`
            : ch.forensicDossier
            ? `${ch.forensicDossier.documents.length} doc .md · ${ch.forensicDossier.qualityChecklist.length} regras`
            : ch.retentionBenchmarks.postingCadence;
          deepDetail = linkedAvatar
            ? 'Dossiê forense completo armazenado'
            : ch.forensicDossier
            ? ch.forensicDossier.versionLabel
            : ch.viralTriggersApplied[0] || '';
        }

        const filamentPath = buildOrganicFilament(
          hubPos,
          pos,
          sIdx % 2 === 0 ? 1 : -1,
          24
        );
        const microDendrites = buildMicroDendrites(pos, satAngle);
        const labelOnRight = Math.cos(satAngle) >= -0.15;

        return {
          ...sat,
          pos,
          angle: satAngle,
          preview,
          deepDetail,
          filamentPath,
          microDendrites,
          labelOnRight,
          nodeColor: sat.tint === 'cyan' ? '#38BDF8' : '#A855F7',
        };
      });

      const coreToAvatarPath = buildOrganicFilament(
        coreAnchor,
        hubPos,
        idx % 2 === 0 ? 1 : -1,
        36
      );
      const coreToAvatarEchoPath = buildOrganicFilament(
        coreAnchor,
        hubPos,
        idx % 2 === 0 ? -1 : 1,
        18
      );

      const linkedZone = zones.find((z) => z.channelId === ch.id);
      const zoneCenter: Point = {
        x: hubPos.x + Math.cos(baseAngle) * 112,
        y: hubPos.y + Math.sin(baseAngle) * 112,
      };
      const zoneBadgePos: Point = {
        x: hubPos.x + Math.cos(baseAngle) * -96,
        y: hubPos.y - 76,
      };

      return {
        channel: ch,
        linkedAvatar,
        linkedZone,
        zoneCenter,
        zoneBadgePos,
        baseAngle,
        hubPos,
        isRightSide,
        primaryColor,
        secondaryColor,
        coreToAvatarPath,
        coreToAvatarEchoPath,
        satellites,
      };
    });

    return { avatarClusters };
  }, [channels, avatars, zones]);

  // Centraliza a câmera em um ponto do mundo considerando as janelas HUD abertas
  const focusWorldPoint = useCallback(
    (worldX: number, worldY: number, targetZoom: number) => {
      const el = viewportRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const clampedZoom = Math.min(1.85, Math.max(0.4, targetZoom));

      // Compensa levemente os painéis HUD flutuantes em telas largas para centralizar no vão livre
      const leftInset = rect.width >= 1180 && isLeftHudOpen ? 290 : 0;
      const rightInset = rect.width >= 1180 && isRightHudOpen ? 395 : 0;
      const visualCenterX = leftInset + (rect.width - leftInset - rightInset) / 2;
      const visualCenterY = rect.height / 2;

      setIsAnimatingCamera(true);
      setCamera({
        x: visualCenterX - worldX * clampedZoom,
        y: visualCenterY - worldY * clampedZoom,
        zoom: clampedZoom,
      });
      setTimeout(() => setIsAnimatingCamera(false), 380);
    },
    [isLeftHudOpen, isRightHudOpen]
  );

  const fitAllGraph = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const leftInset = rect.width >= 1180 && isLeftHudOpen ? 290 : 0;
    const rightInset = rect.width >= 1180 && isRightHudOpen ? 395 : 0;
    const freeWidth = Math.max(420, rect.width - leftInset - rightInset - 64);
    const freeHeight = Math.max(420, rect.height - 80);

    const scaleX = freeWidth / 1380;
    const scaleY = freeHeight / 1180;
    const fitZoom = Math.min(0.76, Math.max(0.42, Math.min(scaleX, scaleY)));
    focusWorldPoint(CORE_CENTER.x, CORE_CENTER.y, fitZoom);
  }, [focusWorldPoint, isLeftHudOpen, isRightHudOpen]);

  const handleSelectAndFocus = useCallback(
    (next: GraphSelection, shouldFocusCamera = true) => {
      setSelection(next);
      if (next.kind !== 'core' && !isRightHudOpen) {
        setIsRightHudOpen(true);
      }
      if (!shouldFocusCamera) return;

      if (next.kind === 'core') {
        fitAllGraph();
        return;
      }

      const cluster = layout.avatarClusters.find((c) => c.channel.id === next.channelId);
      if (!cluster) return;

      if (next.kind === 'avatar') {
        // Enquadra o Avatar + suas 5 sinapses em zoom focado
        const midX = cluster.hubPos.x + Math.cos(cluster.baseAngle) * 95;
        const midY = cluster.hubPos.y + Math.sin(cluster.baseAngle) * 95;
        focusWorldPoint(midX, midY, 0.98);
      } else {
        const sat = cluster.satellites.find((s) => s.kind === next.satellite);
        if (sat) {
          // Zoom semântico profundo na sinapse selecionada
          focusWorldPoint(sat.pos.x, sat.pos.y, 1.36);
        }
      }
    },
    [layout.avatarClusters, focusWorldPoint, fitAllGraph, isRightHudOpen]
  );

  // Enquadra a constelação neural completa no primeiro carregamento (impacto imediato!)
  const hasInitializedCamera = useRef(false);
  useEffect(() => {
    if (hasInitializedCamera.current) return;
    if (viewportRef.current) {
      hasInitializedCamera.current = true;
      fitAllGraph();
    }
  }, [fitAllGraph]);

  // Foca automaticamente em novo canal criado via IA
  useEffect(() => {
    if (!externalFocusChannelId) return;
    const targetCluster = layout.avatarClusters.find(
      (c) => c.channel.id === externalFocusChannelId
    );
    if (targetCluster) {
      setSelection({ kind: 'avatar', channelId: externalFocusChannelId });
      setSparkCounter((c) => c + 1);
      const midX = targetCluster.hubPos.x + Math.cos(targetCluster.baseAngle) * 90;
      const midY = targetCluster.hubPos.y + Math.sin(targetCluster.baseAngle) * 90;
      focusWorldPoint(midX, midY, 0.98);
    }
  }, [externalFocusChannelId, layout.avatarClusters, focusWorldPoint]);

  // Zoom com roda do mouse focado no cursor (non-passive)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheelNative = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.12 : 0.89;

      setIsAnimatingCamera(false);
      setCamera((prev) => {
        const nextZoom = Math.min(1.85, Math.max(0.4, prev.zoom * factor));
        const worldX = (mouseX - prev.x) / prev.zoom;
        const worldY = (mouseY - prev.y) / prev.zoom;
        return {
          zoom: nextZoom,
          x: mouseX - worldX * nextZoom,
          y: mouseY - worldY * nextZoom,
        };
      });
    };

    el.addEventListener('wheel', onWheelNative, { passive: false });
    return () => el.removeEventListener('wheel', onWheelNative);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, input, textarea, aside, [data-hud-panel="true"]')) {
      return;
    }
    setIsDragging(true);
    setIsAnimatingCamera(false);
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      camX: camera.x,
      camY: camera.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const dragStart = dragStartRef.current;
    if (!isDragging || !dragStart) return;
    const nextX = dragStart.camX + (e.clientX - dragStart.mouseX);
    const nextY = dragStart.camY + (e.clientY - dragStart.mouseY);
    setCamera((prev) => ({
      ...prev,
      x: nextX,
      y: nextY,
    }));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const setZoomSmooth = (targetZoom: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setIsAnimatingCamera(false);
    setCamera((prev) => {
      const nextZoom = Math.min(1.85, Math.max(0.4, targetZoom));
      const worldX = (cx - prev.x) / prev.zoom;
      const worldY = (cy - prev.y) / prev.zoom;
      return {
        zoom: nextZoom,
        x: cx - worldX * nextZoom,
        y: cy - worldY * nextZoom,
      };
    });
  };

  const triggerNeuralPulse = () => {
    setSparkCounter((c) => c + 1);
    if (selection.kind === 'core' && channels[0]) {
      handleSelectAndFocus({ kind: 'avatar', channelId: channels[0].id }, true);
    }
  };

  const zoomTier: 'macro' | 'focus' | 'detail' =
    camera.zoom < 0.68 ? 'macro' : camera.zoom < 1.12 ? 'focus' : 'detail';

  const activeChannelId = selection.kind === 'core' ? null : selection.channelId;
  const activeCluster = activeChannelId
    ? layout.avatarClusters.find((c) => c.channel.id === activeChannelId) || null
    : null;

  const totalScripts = channels.reduce((acc, c) => acc + c.scripts.length, 0);
  const glowFactor = synapseGlow / 100;

  // 48 micro-filamentos radiantes ao redor do núcleo central
  const coreRadialTicks = useMemo(() => {
    return Array.from({ length: 48 }, (_, i) => {
      const a = (i * Math.PI * 2) / 48;
      const inner = 84;
      const outer = i % 3 === 0 ? 128 : i % 2 === 0 ? 114 : 102;
      return {
        x1: CORE_CENTER.x + Math.cos(a) * inner,
        y1: CORE_CENTER.y + Math.sin(a) * inner,
        x2: CORE_CENTER.x + Math.cos(a) * outer,
        y2: CORE_CENTER.y + Math.sin(a) * outer,
        major: i % 3 === 0,
      };
    });
  }, []);

  return (
    <div
      ref={viewportRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerUp}
      className={`relative w-full h-[calc(100vh-61px)] min-h-[680px] overflow-hidden select-none bg-[#03070D] ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.08) 0%, rgba(139, 92, 246, 0.04) 28%, rgba(3, 7, 13, 1) 70%)',
      }}
    >
      {/* Moldura Sci-Fi Sutil nas 4 Quinas do Viewport */}
      <div className="pointer-events-none absolute inset-3 z-10">
        <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-cyan-400/30" />
        <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-cyan-400/30" />
        <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-cyan-400/30" />
        <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-cyan-400/30" />
      </div>

      {/* MUNDO NEURAL TRANSFORMÁVEL (PAN + ZOOM SEMÂNTICO) */}
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: `${WORLD_WIDTH}px`,
          height: `${WORLD_HEIGHT}px`,
          transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
          transition: isAnimatingCamera
            ? 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'none',
        }}
      >
        {/* CAMADA SVG: CONSTELAÇÕES, NÚCLEO NEURAL, FILAMENTOS ORGÂNICOS E SINAPSES */}
        <svg
          width={WORLD_WIDTH}
          height={WORLD_HEIGHT}
          className="absolute inset-0 pointer-events-none"
        >
          <defs>
            <filter id="neural-cyan-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="neural-violet-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <radialGradient id="core-aura-grad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.34" />
              <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#03070D" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="synapse-orb-cyan" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="45%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.35" />
            </radialGradient>
            <radialGradient id="synapse-orb-violet" cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#F3E8FF" />
              <stop offset="45%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#7E22CE" stopOpacity="0.35" />
            </radialGradient>
          </defs>

          {/* Constelações e Poeira Estelar Sutil */}
          <g opacity={0.55 * glowFactor}>
            {CONSTELLATION_LINES.map(([a, b], idx) => (
              <line
                key={`const-${idx}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="#7DD3FC"
                strokeWidth={0.8}
                strokeOpacity={0.28}
              />
            ))}
            {AMBIENT_STARS.map((s, idx) => (
              <circle
                key={`star-${idx}`}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#BAE6FD"
                fillOpacity={s.o}
              />
            ))}
          </g>

          {/* Fronteiras Tectônicas Air-Gapped (Isolamento por Zona para que nenhum canal misture) */}
          {showTectonicPlates && (
            <g opacity={0.9 * glowFactor}>
              {/* Eixos Divisores Air-Gap entre os 4 Quadrantes Soberanos */}
              <line
                x1={CORE_CENTER.x}
                y1={80}
                x2={CORE_CENTER.x}
                y2={CORE_CENTER.y - 148}
                stroke="#38BDF8"
                strokeWidth={1}
                strokeDasharray="6 10"
                strokeOpacity={0.26}
              />
              <line
                x1={CORE_CENTER.x}
                y1={CORE_CENTER.y + 148}
                x2={CORE_CENTER.x}
                y2={WORLD_HEIGHT - 80}
                stroke="#38BDF8"
                strokeWidth={1}
                strokeDasharray="6 10"
                strokeOpacity={0.26}
              />
              <line
                x1={160}
                y1={CORE_CENTER.y}
                x2={CORE_CENTER.x - 148}
                y2={CORE_CENTER.y}
                stroke="#38BDF8"
                strokeWidth={1}
                strokeDasharray="6 10"
                strokeOpacity={0.26}
              />
              <line
                x1={CORE_CENTER.x + 148}
                y1={CORE_CENTER.y}
                x2={WORLD_WIDTH - 160}
                y2={CORE_CENTER.y}
                stroke="#38BDF8"
                strokeWidth={1}
                strokeDasharray="6 10"
                strokeOpacity={0.26}
              />

              {/* Cápsula Geométrica Tectônica ao redor de cada Canal + suas 5 Sinapses */}
              {layout.avatarClusters.map((cluster, cIdx) => {
                const isZoneSelected = activeChannelId === cluster.channel.id;
                const dimmed =
                  isolateActiveBranch && Boolean(activeChannelId) && !isZoneSelected;
                const plateW = 540;
                const plateH = 420;
                const rx = cluster.zoneCenter.x - plateW / 2;
                const ry = cluster.zoneCenter.y - plateH / 2;
                const strokeCol = isZoneSelected ? '#67E8F9' : cluster.primaryColor;

                return (
                  <g
                    key={`tectonic-plate-${cluster.channel.id}`}
                    opacity={dimmed ? 0.12 : 1}
                  >
                    <rect
                      x={rx}
                      y={ry}
                      width={plateW}
                      height={plateH}
                      rx={28}
                      fill={cluster.primaryColor}
                      fillOpacity={isZoneSelected ? 0.055 : 0.024}
                      stroke={strokeCol}
                      strokeWidth={isZoneSelected ? 1.7 : 1.05}
                      strokeDasharray={isZoneSelected ? 'none' : '10 7'}
                      strokeOpacity={isZoneSelected ? 0.72 : 0.34}
                    />
                    <text
                      x={rx + 18}
                      y={ry + 24}
                      fill={strokeCol}
                      fillOpacity={isZoneSelected ? 0.92 : 0.62}
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {cluster.linkedZone
                        ? `${cluster.linkedZone.zoneCode} · ${cluster.linkedZone.antiDetect.vmCode} · AIR-GAP`
                        : `ZONA-0${cIdx + 1} · ISOLADA`}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {/* Aura & Anéis Concêntricos do Núcleo Central (estética Consciousness Core) */}
          <g>
            <circle
              cx={CORE_CENTER.x}
              cy={CORE_CENTER.y}
              r={215}
              fill="url(#core-aura-grad)"
              opacity={glowFactor}
            />
            {/* Anel Externo Giratório de Micro-Filamentos Ciano */}
            <g className="neural-ring-spin" opacity={0.78 * glowFactor}>
              {coreRadialTicks.map((t, idx) => (
                <line
                  key={`tick-${idx}`}
                  x1={t.x1}
                  y1={t.y1}
                  x2={t.x2}
                  y2={t.y2}
                  stroke={t.major ? '#67E8F9' : '#38BDF8'}
                  strokeWidth={t.major ? 1.3 : 0.75}
                  strokeOpacity={t.major ? 0.65 : 0.32}
                />
              ))}
              <circle
                cx={CORE_CENTER.x}
                cy={CORE_CENTER.y}
                r={118}
                fill="none"
                stroke="#38BDF8"
                strokeWidth={1}
                strokeDasharray="3 8"
                strokeOpacity={0.55}
              />
            </g>

            {/* Anel Intermediário Violeta Luminoso */}
            <circle
              cx={CORE_CENTER.x}
              cy={CORE_CENTER.y}
              r={94}
              fill="none"
              stroke="#A855F7"
              strokeWidth={2.4}
              strokeOpacity={0.85 * glowFactor}
              filter="url(#neural-violet-glow)"
              className="neural-ring-spin-reverse"
              strokeDasharray="44 10 18 8"
            />
            <circle
              cx={CORE_CENTER.x}
              cy={CORE_CENTER.y}
              r={82}
              fill="none"
              stroke="#67E8F9"
              strokeWidth={1.1}
              strokeOpacity={0.55 * glowFactor}
            />

            {/* Onda de Pulso Neural (disparada ao clicar em Disparar Pulso Neural) */}
            {sparkCounter > 0 && (
              <circle
                key={`spark-${sparkCounter}`}
                cx={CORE_CENTER.x}
                cy={CORE_CENTER.y}
                r={60}
                fill="none"
                stroke="#67E8F9"
                className="neural-spark-wave"
              />
            )}
          </g>

          {/* Filamentos Orgânicos: Núcleo -> Avatares -> 5 Sinapses Terminais */}
          {layout.avatarClusters.map((cluster) => {
            const isBranchActive = activeChannelId === cluster.channel.id;
            const branchOpacity =
              isolateActiveBranch && activeChannelId && !isBranchActive
                ? 0.14
                : isBranchActive
                ? 1
                : 0.72;

            return (
              <g key={`filaments-${cluster.channel.id}`} opacity={branchOpacity * glowFactor}>
                {/* Filamento Eco Sutil (profundidade orgânica) */}
                <path
                  d={cluster.coreToAvatarEchoPath}
                  fill="none"
                  stroke={cluster.secondaryColor}
                  strokeWidth={1}
                  strokeOpacity={0.28}
                />

                {/* Filamento Principal Núcleo -> Avatar */}
                <path
                  d={cluster.coreToAvatarPath}
                  fill="none"
                  stroke={isBranchActive ? '#67E8F9' : cluster.primaryColor}
                  strokeWidth={isBranchActive ? 2.6 : 1.7}
                  strokeOpacity={isBranchActive ? 0.95 : 0.65}
                  filter={isBranchActive ? 'url(#neural-cyan-glow)' : undefined}
                />

                {/* Sinal Pulsante Fluindo pelo Filamento */}
                <path
                  d={cluster.coreToAvatarPath}
                  fill="none"
                  stroke="#E0F2FE"
                  strokeWidth={isBranchActive ? 2.4 : 1.2}
                  strokeDasharray={isBranchActive ? '8 24' : '4 28'}
                  strokeOpacity={isBranchActive ? 0.95 : 0.45}
                  className="agentic-signal-flow"
                />

                {/* 5 Ramificações Dendríticas: Avatar -> Sinapses de Informação */}
                {cluster.satellites.map((sat) => {
                  const isSatActive =
                    selection.kind === 'satellite' &&
                    selection.channelId === cluster.channel.id &&
                    selection.satellite === sat.kind;

                  return (
                    <g key={`sat-filament-${cluster.channel.id}-${sat.kind}`}>
                      <path
                        d={sat.filamentPath}
                        fill="none"
                        stroke={isSatActive ? '#67E8F9' : sat.nodeColor}
                        strokeWidth={isSatActive ? 2.3 : isBranchActive ? 1.55 : 1.15}
                        strokeOpacity={isSatActive ? 1 : isBranchActive ? 0.75 : 0.45}
                        filter={isSatActive ? 'url(#neural-cyan-glow)' : undefined}
                      />

                      {(isSatActive || isBranchActive) && (
                        <path
                          d={sat.filamentPath}
                          fill="none"
                          stroke="#E0F2FE"
                          strokeWidth={isSatActive ? 2 : 1.1}
                          strokeDasharray="5 19"
                          strokeOpacity={isSatActive ? 0.95 : 0.55}
                          className="agentic-signal-flow"
                        />
                      )}

                      {/* Micro-Dendritos Radiantes na Ponta da Sinapse */}
                      {sat.microDendrites.map((dPath, dIdx) => (
                        <path
                          key={`md-${dIdx}`}
                          d={dPath}
                          fill="none"
                          stroke={isSatActive ? '#A5F3FC' : sat.nodeColor}
                          strokeWidth={0.9}
                          strokeOpacity={isSatActive ? 0.9 : 0.48}
                        />
                      ))}

                      {/* Orbe Terminal da Sinapse */}
                      <circle
                        cx={sat.pos.x}
                        cy={sat.pos.y}
                        r={isSatActive ? 14 : 10}
                        fill={sat.tint === 'cyan' ? '#38BDF8' : '#A855F7'}
                        fillOpacity={isSatActive ? 0.34 : 0.2}
                      />
                      <circle
                        cx={sat.pos.x}
                        cy={sat.pos.y}
                        r={isSatActive ? 7.5 : 5.5}
                        fill={
                          sat.tint === 'cyan'
                            ? 'url(#synapse-orb-cyan)'
                            : 'url(#synapse-orb-violet)'
                        }
                        filter={
                          sat.tint === 'cyan'
                            ? 'url(#neural-cyan-glow)'
                            : 'url(#neural-violet-glow)'
                        }
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>

        {/* CAMADA HTML INTERATIVA: NÚCLEO CENTRAL + ORBES DE AVATAR + LABELS DE SINAPSES */}

        {/* 1. Botão Interativo do Núcleo Orquestrador */}
        <button
          type="button"
          onClick={() => handleSelectAndFocus({ kind: 'core' }, true)}
          style={{
            left: `${CORE_CENTER.x - 78}px`,
            top: `${CORE_CENTER.y - 78}px`,
            width: '156px',
            height: '156px',
          }}
          className={`absolute rounded-full flex flex-col items-center justify-center text-center px-3 bg-[#050C14]/88 border transition-all cursor-pointer ${
            selection.kind === 'core'
              ? 'border-cyan-300 shadow-[0_0_28px_rgba(56,189,248,0.45)]'
              : 'border-cyan-400/35 hover:border-cyan-300/80'
          }`}
        >
          <span className="text-[10px] font-mono text-cyan-300 tracking-wide">
            LangGraph Core
          </span>
          <span className="text-sm font-semibold text-slate-50 leading-tight mt-1">
            Núcleo Orquestrador
          </span>
          <span className="text-[10px] font-mono text-slate-400 mt-1 tabular-nums">
            {skills.length} Skills · {agents.length} Agentes
          </span>
        </button>

        {/* 2. Nós dos Avatares / Canais + Sinapses de Informação */}
        {layout.avatarClusters.map((cluster) => {
          const isAvatarSelected =
            selection.kind === 'avatar' && selection.channelId === cluster.channel.id;
          const isBranchActive = activeChannelId === cluster.channel.id;
          const isDimmed = isolateActiveBranch && Boolean(activeChannelId) && !isBranchActive;

          return (
            <React.Fragment key={`nodes-${cluster.channel.id}`}>
              {/* Etiqueta Tectônica Clicável da Zona (Squads 9:16/16:9 + Anti-Detect + OpenBot) */}
              {showTectonicPlates && cluster.linkedZone && (
                <button
                  type="button"
                  onClick={() => onOpenZoneForChannel(cluster.channel.id)}
                  style={{
                    left: `${cluster.zoneCenter.x}px`,
                    top: `${cluster.zoneCenter.y - 188}px`,
                    transform: 'translate(-50%, -50%)',
                    opacity: isDimmed ? 0.18 : 1,
                  }}
                  className={`absolute px-3 py-1 rounded-md backdrop-blur-md border text-[10px] font-mono flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                    isBranchActive
                      ? 'bg-[#071A2A]/95 border-cyan-300 text-cyan-100'
                      : 'bg-[#050E18]/85 border-cyan-400/30 text-cyan-200/90 hover:border-cyan-300'
                  }`}
                >
                  <span className="font-semibold text-cyan-300">
                    {cluster.linkedZone.zoneCode}
                  </span>
                  <span>·</span>
                  <span>{cluster.linkedZone.antiDetect.browserEngine}</span>
                  <span>·</span>
                  <span className="tabular-nums">
                    {cluster.linkedZone.squadAgents.filter((a) => a.track === 'short_9x16').length}
                    C/{cluster.linkedZone.squadAgents.filter((a) => a.track === 'long_16x9').length}
                    L
                  </span>
                  <span>·</span>
                  <span className="text-emerald-300 tabular-nums">
                    OpenBot ({cluster.linkedZone.openBotJobs.filter((j) => j.autoPostEnabled).length})
                  </span>
                </button>
              )}

              {/* Orbe Circular do Avatar com Foto + Rótulo Organizado */}
              <button
                type="button"
                onClick={() =>
                  handleSelectAndFocus(
                    { kind: 'avatar', channelId: cluster.channel.id },
                    true
                  )
                }
                style={{
                  left: `${cluster.hubPos.x}px`,
                  top: `${cluster.hubPos.y}px`,
                  transform: 'translate(-50%, -50%)',
                  opacity: isDimmed ? 0.22 : 1,
                }}
                className="absolute group flex flex-col items-center cursor-pointer transition-opacity duration-300"
              >
                <div
                  className={`relative w-[84px] h-[84px] rounded-full p-1 transition-all ${
                    isAvatarSelected
                      ? 'bg-gradient-to-tr from-cyan-400 via-sky-300 to-violet-400 shadow-[0_0_28px_rgba(56,189,248,0.65)] scale-105'
                      : isBranchActive
                      ? 'bg-gradient-to-tr from-cyan-500/80 to-violet-500/80 shadow-[0_0_18px_rgba(56,189,248,0.4)]'
                      : 'bg-gradient-to-tr from-cyan-500/45 to-violet-500/45 group-hover:from-cyan-400 group-hover:to-violet-400'
                  }`}
                >
                  <img
                    src={cluster.channel.imageUrl}
                    alt={cluster.channel.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full rounded-full object-cover object-top bg-[#061019]"
                  />
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#06111B] border border-cyan-400/60 text-[10px] font-mono font-semibold text-cyan-200 flex items-center justify-center tabular-nums">
                    {cluster.channel.numberLabel}
                  </span>
                </div>

                {/* Etiqueta Translúcida de Nome + Handle sob o Orbe */}
                <div
                  className={`mt-2 px-3 py-1.5 rounded-lg backdrop-blur-md border text-center max-w-[215px] transition-colors ${
                    isAvatarSelected
                      ? 'bg-[#071826]/92 border-cyan-400/80'
                      : 'bg-[#050E17]/84 border-cyan-400/25 group-hover:border-cyan-400/60'
                  }`}
                >
                  <p className="text-xs font-semibold text-slate-50 leading-snug truncate">
                    {cluster.channel.name}
                  </p>
                  <p className="text-[10px] font-mono text-cyan-300/90 truncate mt-0.5">
                    {cluster.channel.handle}
                    {cluster.linkedAvatar
                      ? ' · Forense'
                      : cluster.channel.forensicDossier
                      ? cluster.channel.forensicDossier.referenceVideos.length > 0
                        ? ' · Forense 2.5D'
                        : ' · Tela Pura 9:16'
                      : ''}
                  </p>
                  {zoomTier !== 'macro' && (
                    <p className="text-[10px] text-slate-400 mt-0.5 tabular-nums">
                      Hook {cluster.channel.retentionBenchmarks.hookRate3s} ·{' '}
                      {cluster.channel.scripts.length} roteiros
                    </p>
                  )}
                </div>
              </button>

              {/* 5 Sinapses Clicáveis com Zoom Semântico Progressivo */}
              {cluster.satellites.map((sat) => {
                const isSatSelected =
                  selection.kind === 'satellite' &&
                  selection.channelId === cluster.channel.id &&
                  selection.satellite === sat.kind;

                return (
                  <button
                    key={`sat-btn-${cluster.channel.id}-${sat.kind}`}
                    type="button"
                    onClick={() =>
                      handleSelectAndFocus(
                        {
                          kind: 'satellite',
                          channelId: cluster.channel.id,
                          satellite: sat.kind,
                        },
                        true
                      )
                    }
                    style={{
                      left: `${sat.pos.x + (sat.labelOnRight ? 16 : -16)}px`,
                      top: `${sat.pos.y}px`,
                      transform: sat.labelOnRight
                        ? 'translate(0, -50%)'
                        : 'translate(-100%, -50%)',
                      opacity: isDimmed ? 0.16 : 1,
                    }}
                    className={`absolute text-left rounded-lg px-2.5 py-1.5 backdrop-blur-md border transition-all cursor-pointer max-w-[210px] ${
                      isSatSelected
                        ? 'bg-[#081C2C]/95 border-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.35)] z-20'
                        : isBranchActive
                        ? 'bg-[#06111B]/86 border-cyan-400/35 hover:border-cyan-300/80'
                        : 'bg-[#050C14]/75 border-slate-700/60 hover:border-cyan-400/60'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[10px] font-mono font-semibold ${
                          sat.tint === 'cyan' ? 'text-cyan-300' : 'text-violet-300'
                        }`}
                      >
                        {sat.code}
                      </span>
                      <span className="text-[11px] font-medium text-slate-100 whitespace-nowrap">
                        {zoomTier === 'macro' ? sat.shortLabel : sat.label}
                      </span>
                    </div>

                    {/* Zoom Foco & Detalhe: mostra preview estruturado da informação */}
                    {zoomTier !== 'macro' && (
                      <p className="text-[10px] text-slate-300 truncate mt-0.5">
                        {sat.preview}
                      </p>
                    )}

                    {/* Zoom Detalhe (>= 112%): revela miniaturas 9:16 ou detalhes técnicos direto no grafo */}
                    {zoomTier === 'detail' && (
                      <div className="mt-1.5 pt-1.5 border-t border-cyan-400/20">
                        {sat.kind === 'identity' && cluster.linkedAvatar ? (
                          <div className="flex items-center gap-1.5">
                            <img
                              src={cluster.linkedAvatar.frontalKeyframeUrl}
                              alt="Frontal"
                              referrerPolicy="no-referrer"
                              className="w-6 h-8 rounded object-cover object-top border border-cyan-400/40 shrink-0"
                            />
                            <img
                              src={cluster.linkedAvatar.candidLifestyleUrl}
                              alt="Ambiente"
                              referrerPolicy="no-referrer"
                              className="w-6 h-8 rounded object-cover object-top border border-cyan-400/40 shrink-0"
                            />
                            <span className="text-[10px] text-cyan-200/80 line-clamp-2 leading-tight">
                              {sat.deepDetail}
                            </span>
                          </div>
                        ) : sat.kind === 'identity' && cluster.channel.forensicDossier ? (
                          cluster.channel.forensicDossier.referenceImages &&
                          cluster.channel.forensicDossier.referenceImages.length > 0 ? (
                            <div className="flex items-center gap-1.5">
                              {cluster.channel.forensicDossier.referenceImages
                                .slice(0, 2)
                                .map((refImg) => (
                                  <img
                                    key={refImg.id}
                                    src={refImg.url}
                                    alt={refImg.title}
                                    referrerPolicy="no-referrer"
                                    className="w-6 h-8 rounded object-cover object-top border border-cyan-400/40 shrink-0"
                                  />
                                ))}
                              <span className="text-[10px] font-mono text-cyan-200/85 line-clamp-2 leading-tight">
                                OBS 9:16 + Scanner 24/7
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-1.5">
                              <span className="w-5 h-5 rounded border border-slate-400 bg-[#F4F5F7] shrink-0" />
                              <span className="w-5 h-5 rounded border border-cyan-400/50 bg-[#0B0E14] shrink-0" />
                              <span className="text-[10px] font-mono text-cyan-200/85 truncate">
                                Claro #F4F5F7 + Escuro #0B0E14
                              </span>
                            </div>
                          )
                        ) : (
                          <p className="text-[10px] font-mono text-cyan-200/75 truncate">
                            {sat.deepDetail}
                          </p>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </React.Fragment>
          );
        })}
      </div>

      {/* HUD ESQUERDO FLUTUANTE — MATRIZ DE CONTROLE (ESTILO CONSCIOUSNESS MATRIX) */}
      <div
        data-hud-panel="true"
        className="absolute top-4 left-4 z-30 flex flex-col items-start gap-2.5 max-h-[calc(100%-92px)]"
      >
        {!isLeftHudOpen ? (
          <button
            type="button"
            onClick={() => setIsLeftHudOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-2 bg-[#06111B]/88 backdrop-blur-md border border-cyan-400/35 hover:border-cyan-300 rounded-lg text-xs font-medium text-cyan-100 cursor-pointer"
          >
            <PanelLeftOpen className="w-4 h-4 text-cyan-300" />
            Matriz de Avatares
          </button>
        ) : (
          <aside className="w-[274px] bg-[#06111B]/84 backdrop-blur-md border border-cyan-400/25 rounded-xl flex flex-col overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
            <div className="px-4 py-3 border-b border-cyan-400/20 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-mono text-cyan-300/85">
                  Organização Neural
                </p>
                <h1 className="text-xs font-semibold text-slate-50 tracking-wide mt-0.5">
                  Matriz de Controle · Avatares
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setIsLeftHudOpen(false)}
                aria-label="Recolher matriz"
                className="p-1 text-slate-400 hover:text-cyan-200 cursor-pointer"
              >
                <PanelLeftClose className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-4 overflow-y-auto neural-scroll max-h-[calc(100vh-220px)]">
              {/* Sliders Funcionais de Controle Neural */}
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-300">Profundidade de Zoom</span>
                    <span className="font-mono text-cyan-300 tabular-nums">
                      {Math.round(camera.zoom * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={185}
                    value={Math.round(camera.zoom * 100)}
                    onChange={(e) => setZoomSmooth(Number(e.target.value) / 100)}
                    className="w-full neural-slider"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-slate-300">Brilho das Sinapses</span>
                    <span className="font-mono text-cyan-300 tabular-nums">
                      {synapseGlow}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={35}
                    max={100}
                    value={synapseGlow}
                    onChange={(e) => setSynapseGlow(Number(e.target.value))}
                    className="w-full neural-slider"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setIsolateActiveBranch((v) => !v)}
                  className={`w-full px-2.5 py-1.5 rounded-md border text-[11px] flex items-center justify-between transition-colors cursor-pointer ${
                    isolateActiveBranch
                      ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-100'
                      : 'bg-[#040B12]/70 border-cyan-400/20 text-slate-300 hover:border-cyan-400/45'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    {isolateActiveBranch ? (
                      <Eye className="w-3.5 h-3.5 text-cyan-300" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 text-slate-400" />
                    )}
                    Isolar Avatar Selecionado
                  </span>
                  <span className="font-mono text-[10px]">
                    {isolateActiveBranch ? 'ON' : 'OFF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowTectonicPlates((v) => !v)}
                  className={`w-full px-2.5 py-1.5 rounded-md border text-[11px] flex items-center justify-between transition-colors cursor-pointer ${
                    showTectonicPlates
                      ? 'bg-cyan-500/15 border-cyan-400/60 text-cyan-100'
                      : 'bg-[#040B12]/70 border-cyan-400/20 text-slate-300 hover:border-cyan-400/45'
                  }`}
                >
                  <span>Placas Tectônicas Isoladas</span>
                  <span className="font-mono text-[10px]">
                    {showTectonicPlates ? '4 ZONAS' : 'OFF'}
                  </span>
                </button>
              </div>

              {/* Botões Numerados [1] [2] [3] [4] [Todos] (Homenagem direta ao HUD da referência) */}
              <div className="space-y-1.5 pt-2 border-t border-cyan-400/15">
                <p className="text-[10px] font-mono text-slate-400">
                  Foco Rápido por Avatar
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {channels.map((ch, i) => {
                    const isActive = activeChannelId === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() =>
                          handleSelectAndFocus({ kind: 'avatar', channelId: ch.id }, true)
                        }
                        title={`${ch.name} (${ch.handle})`}
                        className={`w-8 h-8 rounded-md font-mono text-xs font-semibold border transition-all cursor-pointer tabular-nums ${
                          isActive
                            ? 'bg-cyan-400/20 border-cyan-300 text-cyan-100 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                            : 'bg-[#040B12]/80 border-cyan-400/25 text-slate-300 hover:border-cyan-300/70 hover:text-white'
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => handleSelectAndFocus({ kind: 'core' }, true)}
                    className={`px-2.5 h-8 rounded-md font-mono text-[11px] border transition-colors cursor-pointer ${
                      selection.kind === 'core'
                        ? 'bg-violet-500/20 border-violet-400 text-violet-100'
                        : 'bg-[#040B12]/80 border-cyan-400/25 text-slate-300 hover:border-cyan-300/70'
                    }`}
                  >
                    Todos
                  </button>
                </div>
              </div>

              {/* Árvore Organizada do Avatar Ativo ou Lista Completa */}
              <div className="space-y-1.5 pt-2 border-t border-cyan-400/15">
                <p className="text-[10px] font-mono text-slate-400">
                  {activeCluster
                    ? `Sinapses · ${activeCluster.channel.name}`
                    : 'Avatares & Canais Conectados'}
                </p>

                {activeCluster ? (
                  <div className="space-y-1">
                    {SATELLITE_META.map((sat) => {
                      const isSatSelected =
                        selection.kind === 'satellite' &&
                        selection.channelId === activeCluster.channel.id &&
                        selection.satellite === sat.kind;
                      return (
                        <button
                          key={sat.kind}
                          type="button"
                          onClick={() =>
                            handleSelectAndFocus(
                              {
                                kind: 'satellite',
                                channelId: activeCluster.channel.id,
                                satellite: sat.kind,
                              },
                              true
                            )
                          }
                          className={`w-full px-2.5 py-1.5 rounded-md text-left text-[11px] flex items-center justify-between transition-colors cursor-pointer ${
                            isSatSelected
                              ? 'bg-cyan-500/20 border border-cyan-400/70 text-cyan-50 font-medium'
                              : 'text-slate-300 border border-transparent hover:bg-cyan-500/10 hover:text-white'
                          }`}
                        >
                          <span className="truncate">
                            <span className="font-mono text-cyan-300 mr-1.5">{sat.code}</span>
                            {sat.label}
                          </span>
                          <ChevronRight className="w-3 h-3 text-cyan-300/70 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-1">
                    {layout.avatarClusters.map(({ channel, linkedAvatar }) => (
                      <button
                        key={channel.id}
                        type="button"
                        onClick={() =>
                          handleSelectAndFocus({ kind: 'avatar', channelId: channel.id }, true)
                        }
                        className="w-full px-2 py-1.5 rounded-md hover:bg-cyan-500/10 text-left flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <img
                          src={channel.imageUrl}
                          alt={channel.name}
                          referrerPolicy="no-referrer"
                          className="w-6 h-6 rounded-full object-cover object-top border border-cyan-400/40 shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-medium text-slate-100 truncate">
                            {channel.numberLabel}. {channel.name}
                          </p>
                          <p className="text-[10px] font-mono text-cyan-300/75 truncate">
                            {channel.handle}
                            {linkedAvatar ? ' · Forense' : ''}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* 2 Botões de Ação Neurais (estilo Trigger Thought Spark) */}
              <div className="space-y-2 pt-2 border-t border-cyan-400/15">
                <button
                  type="button"
                  onClick={triggerNeuralPulse}
                  className="w-full px-3 py-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/55 text-xs font-medium text-cyan-100 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-cyan-300" />
                  Disparar Pulso Neural
                </button>
                <button
                  type="button"
                  onClick={onOpenNewChannelGenerator}
                  className="w-full px-3 py-2 rounded-lg bg-[#050E17]/80 hover:bg-violet-500/20 border border-violet-400/45 text-xs font-medium text-violet-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-violet-300" />
                  Novo Avatar / Canal IA
                </button>
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* HUD SUPERIOR DIREITO — TABELA COMPACTA DE TELEMETRIA */}
      <div
        data-hud-panel="true"
        className="hidden md:block absolute top-4 right-4 z-30 w-[236px] bg-[#06111B]/82 backdrop-blur-md border border-cyan-400/25 rounded-lg px-3.5 py-2.5"
      >
        <div className="space-y-1 text-[11px] font-mono tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Avatares Forenses</span>
            <span className="text-cyan-300">{String(avatars.length).padStart(2, '0')}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Canais Conectados</span>
            <span className="text-cyan-300">{String(channels.length).padStart(2, '0')}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-slate-400">Roteiros Virais</span>
            <span className="text-violet-300">{String(totalScripts).padStart(2, '0')}</span>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-cyan-400/15">
            <button
              type="button"
              onClick={() => onNavigateTab('database')}
              className="flex items-center gap-1.5 text-slate-300 hover:text-cyan-200 transition-colors cursor-pointer"
            >
              <Database className="w-3 h-3 text-cyan-400" />
              <span>Firestore</span>
            </button>
            <span className={isDbSynced ? 'text-emerald-300' : 'text-cyan-300/80'}>
              {isDbSynced ? 'Nuvem' : '7 tab.'}
            </span>
          </div>
        </div>
      </div>

      {/* HUD INFERIOR DIREITO — INSPETOR DOSSIÊ NEURAL (ESTILO PAINEL PHILOSOPHY) */}
      <div
        data-hud-panel="true"
        className="absolute bottom-4 right-4 z-30 flex flex-col items-end"
      >
        {!isRightHudOpen ? (
          <button
            type="button"
            onClick={() => setIsRightHudOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#06111B]/88 backdrop-blur-md border border-cyan-400/35 hover:border-cyan-300 rounded-lg text-xs font-medium text-cyan-100 cursor-pointer"
          >
            <PanelRightOpen className="w-4 h-4 text-cyan-300" />
            Abrir Dossiê do Nó
          </button>
        ) : (
          <aside className="w-[min(388px,calc(100vw-2rem))] h-[min(560px,calc(100vh-205px))] bg-[#06111B]/86 backdrop-blur-md border border-cyan-400/25 rounded-xl flex flex-col overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
            <div className="px-4 py-2 border-b border-cyan-400/20 flex items-center justify-between bg-[#040B12]/60">
              <span className="text-[10px] font-mono text-cyan-300/90">
                Dossiê Neural ·{' '}
                {zoomTier === 'macro'
                  ? 'Macro'
                  : zoomTier === 'focus'
                  ? 'Foco'
                  : 'Detalhe Profundo'}
              </span>
              <button
                type="button"
                onClick={() => setIsRightHudOpen(false)}
                aria-label="Minimizar dossiê"
                className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-200 cursor-pointer"
              >
                <PanelRightClose className="w-3.5 h-3.5" />
                Minimizar
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              <AgenticGraphInspector
                selection={selection}
                channels={channels}
                avatars={avatars}
                skills={skills}
                agents={agents}
                zones={zones}
                onSelect={handleSelectAndFocus}
                onAddScriptToChannel={onAddScriptToChannel}
                onNavigateTab={onNavigateTab}
                onOpenZoneForChannel={onOpenZoneForChannel}
                onOpenNewChannelGenerator={onOpenNewChannelGenerator}
              />
            </div>
          </aside>
        )}
      </div>

      {/* HUD INFERIOR ESQUERDO — CONTROLES DE ZOOM & CURVA ESPECTRAL */}
      <div
        data-hud-panel="true"
        className="absolute bottom-4 left-4 z-30 flex items-center gap-2 px-2 py-1.5 bg-[#06111B]/86 backdrop-blur-md border border-cyan-400/25 rounded-lg"
      >
        <svg width="46" height="22" viewBox="0 0 46 22" className="hidden sm:block shrink-0">
          <path
            d="M 1 19 L 8 15 L 15 17 L 23 9 L 31 12 L 38 5 L 45 11 L 45 21 L 1 21 Z"
            fill="rgba(56, 189, 248, 0.16)"
          />
          <path
            d="M 1 19 L 8 15 L 15 17 L 23 9 L 31 12 L 38 5 L 45 11"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.2"
          />
        </svg>
        <div className="hidden sm:block w-px h-4 bg-cyan-400/20" />
        <button
          type="button"
          onClick={() => setZoomSmooth(camera.zoom - 0.16)}
          aria-label="Diminuir zoom"
          className="p-1.5 text-slate-300 hover:text-cyan-200 hover:bg-cyan-500/15 rounded transition-colors cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] font-mono text-cyan-200 tabular-nums min-w-[42px] text-center">
          {Math.round(camera.zoom * 100)}%
        </span>
        <button
          type="button"
          onClick={() => setZoomSmooth(camera.zoom + 0.16)}
          aria-label="Aumentar zoom"
          className="p-1.5 text-slate-300 hover:text-cyan-200 hover:bg-cyan-500/15 rounded transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
        <div className="w-px h-4 bg-cyan-400/20" />
        <button
          type="button"
          onClick={fitAllGraph}
          className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] text-slate-200 hover:text-cyan-100 hover:bg-cyan-500/15 rounded transition-colors cursor-pointer whitespace-nowrap"
        >
          <Maximize2 className="w-3 h-3 text-cyan-300" />
          Visão Total
        </button>
      </div>
    </div>
  );
};
