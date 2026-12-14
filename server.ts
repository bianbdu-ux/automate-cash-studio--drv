import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      'Chave GEMINI_API_KEY não encontrada no servidor. Verifique o painel Settings > Secrets.'
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.post('/api/langgraph/generate-channel', async (req, res) => {
    try {
      const {
        mode = 'expert_ia',
        customAngle = 'Automação de gestão de risco e bots em Índices Sintéticos 24/7',
        targetPlatform = 'TikTok & YouTube Shorts',
        derivFocus = 'API WebSocket Oficial Deriv + Índices Sintéticos 24/7',
      } = req.body || {};

      const ai = getAiClient();

      const systemInstruction = `Você é o motor de execução LangGraph do Deriv Dark Studio em Português do Brasil.
Você executa em sequência determinística os nós:
1. orchestrator_supervisor
2. trend_arbitrage_scout (aplicando a Skill dark-channel-viral-engine)
3. ${mode === 'expert_ia' ? 'ai_expert_forge (Expert Sintético com IA Leica 35mm, regra 35% avatar / 65% B-Roll)' : 'faceless_visual_forge (100% Dark Faceless com timelapses, dados e storytelling)'}
4. viral_hook_scriptwriter (ganchos 0-3s <= 14 palavras, loop Zeigarnik aos 12s, cortes a cada 4.5s)
5. deriv_api_funnel_architect (funil ético de altíssimo LTV usando API Token oficial da Deriv, Conta Demo -> Real, DBot XML ou Python WebSocket)
6. retention_compliance_critic (zero promessa de lucro fácil ou dinheiro garantido; vocabulário técnico de engenharia, estatística e automação para blindar contra shadowban no TikTok e YouTube).

Gere um canal dark inédito, extremamente concreto, pronto para produção imediata, com 2 roteiros virais completos.`;

      const prompt = `Crie um novo blueprint completo de canal dark para afiliação de longo prazo da Deriv:
- Modalidade escolhida: ${mode === 'expert_ia' ? 'Com Expert de IA (Persona sintética realista)' : 'Sem Expert (100% Dark Faceless)'}
- Ângulo / Tese desejada: ${customAngle}
- Plataformas foco: ${targetPlatform}
- Foco no ecossistema Deriv: ${derivFocus}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              executionTrace: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    nodeId: { type: Type.STRING },
                    nodeLabel: { type: Type.STRING },
                    outputSummary: { type: Type.STRING },
                  },
                  required: ['nodeId', 'nodeLabel', 'outputSummary'],
                },
              },
              name: { type: Type.STRING },
              handle: { type: Type.STRING },
              subNiche: { type: Type.STRING },
              platforms: { type: Type.ARRAY, items: { type: Type.STRING } },
              viralThesis: { type: Type.STRING },
              whyItScalesLtv: { type: Type.STRING },
              targetAudience: { type: Type.STRING },
              personaHeadline: { type: Type.STRING },
              visualPrompt: { type: Type.STRING },
              voiceAndCadence: { type: Type.STRING },
              editingRhythm: { type: Type.STRING },
              leadMagnetName: { type: Type.STRING },
              derivMarketFocus: { type: Type.STRING },
              apiMechanism: { type: Type.STRING },
              stepByStepConversion: { type: Type.ARRAY, items: { type: Type.STRING } },
              viralTriggersApplied: { type: Type.ARRAY, items: { type: Type.STRING } },
              hookRate3s: { type: Type.STRING },
              avgWatchDuration: { type: Type.STRING },
              postingCadence: { type: Type.STRING },
              scripts: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    platform: { type: Type.STRING },
                    duration: { type: Type.STRING },
                    triggerUsed: { type: Type.STRING },
                    hook0to3s: { type: Type.STRING },
                    retentionLoop12s: { type: Type.STRING },
                    bodyDevelopment: { type: Type.STRING },
                    payoffAndApiBridge: { type: Type.STRING },
                    visualDirection: { type: Type.STRING },
                  },
                  required: [
                    'title',
                    'platform',
                    'duration',
                    'triggerUsed',
                    'hook0to3s',
                    'retentionLoop12s',
                    'bodyDevelopment',
                    'payoffAndApiBridge',
                    'visualDirection',
                  ],
                },
              },
            },
            required: [
              'executionTrace',
              'name',
              'handle',
              'subNiche',
              'platforms',
              'viralThesis',
              'whyItScalesLtv',
              'targetAudience',
              'personaHeadline',
              'visualPrompt',
              'voiceAndCadence',
              'editingRhythm',
              'leadMagnetName',
              'derivMarketFocus',
              'apiMechanism',
              'stepByStepConversion',
              'viralTriggersApplied',
              'hookRate3s',
              'avgWatchDuration',
              'postingCadence',
              'scripts',
            ],
          },
        },
      });

      const rawJson = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawJson);

      const fallbackImage =
        mode === 'expert_ia'
          ? '/src/assets/images/channel_quant_expert_1797052797666.jpg'
          : '/src/assets/images/channel_faceless_volatility_1797052795435.jpg';

      const channel = {
        id: `canal-ia-${Date.now()}`,
        numberLabel: 'IA',
        name: parsed.name,
        handle: parsed.handle,
        mode: mode === 'expert_ia' ? 'expert_ia' : 'faceless_dark',
        modeLabel: mode === 'expert_ia' ? 'Com Expert de IA' : 'Sem Expert · 100% Dark Faceless',
        subNiche: parsed.subNiche,
        platforms: parsed.platforms,
        imageUrl: fallbackImage,
        imageAlt: parsed.personaHeadline,
        viralThesis: parsed.viralThesis,
        whyItScalesLtv: parsed.whyItScalesLtv,
        targetAudience: parsed.targetAudience,
        personaOrVisualIdentity: {
          headline: parsed.personaHeadline,
          visualPrompt: parsed.visualPrompt,
          voiceAndCadence: parsed.voiceAndCadence,
          editingRhythm: parsed.editingRhythm,
        },
        derivApiFunnel: {
          leadMagnetName: parsed.leadMagnetName,
          derivMarketFocus: parsed.derivMarketFocus,
          apiMechanism: parsed.apiMechanism,
          stepByStepConversion: parsed.stepByStepConversion,
        },
        viralTriggersApplied: parsed.viralTriggersApplied,
        retentionBenchmarks: {
          hookRate3s: parsed.hookRate3s,
          avgWatchDuration: parsed.avgWatchDuration,
          postingCadence: parsed.postingCadence,
        },
        scripts: (parsed.scripts || []).map((s: Record<string, string>, idx: number) => ({
          id: `gen-script-${Date.now()}-${idx}`,
          ...s,
        })),
      };

      res.json({
        channel,
        executionTrace: parsed.executionTrace || [],
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Falha ao executar o grafo de geração de canal.';
      console.error('Erro em /api/langgraph/generate-channel:', error);
      res.status(500).json({ error: message });
    }
  });

  app.post('/api/langgraph/generate-script', async (req, res) => {
    try {
      const { channelName, mode, viralThesis, leadMagnetName, topicIdea } = req.body || {};
      const ai = getAiClient();

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Gere 1 novo roteiro viral curto (45s-60s) auditado pelo Critic Gate Anti-Shadowban para o canal "${channelName}" (${mode}).
Tese do canal: ${viralThesis}
Isca conectada à API Deriv: ${leadMagnetName}
Ideia / Tema específico pedido: ${topicIdea || 'Experimento comparando execução emocional vs regra automatizada na API oficial em conta Demo'}`,
        config: {
          systemInstruction:
            'Você é o nó viral_hook_scriptwriter + retention_compliance_critic do LangGraph. Aplique gancho 0-3s com menos de 14 palavras, loop aberto Zeigarnik aos 12s, prova mecânica clara e ponte sutil para o artefato gratuito conectado à API oficial da Deriv. Proibido prometer dinheiro fácil.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              platform: { type: Type.STRING },
              duration: { type: Type.STRING },
              triggerUsed: { type: Type.STRING },
              hook0to3s: { type: Type.STRING },
              retentionLoop12s: { type: Type.STRING },
              bodyDevelopment: { type: Type.STRING },
              payoffAndApiBridge: { type: Type.STRING },
              visualDirection: { type: Type.STRING },
            },
            required: [
              'title',
              'platform',
              'duration',
              'triggerUsed',
              'hook0to3s',
              'retentionLoop12s',
              'bodyDevelopment',
              'payoffAndApiBridge',
              'visualDirection',
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        script: {
          id: `custom-script-${Date.now()}`,
          ...parsed,
        },
      });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Falha ao gerar novo roteiro viral.';
      console.error('Erro em /api/langgraph/generate-script:', error);
      res.status(500).json({ error: message });
    }
  });

  const distPath = path.resolve(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distPath);

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Deriv Dark Studio rodando em http://0.0.0.0:${PORT}`);
  });
}

startServer();
