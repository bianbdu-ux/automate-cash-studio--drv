import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  AgentSpec,
  AvatarVaultSpec,
  DarkChannelBlueprint,
  GraphNodeSpec,
  SkillSpec,
  ViralScript,
} from '../types/studio';
import { SKILLS_LIBRARY } from '../data/skillsData';
import {
  AGENTS_SQUAD,
  GRAPH_NODES,
  LANGGRAPH_PYTHON_CODE,
} from '../data/agentsAndGraphData';
import { GENERATED_CHANNELS } from '../data/generatedChannelsData';
import { STORED_AVATARS } from '../data/avatarsData';

export interface WorkspaceMetaRecord {
  ownerId: string;
  projectName: string;
  affiliateGoal: string;
  pythonGraphCode: string;
  isSeeded: boolean;
}

export interface LoadedProjectDatabase {
  workspace: WorkspaceMetaRecord | null;
  skills: SkillSpec[];
  agents: AgentSpec[];
  graphNodes: GraphNodeSpec[];
  channels: DarkChannelBlueprint[];
  avatars: AvatarVaultSpec[];
  totalScriptsCount: number;
}

// Defensive helpers matching firebase-blueprint.json & firestore.rules verbatim
export function sanitizeId(raw: string): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
  return cleaned.length > 0 ? cleaned : `rec_${Date.now()}`;
}

function scopedDocId(uid: string, entityId: string): string {
  const u = sanitizeId(uid).slice(0, 48);
  const e = sanitizeId(entityId).slice(0, 68);
  return `${u}__${e}`;
}

function clampStr(val: string | undefined | null, maxLen: number, fallback = '-'): string {
  const trimmed = (val ?? '').trim();
  if (!trimmed) return fallback.slice(0, maxLen);
  return trimmed.slice(0, maxLen);
}

function clampStrArray(arr: string[] | undefined, maxItems: number, maxItemLen = 480): string[] {
  if (!Array.isArray(arr)) return [];
  return arr
    .slice(0, maxItems)
    .map((item) => clampStr(String(item), maxItemLen, 'item'));
}

export async function loadProjectDatabase(uid: string): Promise<LoadedProjectDatabase> {
  const cleanUid = sanitizeId(uid);

  // 1. Check sentinel workspace doc (/workspaces/{uid})
  let workspace: WorkspaceMetaRecord | null = null;
  try {
    const wsSnap = await getDoc(doc(db, 'workspaces', cleanUid));
    if (wsSnap.exists()) {
      const d = wsSnap.data();
      workspace = {
        ownerId: d.ownerId,
        projectName: d.projectName,
        affiliateGoal: d.affiliateGoal,
        pythonGraphCode: d.pythonGraphCode,
        isSeeded: Boolean(d.isSeeded),
      };
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `workspaces/${cleanUid}`);
  }

  // 2. Fetch all 5 entity collections scoped by ownerId with limit(50)
  const fetchCollection = async (colName: string) => {
    try {
      const q = query(
        collection(db, colName),
        where('ownerId', '==', cleanUid),
        limit(50)
      );
      return await getDocs(q);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, colName);
    }
  };

  const [skillsSnap, agentsSnap, nodesSnap, channelsSnap, scriptsSnap, avatarsSnap] =
    await Promise.all([
      fetchCollection('skills'),
      fetchCollection('agents'),
      fetchCollection('graph_nodes'),
      fetchCollection('channels'),
      fetchCollection('scripts'),
      fetchCollection('avatars'),
    ]);

  const skills: SkillSpec[] = skillsSnap.docs.map((docSnap) => {
    const d = docSnap.data();
    return {
      id: docSnap.id,
      slug: d.slug,
      filePath: d.filePath,
      title: d.title,
      category: d.category,
      summary: d.summary,
      coreTriggers: d.coreTriggers || [],
      validationChecklist: d.validationChecklist || [],
      markdownContent: d.markdownContent,
    };
  });

  const agents: AgentSpec[] = agentsSnap.docs.map((docSnap) => {
    const d = docSnap.data();
    return {
      id: docSnap.id,
      name: d.name,
      roleTitle: d.roleTitle,
      nodeId: d.nodeId,
      category: d.category,
      attachedSkillIds: d.attachedSkillIds || [],
      readsFromState: d.readsFromState || [],
      writesToState: d.writesToState || [],
      summary: d.summary,
      operationalRules: d.operationalRules || [],
      systemPrompt: d.systemPrompt,
    };
  });

  const graphNodes: GraphNodeSpec[] = nodesSnap.docs.map((docSnap) => {
    const d = docSnap.data();
    return {
      id: d.nodeKey,
      docId: docSnap.id,
      label: d.label,
      sublabel: d.sublabel,
      kind: d.kind,
      x: Number(d.x),
      y: Number(d.y),
      agentId: d.agentRef || undefined,
      stateMutation: d.stateMutation,
      routingLogic: d.routingLogic,
    } as GraphNodeSpec;
  });

  const scriptsByChannel: Record<string, ViralScript[]> = {};
  scriptsSnap.docs.forEach((docSnap) => {
    const d = docSnap.data();
    const chId = d.channelId;
    if (!scriptsByChannel[chId]) scriptsByChannel[chId] = [];
    scriptsByChannel[chId].push({
      id: docSnap.id,
      title: d.title,
      platform: d.platform,
      duration: d.duration,
      triggerUsed: d.triggerUsed,
      hook0to3s: d.hook0to3s,
      retentionLoop12s: d.retentionLoop12s,
      bodyDevelopment: d.bodyDevelopment,
      payoffAndApiBridge: d.payoffAndApiBridge,
      visualDirection: d.visualDirection,
    });
  });

  const loadedAvatars: AvatarVaultSpec[] = avatarsSnap.docs
    .map((docSnap) => {
      const d = docSnap.data();
      const staticMatch = STORED_AVATARS.find(
        (av) => av.handle.toLowerCase() === String(d.handle || '').toLowerCase() || av.avatarNumber === d.avatarNumber
      );
      return {
        id: docSnap.id,
        avatarNumber: d.avatarNumber,
        channelId: d.channelId,
        linkedChannelLabel: staticMatch?.linkedChannelLabel,
        fullName: d.fullName,
        stageName: d.stageName,
        handle: d.handle,
        age: d.age,
        archetype: d.archetype,
        aesthetic: d.aesthetic,
        frontalKeyframeUrl: d.frontalKeyframeUrl,
        candidLifestyleUrl: d.candidLifestyleUrl,
        markdownAssetUrl: d.markdownAssetUrl,
        galleryImages: staticMatch?.galleryImages,
        biometricAnchors: d.biometricAnchors || [],
        scenicProps: d.scenicProps || [],
        voiceSpec: {
          model: d.voiceModel,
          wpm: d.voiceWpm,
          stability: d.voiceStability,
          similarityBoost: d.voiceSimilarity,
          styleExaggeration: d.voiceStyle,
          postProcessing: d.voicePostProcessing,
        },
        masterPrompts: {
          lipSync9x16: d.promptLipSync9x16,
          youtube16x9: d.promptYoutube16x9,
          motionI2V: d.promptMotionI2V,
        },
        extraPrompts: staticMatch?.extraPrompts,
        antiFakeChecklist: d.antiFakeChecklist || [],
        bibleMarkdown: d.bibleMarkdown,
      };
    });

  // Garante que novos Avatares Forenses oficiais (ex.: Avatar 02 Marcelo Ferraz) já apareçam mesmo antes da ressincronização manual
  const avatars: AvatarVaultSpec[] = [...loadedAvatars];
  if (workspace?.isSeeded) {
    for (const staticAv of STORED_AVATARS) {
      const exists = avatars.some(
        (av) =>
          av.handle.toLowerCase() === staticAv.handle.toLowerCase() ||
          av.avatarNumber === staticAv.avatarNumber
      );
      if (!exists) {
        avatars.push(staticAv);
      }
    }
  }
  avatars.sort((a, b) => a.avatarNumber.localeCompare(b.avatarNumber));

  // Filtra eventual registro legado do antigo Canal 03 (@helenaviana.quant) e substitui pelo novo Canal 03 (@marceloferraz.risco)
  const rawChannels: DarkChannelBlueprint[] = channelsSnap.docs
    .filter((docSnap) => {
      const d = docSnap.data();
      return d.handle !== '@helenaviana.quant' && !docSnap.id.endsWith('canal-03-helena-risco');
    })
    .map((docSnap) => {
      const d = docSnap.data();
      const staticChannel = GENERATED_CHANNELS.find(
        (c) =>
          c.handle.toLowerCase() === String(d.handle || '').toLowerCase() ||
          c.numberLabel === d.numberLabel
      );

      // Caso o Firestore ainda contenha o rascunho V1 do Canal 02 ou Canal 04 antes de clicar em Ressincronizar, promove em memória para o Dossiê V2.0
      if (
        staticChannel &&
        ((d.handle === '@autopsiadografico' &&
          d.modeLabel === 'Sem Expert · 100% Dark Storytelling') ||
          (d.handle === '@lab247.sinteticos' &&
            d.modeLabel === 'Sem Expert · 100% Dark Faceless'))
      ) {
        return {
          ...staticChannel,
          id: docSnap.id,
        };
      }

      const linkedAvatar =
        avatars.find((av) => av.channelId === docSnap.id || av.handle === d.handle) ||
        STORED_AVATARS.find((av) => av.handle === d.handle);
      return {
        id: docSnap.id,
        numberLabel: d.numberLabel,
        name: d.name,
        handle: d.handle,
        mode: d.mode,
        modeLabel: d.modeLabel,
        subNiche: d.subNiche,
        platforms: d.platforms || [],
        imageUrl: d.imageUrl,
        secondaryImageUrl:
          linkedAvatar?.candidLifestyleUrl || staticChannel?.secondaryImageUrl,
        imageAlt: d.imageAlt,
        viralThesis: d.viralThesis,
        whyItScalesLtv: d.whyItScalesLtv,
        targetAudience: d.targetAudience,
        personaOrVisualIdentity: {
          headline: d.personaHeadline,
          visualPrompt: d.visualPrompt,
          voiceAndCadence: d.voiceAndCadence,
          editingRhythm: d.editingRhythm,
        },
        derivApiFunnel: {
          leadMagnetName: d.leadMagnetName,
          derivMarketFocus: d.derivMarketFocus,
          apiMechanism: d.apiMechanism,
          stepByStepConversion: d.stepByStepConversion || [],
        },
        viralTriggersApplied: d.viralTriggersApplied || [],
        retentionBenchmarks: {
          hookRate3s: d.hookRate3s,
          avgWatchDuration: d.avgWatchDuration,
          postingCadence: d.postingCadence,
        },
        scripts: scriptsByChannel[docSnap.id] || [],
        forensicDossier: staticChannel?.forensicDossier,
      };
    });

  if (workspace?.isSeeded && rawChannels.length > 0) {
    const marceloStatic = GENERATED_CHANNELS.find((c) => c.id === 'canal-03-marcelo-ferraz');
    const hasMarcelo = rawChannels.some((c) => c.handle === '@marceloferraz.risco');
    if (marceloStatic && !hasMarcelo) {
      rawChannels.push(marceloStatic);
    }
  }

  const channels: DarkChannelBlueprint[] = rawChannels.sort((a, b) =>
    a.numberLabel.localeCompare(b.numberLabel)
  );

  return {
    workspace,
    skills,
    agents,
    graphNodes,
    channels,
    avatars,
    totalScriptsCount: scriptsSnap.size,
  };
}

/**
 * Sincroniza todos os dados base do projeto (Workspace, 4 Skills, 8 Agentes,
 * 9 Nós LangGraph, 4 Canais Dark e 12 Roteiros) no Firestore mediante ação explícita.
 */
export async function seedFullProjectToDatabase(uid: string): Promise<void> {
  const cleanUid = sanitizeId(uid);

  // Verificar quais IDs já existem para usar update (preservando createdAt imutável) ou set (criação inicial)
  const existingIds = new Set<string>();
  try {
    const wsSnap = await getDoc(doc(db, 'workspaces', cleanUid));
    if (wsSnap.exists()) existingIds.add(`workspaces/${cleanUid}`);

    const cols = ['skills', 'agents', 'graph_nodes', 'channels', 'scripts', 'avatars'] as const;
    const snaps = await Promise.all(
      cols.map((c) =>
        getDocs(query(collection(db, c), where('ownerId', '==', cleanUid), limit(50)))
      )
    );
    snaps.forEach((snap, idx) => {
      const colName = cols[idx];
      snap.docs.forEach((d) => existingIds.add(`${colName}/${d.id}`));
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'pre_seed_check');
  }

  // Etapa 1: Salvar Workspace, Skills, Agentes, Nós do Grafo e Canais (e remover antigo Canal 03 legado se existir)
  const batch1 = writeBatch(db);

  const legacyHelenaChannelDocId = scopedDocId(cleanUid, 'canal-03-helena-risco');
  if (existingIds.has(`channels/${legacyHelenaChannelDocId}`)) {
    batch1.delete(doc(db, 'channels', legacyHelenaChannelDocId));
  }
  for (const legacyScriptKey of ['hv-script-1', 'hv-script-2', 'hv-script-3']) {
    const legacyScDocId = scopedDocId(cleanUid, legacyScriptKey);
    if (existingIds.has(`scripts/${legacyScDocId}`)) {
      batch1.delete(doc(db, 'scripts', legacyScDocId));
    }
  }

  const wsRef = doc(db, 'workspaces', cleanUid);
  const wsFields = {
    projectName: 'Deriv Dark Studio — Agentes, Skills & LangGraph',
    affiliateGoal:
      'Escalar LTV perpétuo na afiliação da Deriv através de canais dark e experts de IA conectados à API Oficial (WebSocket v3 e Deriv Bot).',
    pythonGraphCode: clampStr(LANGGRAPH_PYTHON_CODE, 25000),
    isSeeded: true,
    updatedAt: serverTimestamp(),
  };
  if (existingIds.has(`workspaces/${cleanUid}`)) {
    batch1.update(wsRef, wsFields);
  } else {
    batch1.set(wsRef, { ownerId: cleanUid, ...wsFields, createdAt: serverTimestamp() });
  }

  for (const sk of SKILLS_LIBRARY) {
    const skDocId = scopedDocId(cleanUid, sk.id);
    const skRef = doc(db, 'skills', skDocId);
    const skFields = {
      slug: sanitizeId(sk.slug).slice(0, 100),
      filePath: clampStr(sk.filePath, 180),
      title: clampStr(sk.title, 160),
      category: clampStr(sk.category, 120),
      summary: clampStr(sk.summary, 1000),
      coreTriggers: clampStrArray(sk.coreTriggers, 8),
      validationChecklist: clampStrArray(sk.validationChecklist, 8),
      markdownContent: clampStr(sk.markdownContent, 20000),
      updatedAt: serverTimestamp(),
    };
    if (existingIds.has(`skills/${skDocId}`)) {
      batch1.update(skRef, skFields);
    } else {
      batch1.set(skRef, { ownerId: cleanUid, ...skFields, createdAt: serverTimestamp() });
    }
  }

  for (const ag of AGENTS_SQUAD) {
    const agDocId = scopedDocId(cleanUid, ag.id);
    const agRef = doc(db, 'agents', agDocId);
    const agFields = {
      name: clampStr(ag.name, 140),
      roleTitle: clampStr(ag.roleTitle, 200),
      nodeId: sanitizeId(ag.nodeId).slice(0, 100),
      category: ag.category,
      attachedSkillIds: clampStrArray(ag.attachedSkillIds, 8, 120),
      readsFromState: clampStrArray(ag.readsFromState, 10, 120),
      writesToState: clampStrArray(ag.writesToState, 10, 120),
      summary: clampStr(ag.summary, 1200),
      operationalRules: clampStrArray(ag.operationalRules, 8),
      systemPrompt: clampStr(ag.systemPrompt, 8000),
      updatedAt: serverTimestamp(),
    };
    if (existingIds.has(`agents/${agDocId}`)) {
      batch1.update(agRef, agFields);
    } else {
      batch1.set(agRef, { ownerId: cleanUid, ...agFields, createdAt: serverTimestamp() });
    }
  }

  for (const gn of GRAPH_NODES) {
    const gnDocId = scopedDocId(cleanUid, gn.id);
    const gnRef = doc(db, 'graph_nodes', gnDocId);
    const gnFields = {
      nodeKey: sanitizeId(gn.id).slice(0, 100),
      label: clampStr(gn.label, 100),
      sublabel: clampStr(gn.sublabel, 120),
      kind: gn.kind,
      x: Number(gn.x),
      y: Number(gn.y),
      agentRef: gn.agentId ? clampStr(scopedDocId(cleanUid, gn.agentId), 128, '') : '',
      stateMutation: clampStr(gn.stateMutation, 600),
      routingLogic: clampStr(gn.routingLogic, 600),
      updatedAt: serverTimestamp(),
    };
    if (existingIds.has(`graph_nodes/${gnDocId}`)) {
      batch1.update(gnRef, gnFields);
    } else {
      batch1.set(gnRef, { ownerId: cleanUid, ...gnFields, createdAt: serverTimestamp() });
    }
  }

  const channelIdMap: { channelDocId: string; scripts: ViralScript[] }[] = [];

  for (const ch of GENERATED_CHANNELS) {
    const chDocId = scopedDocId(cleanUid, ch.id);
    const chRef = doc(db, 'channels', chDocId);
    channelIdMap.push({ channelDocId: chDocId, scripts: ch.scripts });

    const chFields = {
      numberLabel: clampStr(ch.numberLabel, 16),
      name: clampStr(ch.name, 140),
      handle: clampStr(ch.handle, 80),
      mode: ch.mode,
      modeLabel: clampStr(ch.modeLabel, 80),
      subNiche: clampStr(ch.subNiche, 240),
      platforms: clampStrArray(ch.platforms, 6, 100),
      imageUrl: clampStr(ch.imageUrl, 400),
      imageAlt: clampStr(ch.imageAlt, 400),
      viralThesis: clampStr(ch.viralThesis, 1200),
      whyItScalesLtv: clampStr(ch.whyItScalesLtv, 1200),
      targetAudience: clampStr(ch.targetAudience, 800),
      personaHeadline: clampStr(ch.personaOrVisualIdentity.headline, 300),
      visualPrompt: clampStr(ch.personaOrVisualIdentity.visualPrompt, 2500),
      voiceAndCadence: clampStr(ch.personaOrVisualIdentity.voiceAndCadence, 800),
      editingRhythm: clampStr(ch.personaOrVisualIdentity.editingRhythm, 1000),
      leadMagnetName: clampStr(ch.derivApiFunnel.leadMagnetName, 240),
      derivMarketFocus: clampStr(ch.derivApiFunnel.derivMarketFocus, 240),
      apiMechanism: clampStr(ch.derivApiFunnel.apiMechanism, 1200),
      stepByStepConversion: clampStrArray(ch.derivApiFunnel.stepByStepConversion, 6),
      viralTriggersApplied: clampStrArray(ch.viralTriggersApplied, 8),
      hookRate3s: clampStr(ch.retentionBenchmarks.hookRate3s, 60),
      avgWatchDuration: clampStr(ch.retentionBenchmarks.avgWatchDuration, 80),
      postingCadence: clampStr(ch.retentionBenchmarks.postingCadence, 140),
      updatedAt: serverTimestamp(),
    };
    if (existingIds.has(`channels/${chDocId}`)) {
      batch1.update(chRef, chFields);
    } else {
      batch1.set(chRef, { ownerId: cleanUid, ...chFields, createdAt: serverTimestamp() });
    }
  }

  try {
    await batch1.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed_core_entities');
  }

  // Etapa 2: Salvar Roteiros após os documentos de /channels existirem (cumprindo regra relacional exists/get)
  const batch2 = writeBatch(db);
  for (const item of channelIdMap) {
    for (const sc of item.scripts) {
      const scDocId = scopedDocId(cleanUid, sc.id);
      const scRef = doc(db, 'scripts', scDocId);
      const scFields = {
        title: clampStr(sc.title, 180),
        platform: clampStr(sc.platform, 100),
        duration: clampStr(sc.duration, 60),
        triggerUsed: clampStr(sc.triggerUsed, 140),
        hook0to3s: clampStr(sc.hook0to3s, 500),
        retentionLoop12s: clampStr(sc.retentionLoop12s, 600),
        bodyDevelopment: clampStr(sc.bodyDevelopment, 2000),
        payoffAndApiBridge: clampStr(sc.payoffAndApiBridge, 600),
        visualDirection: clampStr(sc.visualDirection, 1200),
        updatedAt: serverTimestamp(),
      };
      if (existingIds.has(`scripts/${scDocId}`)) {
        batch2.update(scRef, scFields);
      } else {
        batch2.set(scRef, {
          ownerId: cleanUid,
          channelId: item.channelDocId,
          ...scFields,
          createdAt: serverTimestamp(),
        });
      }
    }
  }

    for (const av of STORED_AVATARS) {
      const avDocId = scopedDocId(cleanUid, av.id);
      const linkedChannelDocId = scopedDocId(cleanUid, av.channelId);
      const avRef = doc(db, 'avatars', avDocId);
      const avFields = {
        avatarNumber: clampStr(av.avatarNumber, 16),
        fullName: clampStr(av.fullName, 140),
        stageName: clampStr(av.stageName, 160),
        handle: clampStr(av.handle, 80),
        age: clampStr(av.age, 40),
        archetype: clampStr(av.archetype, 200),
        aesthetic: clampStr(av.aesthetic, 240),
        frontalKeyframeUrl: clampStr(av.frontalKeyframeUrl, 400),
        candidLifestyleUrl: clampStr(av.candidLifestyleUrl, 400),
        markdownAssetUrl: clampStr(av.markdownAssetUrl, 400),
        biometricAnchors: clampStrArray(av.biometricAnchors, 10),
        scenicProps: clampStrArray(av.scenicProps, 10),
        voiceModel: clampStr(av.voiceSpec.model, 120),
        voiceWpm: clampStr(av.voiceSpec.wpm, 140),
        voiceStability: clampStr(av.voiceSpec.stability, 60),
        voiceSimilarity: clampStr(av.voiceSpec.similarityBoost, 60),
        voiceStyle: clampStr(av.voiceSpec.styleExaggeration, 80),
        voicePostProcessing: clampStr(av.voiceSpec.postProcessing, 240),
        promptLipSync9x16: clampStr(av.masterPrompts.lipSync9x16, 3000),
        promptYoutube16x9: clampStr(av.masterPrompts.youtube16x9, 3000),
        promptMotionI2V: clampStr(av.masterPrompts.motionI2V, 2000),
        antiFakeChecklist: clampStrArray(av.antiFakeChecklist, 10),
        bibleMarkdown: clampStr(av.bibleMarkdown, 40000),
        updatedAt: serverTimestamp(),
      };
      if (existingIds.has(`avatars/${avDocId}`)) {
        batch2.update(avRef, avFields);
      } else {
        batch2.set(avRef, {
          ownerId: cleanUid,
          channelId: linkedChannelDocId,
          ...avFields,
          createdAt: serverTimestamp(),
        });
      }
    }

  try {
    await batch2.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch_seed_scripts_and_avatars');
  }
}

export async function saveChannelWithScriptsToDb(
  uid: string,
  channel: DarkChannelBlueprint
): Promise<DarkChannelBlueprint> {
  const cleanUid = sanitizeId(uid);
  const chDocId = channel.id.startsWith(`${cleanUid}__`)
    ? sanitizeId(channel.id)
    : scopedDocId(cleanUid, channel.id);

  try {
    await setDoc(doc(db, 'channels', chDocId), {
      ownerId: cleanUid,
      numberLabel: clampStr(channel.numberLabel, 16),
      name: clampStr(channel.name, 140),
      handle: clampStr(channel.handle, 80),
      mode: channel.mode,
      modeLabel: clampStr(channel.modeLabel, 80),
      subNiche: clampStr(channel.subNiche, 240),
      platforms: clampStrArray(channel.platforms, 6, 100),
      imageUrl: clampStr(channel.imageUrl, 400),
      imageAlt: clampStr(channel.imageAlt, 400),
      viralThesis: clampStr(channel.viralThesis, 1200),
      whyItScalesLtv: clampStr(channel.whyItScalesLtv, 1200),
      targetAudience: clampStr(channel.targetAudience, 800),
      personaHeadline: clampStr(channel.personaOrVisualIdentity.headline, 300),
      visualPrompt: clampStr(channel.personaOrVisualIdentity.visualPrompt, 2500),
      voiceAndCadence: clampStr(channel.personaOrVisualIdentity.voiceAndCadence, 800),
      editingRhythm: clampStr(channel.personaOrVisualIdentity.editingRhythm, 1000),
      leadMagnetName: clampStr(channel.derivApiFunnel.leadMagnetName, 240),
      derivMarketFocus: clampStr(channel.derivApiFunnel.derivMarketFocus, 240),
      apiMechanism: clampStr(channel.derivApiFunnel.apiMechanism, 1200),
      stepByStepConversion: clampStrArray(channel.derivApiFunnel.stepByStepConversion, 6),
      viralTriggersApplied: clampStrArray(channel.viralTriggersApplied, 8),
      hookRate3s: clampStr(channel.retentionBenchmarks.hookRate3s, 60),
      avgWatchDuration: clampStr(channel.retentionBenchmarks.avgWatchDuration, 80),
      postingCadence: clampStr(channel.retentionBenchmarks.postingCadence, 140),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `channels/${chDocId}`);
  }

  const savedScripts: ViralScript[] = [];
  if (channel.scripts.length > 0) {
    const batch = writeBatch(db);
    for (const sc of channel.scripts) {
      const scDocId = scopedDocId(cleanUid, sc.id);
      savedScripts.push({ ...sc, id: scDocId });
      batch.set(doc(db, 'scripts', scDocId), {
        ownerId: cleanUid,
        channelId: chDocId,
        title: clampStr(sc.title, 180),
        platform: clampStr(sc.platform, 100),
        duration: clampStr(sc.duration, 60),
        triggerUsed: clampStr(sc.triggerUsed, 140),
        hook0to3s: clampStr(sc.hook0to3s, 500),
        retentionLoop12s: clampStr(sc.retentionLoop12s, 600),
        bodyDevelopment: clampStr(sc.bodyDevelopment, 2000),
        payoffAndApiBridge: clampStr(sc.payoffAndApiBridge, 600),
        visualDirection: clampStr(sc.visualDirection, 1200),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    try {
      await batch.commit();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'scripts');
    }
  }

  return {
    ...channel,
    id: chDocId,
    scripts: savedScripts,
  };
}

export async function saveSingleScriptToDb(
  uid: string,
  channelId: string,
  script: ViralScript
): Promise<ViralScript> {
  const cleanUid = sanitizeId(uid);
  const cleanChannelId = channelId.startsWith(`${cleanUid}__`)
    ? sanitizeId(channelId)
    : scopedDocId(cleanUid, channelId);
  const scDocId = scopedDocId(cleanUid, script.id);

  try {
    await setDoc(doc(db, 'scripts', scDocId), {
      ownerId: cleanUid,
      channelId: cleanChannelId,
      title: clampStr(script.title, 180),
      platform: clampStr(script.platform, 100),
      duration: clampStr(script.duration, 60),
      triggerUsed: clampStr(script.triggerUsed, 140),
      hook0to3s: clampStr(script.hook0to3s, 500),
      retentionLoop12s: clampStr(script.retentionLoop12s, 600),
      bodyDevelopment: clampStr(script.bodyDevelopment, 2000),
      payoffAndApiBridge: clampStr(script.payoffAndApiBridge, 600),
      visualDirection: clampStr(script.visualDirection, 1200),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `scripts/${scDocId}`);
  }

  return { ...script, id: scDocId };
}

export async function updateSkillContentInDb(
  skillDocId: string,
  updates: { title: string; summary: string; markdownContent: string }
): Promise<void> {
  const cleanId = sanitizeId(skillDocId);
  try {
    await updateDoc(doc(db, 'skills', cleanId), {
      title: clampStr(updates.title, 160),
      summary: clampStr(updates.summary, 1000),
      markdownContent: clampStr(updates.markdownContent, 20000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `skills/${cleanId}`);
  }
}

export async function createNewSkillInDb(
  uid: string,
  input: { slug: string; title: string; category: string; summary: string; markdownContent: string }
): Promise<SkillSpec> {
  const cleanUid = sanitizeId(uid);
  const cleanSlug = sanitizeId(input.slug).slice(0, 80);
  const docId = scopedDocId(cleanUid, `sk_${cleanSlug}_${Date.now()}`);
  const filePath = `/skills/${cleanSlug}/SKILL.md`;

  const payload = {
    ownerId: cleanUid,
    slug: cleanSlug,
    filePath: clampStr(filePath, 180),
    title: clampStr(input.title, 160),
    category: clampStr(input.category, 120),
    summary: clampStr(input.summary, 1000),
    coreTriggers: ['Gancho 0-3s validado', 'Ponte ética API Deriv'],
    validationChecklist: ['Zero termos de shadowban financeiro'],
    markdownContent: clampStr(input.markdownContent, 20000),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'skills', docId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `skills/${docId}`);
  }

  return {
    id: docId,
    slug: payload.slug,
    filePath: payload.filePath,
    title: payload.title,
    category: payload.category,
    summary: payload.summary,
    coreTriggers: payload.coreTriggers,
    validationChecklist: payload.validationChecklist,
    markdownContent: payload.markdownContent,
  };
}

export async function updateAgentPromptInDb(
  agentDocId: string,
  updates: { name: string; summary: string; systemPrompt: string }
): Promise<void> {
  const cleanId = sanitizeId(agentDocId);
  try {
    await updateDoc(doc(db, 'agents', cleanId), {
      name: clampStr(updates.name, 140),
      summary: clampStr(updates.summary, 1200),
      systemPrompt: clampStr(updates.systemPrompt, 8000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `agents/${cleanId}`);
  }
}

export async function updateChannelThesisInDb(
  channelDocId: string,
  updates: { name: string; viralThesis: string; leadMagnetName: string; visualPrompt: string }
): Promise<void> {
  const cleanId = sanitizeId(channelDocId);
  try {
    await updateDoc(doc(db, 'channels', cleanId), {
      name: clampStr(updates.name, 140),
      viralThesis: clampStr(updates.viralThesis, 1200),
      leadMagnetName: clampStr(updates.leadMagnetName, 240),
      visualPrompt: clampStr(updates.visualPrompt, 2500),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `channels/${cleanId}`);
  }
}

export async function updateWorkspaceMetaInDb(
  uid: string,
  updates: { projectName: string; affiliateGoal: string; pythonGraphCode: string }
): Promise<void> {
  const cleanUid = sanitizeId(uid);
  try {
    await updateDoc(doc(db, 'workspaces', cleanUid), {
      projectName: clampStr(updates.projectName, 140),
      affiliateGoal: clampStr(updates.affiliateGoal, 600),
      pythonGraphCode: clampStr(updates.pythonGraphCode, 25000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `workspaces/${cleanUid}`);
  }
}

export async function updateAvatarInDb(
  avatarDocId: string,
  updates: {
    stageName: string;
    archetype: string;
    promptLipSync9x16: string;
    bibleMarkdown: string;
  }
): Promise<void> {
  const cleanId = sanitizeId(avatarDocId);
  try {
    await updateDoc(doc(db, 'avatars', cleanId), {
      stageName: clampStr(updates.stageName, 160),
      archetype: clampStr(updates.archetype, 200),
      promptLipSync9x16: clampStr(updates.promptLipSync9x16, 3000),
      bibleMarkdown: clampStr(updates.bibleMarkdown, 40000),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `avatars/${cleanId}`);
  }
}

export async function deleteRecordFromDb(
  collectionName: 'skills' | 'agents' | 'channels' | 'scripts' | 'avatars',
  docId: string
): Promise<void> {
  const cleanId = sanitizeId(docId);
  try {
    await deleteDoc(doc(db, collectionName, cleanId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${cleanId}`);
  }
}
