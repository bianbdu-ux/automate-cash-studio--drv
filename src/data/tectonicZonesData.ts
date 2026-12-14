import { TectonicChannelZone } from '../types/studio';

export const TECTONIC_ZONES_STORAGE_KEY = 'deriv_tectonic_zones_v1';

export const TECTONIC_ZONES_DEFAULT: TectonicChannelZone[] = [
  {
    zoneId: 'zone-01-alpha-lucas',
    zoneCode: 'ZONA-01',
    plateName: 'Placa Alpha · Dev Noturno Python',
    channelId: 'canal-01-lucas-quant',
    channelHandle: '@lucasquant.api',
    channelTitle: 'Lucas Quant · O Rebelde do Código',
    namespaceDir: '/zones/zona_01_lucas_quant/',
    checkpointThreadPrefix: 'zone01_lucas_isolated',
    airGapGuarantee:
      'Memória LangGraph exclusiva, seed vocal noturno (158 WPM), container Dolphin{anty} São Paulo Vivo Fibra e fila OpenBot isolada sem compartilhamento de IP ou léxico com os demais canais.',
    shortEngineSummary:
      'Pipeline vertical 9:16 (50s–56s): Avatar iPhone 24mm noturno (35%) + B-Roll terminal WebSocket 38ms (65%) com corte seco a cada 4.2s.',
    longEngineSummary:
      'Pipeline horizontal 16:9 (10m–14m): Tutorial mão na massa no Google Colab construindo conector WebSocket v3 + geração guiada do API Token Demo.',
    squadAgents: [
      {
        id: 'z1-short-1',
        track: 'short_9x16',
        stepOrder: 1,
        agentName: 'Radar Noturno Anti-Clique Manual',
        role: 'Extração de dor biológica (23h30 / 450ms) vs. código Python (38ms)',
        automatedProcess:
          'Gera pauta diária contrastando overtrading noturno humano com subscrição limpa no endpoint R_75 / 1HZ100V.',
        inputStateKey: 'zone01.short_topic_seed',
        outputStateKey: 'zone01.short_hook_contract',
        runtimeCadence: 'Diário · 20:30 BRT',
        active: true,
      },
      {
        id: 'z1-short-2',
        track: 'short_9x16',
        stepOrder: 2,
        agentName: 'Diretor Lip-Sync 24mm + B-Roll Colab',
        role: 'Montagem híbrida 35% Avatar Lucas / 65% Terminal Real',
        automatedProcess:
          'Acopla keyframe frontal noturno com gravação vertical nítida de logs JSON do WebSocket v3 sem bokeh artificial.',
        inputStateKey: 'zone01.short_hook_contract',
        outputStateKey: 'zone01.short_timeline_9x16',
        runtimeCadence: 'Diário · 21:00 BRT',
        active: true,
      },
      {
        id: 'z1-short-3',
        track: 'short_9x16',
        stepOrder: 3,
        agentName: 'Engenheiro Vocal & Foley de Apartamento',
        role: 'Síntese ElevenLabs (Stability 62%) + Room Tone -48dB',
        automatedProcess:
          'Aplica reverb curto de sala real (3.5%), cliques de teclado mecânico e legendas dinâmicas na zona segura.',
        inputStateKey: 'zone01.short_timeline_9x16',
        outputStateKey: 'zone01.short_master_clean',
        runtimeCadence: 'Diário · 21:30 BRT',
        active: true,
      },
      {
        id: 'z1-short-4',
        track: 'short_9x16',
        stepOrder: 4,
        agentName: 'Auditor Anti-Ban & Sanitizador EXIF',
        role: 'Bloqueio de termos financeiros proibidos + limpeza MD5',
        automatedProcess:
          'Verifica gancho <= 14 palavras, remove metadados de render IA e entrega MP4 único ao worker OpenBot.',
        inputStateKey: 'zone01.short_master_clean',
        outputStateKey: 'zone01.openbot_short_ready',
        runtimeCadence: 'Pré-disparo OpenBot',
        active: true,
      },
      {
        id: 'z1-long-1',
        track: 'long_16x9',
        stepOrder: 1,
        agentName: 'Arquiteto de Capítulos Colab (12 min)',
        role: 'Estruturação didática de vídeo longo YouTube 16:9',
        automatedProcess:
          'Divide o episódio em: Prova de Latência Ao Vivo (0-2m), Código Python Comentado (2-8m), Trava de Stop no Script (8-11m) e Setup Demo Token (11-13m).',
        inputStateKey: 'zone01.weekly_colab_notebook',
        outputStateKey: 'zone01.long_chapter_script',
        runtimeCadence: 'Semanal · Terça 14:00',
        active: true,
      },
      {
        id: 'z1-long-2',
        track: 'long_16x9',
        stepOrder: 2,
        agentName: 'Gravador de Sessão WebSocket & Benchmark',
        role: 'Captura 1920x1080 60fps do terminal + gráfico de ticks',
        automatedProcess:
          'Executa script real na Conta Demo medindo ping médio (38ms) e exporta capítulos sincronizados com Picture-in-Picture do Lucas.',
        inputStateKey: 'zone01.long_chapter_script',
        outputStateKey: 'zone01.long_widescreen_cut',
        runtimeCadence: 'Semanal · Quarta 16:00',
        active: true,
      },
      {
        id: 'z1-long-3',
        track: 'long_16x9',
        stepOrder: 3,
        agentName: 'Empacotador de Repositório & Ponte LTV',
        role: 'Sincronização Notebook .ipynb + Guia Token Deriv',
        automatedProcess:
          'Atualiza links parametrizados (?utm_source=zona01_yt_long) para o Kit Starter Colab exigindo API Token oficial Read/Trade.',
        inputStateKey: 'zone01.long_widescreen_cut',
        outputStateKey: 'zone01.long_funnel_bundle',
        runtimeCadence: 'Semanal · Quinta 10:00',
        active: true,
      },
      {
        id: 'z1-long-4',
        track: 'long_16x9',
        stepOrder: 4,
        agentName: 'Especialista SEO Quant & Thumbnail Realista',
        role: 'Empacotamento 16:9 de alto CTR para devs/traders',
        automatedProcess:
          'Gera título técnico sem clickbait de guru, capítulos com timestamps e agenda upload via CDP isolado.',
        inputStateKey: 'zone01.long_funnel_bundle',
        outputStateKey: 'zone01.openbot_long_ready',
        runtimeCadence: 'Semanal · Quinta 19:00',
        active: true,
      },
    ],
    antiDetect: {
      vmCode: 'VM-ALPHA-01',
      browserEngine: 'Dolphin{anty}',
      profileId: 'dlp_br_sp_98412_lucas',
      proxyEndpoint: 'socks5://br-sp-static-01.residencial.local:10801',
      proxyRegionAndAsn: 'São Paulo, BR · ASN Vivo Fibra Residencial Dedicado',
      hardwareFingerprint: 'macOS Sonoma M2 · WebGL Apple GPU · Canvas Noise Seed #A109 · 16GB',
      cdpWebSocketUrl: 'ws://127.0.0.1:9221/devtools/browser/zone01-alpha',
      cookieVaultPath: '/zones/zona_01_lucas_quant/.vault/cookies_encrypted.json',
      timezoneAndLocale: 'America/Sao_Paulo (UTC-3) · pt-BR',
      isolationRules: [
        'Proibido abrir contas @lab247, @marceloferraz ou @autopsia neste profileId.',
        'IP Residencial fixo dedicado exclusivamente à persona Lucas Quant (TikTok + YouTube + Google Colab).',
        'Limpeza automática de metadados FFmpeg/IA e re-hash SHA256 antes de cada upload OpenBot.',
      ],
    },
    openBotJobs: [
      {
        id: 'ob-z1-1',
        track: 'short_9x16',
        seriesOrFormat: 'Manifesto 23h30 · Python 38ms vs. Clique Humano',
        targetPlatform: 'TikTok + YouTube Shorts',
        cronExpression: '25 22 * * *',
        humanWindowLabel: 'Diário · 22:25 BRT',
        jitterWindowMin: 11,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Agendado',
      },
      {
        id: 'ob-z1-2',
        track: 'short_9x16',
        seriesOrFormat: 'Teste do if/else · B-Roll Google Colab R_75',
        targetPlatform: 'Instagram Reels + TikTok',
        cronExpression: '40 12 * * 1,3,5',
        humanWindowLabel: 'Seg/Qua/Sex · 12:40 BRT',
        jitterWindowMin: 8,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Pronto CDP',
      },
      {
        id: 'ob-z1-3',
        track: 'long_16x9',
        seriesOrFormat: 'Tutorial Completo Colab + Conector WebSocket v3 (12m)',
        targetPlatform: 'YouTube Longo 16:9',
        cronExpression: '00 20 * * 4',
        humanWindowLabel: 'Quinta-feira · 20:00 BRT',
        jitterWindowMin: 6,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Fila Render',
      },
    ],
    metrics: {
      shortsTargetWeek: 7,
      shortsCompletedWeek: 6,
      longsTargetWeek: 1,
      longsCompletedWeek: 1,
      hookRate3sPct: 78.4,
      avgRetentionPct: 86.2,
      bioCtrPct: 4.8,
      demoApiTokens7d: 142,
      activeLtvAccounts: 39,
    },
    customModules: [
      {
        id: 'mod-z1-1',
        name: 'Validador Automático de Notebooks Colab',
        category: 'Auditoria API',
        targetTrack: 'Longos 16:9',
        endpointOrScript: 'python zones/zona_01/tools/verify_colab_websocket.py',
        notes: 'Testa diariamente se o endpoint wss://ws.derivws.com/websockets/v3 responde < 50ms nos scripts da isca.',
        enabled: true,
      },
    ],
  },
  {
    zoneId: 'zone-02-beta-lab247',
    zoneCode: 'ZONA-02',
    plateName: 'Placa Beta · Captura Fantasma DBot 9:16',
    channelId: 'canal-02-lab-247',
    channelHandle: '@lab247.sinteticos',
    channelTitle: 'Laboratório 24/7 · Tela Pura DBot',
    namespaceDir: '/zones/zona_02_lab247_sinteticos/',
    checkpointThreadPrefix: 'zone02_lab247_isolated',
    airGapGuarantee:
      'Zero geração de rosto IA. Captura 100% tela real Chrome --app=https://app.deriv.com/bot em inglês universal com 2 perfis Anti-Detect separados (Sub-Container PT-BR e Sub-Container ES-LATAM).',
    shortEngineSummary:
      'Pipeline vertical nativo 1080x1920: OBS 2fps -> Timelapse 60fps (30x) gerando Clean_Master.mp4 duplicado em Português e Espanhol.',
    longEngineSummary:
      'Pipeline horizontal 16:9 (9m–15m): Auditoria completa de 12 horas de ciclos XML no Deriv Bot + tutorial passo a passo do Scanner WebSocket 24/7.',
    squadAgents: [
      {
        id: 'z2-short-1',
        track: 'short_9x16',
        stepOrder: 1,
        agentName: 'Roteirista das 3 Séries de Ouro (50s)',
        role: 'Sábado Mercado Fechado · Anti-Martingale · Scanner 38ms',
        automatedProcess:
          'Seleciona a série do dia com gancho temporal ("Sábado, 02:40 da manhã, B3 fechada") e timecodes exatos de zoom nos blocos XML.',
        inputStateKey: 'zone02.scanner_volatility_snapshot',
        outputStateKey: 'zone02.bilingual_script_50s',
        runtimeCadence: '2x ao dia · 09:00 e 19:00',
        active: true,
      },
      {
        id: 'z2-short-2',
        track: 'short_9x16',
        stepOrder: 2,
        agentName: 'Operador OBS Captura Fantasma (2fps -> 60fps)',
        role: 'Gravação vertical nativa 1080x1920 em Conta Demo',
        automatedProcess:
          'Empilha Scanner WebSocket (40% topo) + Blocos XML DBot (35% meio) + Transactions Summary (25% base) sem barras do navegador.',
        inputStateKey: 'zone02.bilingual_script_50s',
        outputStateKey: 'zone02.clean_master_mp4',
        runtimeCadence: 'Contínuo 24/7 em background',
        active: true,
      },
      {
        id: 'z2-short-3',
        track: 'short_9x16',
        stepOrder: 3,
        agentName: 'Clonador Bilíngue PT-BR + ES-LATAM',
        role: 'Duplicação a partir do mesmo Clean_Master.mp4 universal',
        automatedProcess:
          'Injeta faixa de áudio/legenda 155 WPM em PT-BR e renderiza simultaneamente o clone em Espanhol Neutro dobrando alcance a custo zero.',
        inputStateKey: 'zone02.clean_master_mp4',
        outputStateKey: 'zone02.dual_renders_pt_es',
        runtimeCadence: 'Automático pós-captura',
        active: true,
      },
      {
        id: 'z2-short-4',
        track: 'short_9x16',
        stepOrder: 4,
        agentName: 'Inspetor de Safe-Zone (140px / 220px)',
        role: 'Proteção visual de blocos Stake e Stop Loss no celular',
        automatedProcess:
          'Garante que nenhum botão do TikTok/Shorts cubra os números de Profit/Loss e valida presença visível da trava Stop Loss: 15.00 USD.',
        inputStateKey: 'zone02.dual_renders_pt_es',
        outputStateKey: 'zone02.openbot_short_ready',
        runtimeCadence: 'Pré-disparo OpenBot',
        active: true,
      },
      {
        id: 'z2-long-1',
        track: 'long_16x9',
        stepOrder: 1,
        agentName: 'Compilador de Stress-Test 12 Horas DBot',
        role: 'Relatório documental de fim de semana em Índices Sintéticos',
        automatedProcess:
          'Consolida 12h de execução em Boom 1000, Crash 1000 e R_100 (1s) comparando XML com Martingale vs. XML com Trava Fixa.',
        inputStateKey: 'zone02.weekend_dbot_csv_logs',
        outputStateKey: 'zone02.long_stress_script',
        runtimeCadence: 'Semanal · Segunda 11:00',
        active: true,
      },
      {
        id: 'z2-long-2',
        track: 'long_16x9',
        stepOrder: 2,
        agentName: 'Montador Widescreen Split-Screen DBot',
        role: 'Edição 16:9 de alta nitidez (Zoom 135% nos blocos lógicos)',
        automatedProcess:
          'Monta comparativo lado a lado das duas contas Demo + passo a passo de importação do arquivo .xml oficial em app.deriv.com/bot.',
        inputStateKey: 'zone02.long_stress_script',
        outputStateKey: 'zone02.long_master_16x9',
        runtimeCadence: 'Semanal · Terça 15:00',
        active: true,
      },
      {
        id: 'z2-long-3',
        track: 'long_16x9',
        stepOrder: 3,
        agentName: 'Arquiteto da Biblioteca XML + Scanner Read',
        role: 'Empacotamento de 3 arquivos .xml auditados + guia Token Read',
        automatedProcess:
          'Empacota os templates sem martingale e gera instruções de conexão segura do Scanner WebSocket 24/7 na Conta Demo.',
        inputStateKey: 'zone02.long_master_16x9',
        outputStateKey: 'zone02.long_library_package',
        runtimeCadence: 'Semanal · Quarta 09:30',
        active: true,
      },
      {
        id: 'z2-long-4',
        track: 'long_16x9',
        stepOrder: 4,
        agentName: 'Distribuidor Multi-Áudio YouTube (PT + ES)',
        role: 'Publicação longa com faixa multi-idioma e capítulos',
        automatedProcess:
          'Prepara metadados SEO para buscas de fim de semana ("Deriv Bot XML sem martingale") nos containers PT-BR e LATAM.',
        inputStateKey: 'zone02.long_library_package',
        outputStateKey: 'zone02.openbot_long_ready',
        runtimeCadence: 'Semanal · Sexta 21:00',
        active: true,
      },
    ],
    antiDetect: {
      vmCode: 'VM-BETA-02',
      browserEngine: 'AdsPower',
      profileId: 'adsp_curitiba_02a_pt + adsp_mx_02b_es',
      proxyEndpoint: 'socks5://br-pr-static-02.residencial.local:10802',
      proxyRegionAndAsn: 'Curitiba, BR (Claro Residencial) + Sub-Perfil Cidade do México (Telmex)',
      hardwareFingerprint: 'Windows 11 Pro · RTX 3060 WebGL · 1920x1080 · Canvas Seed #B247',
      cdpWebSocketUrl: 'ws://127.0.0.1:9222/devtools/browser/zone02-beta',
      cookieVaultPath: '/zones/zona_02_lab247_sinteticos/.vault/dual_cookies_pt_es.json',
      timezoneAndLocale: 'America/Sao_Paulo (PT) + America/Mexico_City (ES)',
      isolationRules: [
        'Sessão Chrome --app=https://app.deriv.com/bot roda em container de captura separado dos navegadores de postagem social.',
        'Sub-perfil ES-LATAM usa proxy residencial mexicano próprio para destravar distribuição nativa em países hispânicos.',
        'Interface Deriv mantida 100% em Inglês (Stake, Stop Loss, Win) para reaproveitamento total do Clean_Master.mp4.',
      ],
    },
    openBotJobs: [
      {
        id: 'ob-z2-1',
        track: 'short_9x16',
        seriesOrFormat: 'Timelapse 30x DBot (PT-BR) · Série Anti-Martingale',
        targetPlatform: 'TikTok BR + Shorts BR',
        cronExpression: '15 11 * * *',
        humanWindowLabel: 'Diário · 11:15 BRT',
        jitterWindowMin: 9,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Agendado',
      },
      {
        id: 'ob-z2-2',
        track: 'short_9x16',
        seriesOrFormat: 'Clone ES-LATAM · Scanner WebSocket 24/7 Fim de Semana',
        targetPlatform: 'TikTok LATAM + Shorts ES',
        cronExpression: '30 21 * * *',
        humanWindowLabel: 'Diário · 21:30 BRT',
        jitterWindowMin: 14,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Pronto CDP',
      },
      {
        id: 'ob-z2-3',
        track: 'long_16x9',
        seriesOrFormat: 'Auditoria Completa 12h Boom 1000 & R_100 + Pacote XML',
        targetPlatform: 'YouTube Longo 16:9',
        cronExpression: '45 19 * * 5',
        humanWindowLabel: 'Sexta-feira · 19:45 BRT (Pico Fim de Semana)',
        jitterWindowMin: 7,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Agendado',
      },
    ],
    metrics: {
      shortsTargetWeek: 14,
      shortsCompletedWeek: 12,
      longsTargetWeek: 1,
      longsCompletedWeek: 1,
      hookRate3sPct: 74.9,
      avgRetentionPct: 88.5,
      bioCtrPct: 5.6,
      demoApiTokens7d: 218,
      activeLtvAccounts: 64,
    },
    customModules: [
      {
        id: 'mod-z2-1',
        name: 'Automação Aitum Vertical OBS (2fps Timelapse)',
        category: 'Automação',
        targetTrack: 'Curtos 9:16',
        endpointOrScript: 'obs-websocket://127.0.0.1:4455/scene/deriv_vertical_1080x1920',
        notes: 'Inicia gravação fantasma 2fps automaticamente nas madrugadas de sábado e domingo.',
        enabled: true,
      },
    ],
  },
  {
    zoneId: 'zone-03-gamma-marcelo',
    zoneCode: 'ZONA-03',
    plateName: 'Placa Gamma · Guardião Institucional Alto-Ticket',
    channelId: 'canal-03-marcelo-ferraz',
    channelHandle: '@marceloferraz.risco',
    channelTitle: 'Marcelo Ferraz · Sistemas & Risco',
    namespaceDir: '/zones/zona_03_marcelo_ferraz/',
    checkpointThreadPrefix: 'zone03_marcelo_isolated',
    airGapGuarantee:
      'Blindagem anti-canibalização total contra a Zona 01: iluminação diurna matinal (07h30), vocabulário institucional de preservação patrimonial, proxy Rio/SP executivo e zero gíria dev.',
    shortEngineSummary:
      'Pipeline vertical 9:16 (55s–60s): Desconstrução matemática de salas de sinais + B-Roll caderno à mão e curva de drawdown 2.0%.',
    longEngineSummary:
      'Pipeline horizontal 16:9 (11m–16m): Autópsia real de extratos (100 trades via profit_table) + instalação do Disjuntor Institucional 2% para médicos, engenheiros e empresários.',
    squadAgents: [
      {
        id: 'z3-short-1',
        track: 'short_9x16',
        stepOrder: 1,
        agentName: 'Desmontador Cirúrgico de Assimetria Oculta',
        role: 'Roteiros matinais contra "90% winrate" e espiral do 3º loss',
        automatedProcess:
          'Transforma falhas clássicas de gestão (sexta à tarde, preço médio sem stop) em diagnósticos matemáticos de 58 segundos.',
        inputStateKey: 'zone03.risk_autopsy_case',
        outputStateKey: 'zone03.short_executive_script',
        runtimeCadence: 'Seg a Sex · 06:30 BRT',
        active: true,
      },
      {
        id: 'z3-short-2',
        track: 'short_9x16',
        stepOrder: 2,
        agentName: 'Diretor Matinal Freijó + B-Roll Caderno POV',
        role: 'Consistência biométrica Avatar 02 (41 anos, polo ardósia, sem óculos)',
        automatedProcess:
          'Combina fala serena sob luz de persiana com closes reais de equações de expectativa matemática e Painel Guardião.',
        inputStateKey: 'zone03.short_executive_script',
        outputStateKey: 'zone03.short_visual_cut',
        runtimeCadence: 'Seg a Sex · 07:00 BRT',
        active: true,
      },
      {
        id: 'z3-short-3',
        track: 'short_9x16',
        stepOrder: 3,
        agentName: 'Engenheiro de Prosódia Barítono (136 WPM)',
        role: 'Pausa cirúrgica de 0.5s antes de métricas de ruína',
        automatedProcess:
          'Sintetiza voz grave (Stability 75%, Style 4%) com room-tone diurno (-50dB) e tipografia editorial sóbria sem emojis.',
        inputStateKey: 'zone03.short_visual_cut',
        outputStateKey: 'zone03.short_master_mp4',
        runtimeCadence: 'Seg a Sex · 07:20 BRT',
        active: true,
      },
      {
        id: 'z3-short-4',
        track: 'short_9x16',
        stepOrder: 4,
        agentName: 'Gate de Sobriedade Institucional & Alto-Ticket',
        role: 'Filtro rigoroso contra estética de varejo/apostas',
        automatedProcess:
          'Reprova qualquer exagero visual ou promessa de retorno, garantindo posicionamento de consultoria quantitativa sênior.',
        inputStateKey: 'zone03.short_master_mp4',
        outputStateKey: 'zone03.openbot_short_ready',
        runtimeCadence: 'Pré-disparo OpenBot',
        active: true,
      },
      {
        id: 'z3-long-1',
        track: 'long_16x9',
        stepOrder: 1,
        agentName: 'Auditor Forense de Extratos (profit_table API)',
        role: 'Roteiro profundo 16:9 dissecando 100 operações reais',
        automatedProcess:
          'Analisa expectativa por horário, fadiga após o 5º clique do dia e impacto de um circuit breaker automático em Ouro (XAUUSD) e R_25.',
        inputStateKey: 'zone03.anonymized_statement_json',
        outputStateKey: 'zone03.long_audit_chapters',
        runtimeCadence: 'Quinzenal · Segunda 08:30',
        active: true,
      },
      {
        id: 'z3-long-2',
        track: 'long_16x9',
        stepOrder: 2,
        agentName: 'Produtor de Simulação Monte Carlo & Curva de Capital',
        role: 'Gráficos patrimoniais limpos 1920x1080 para público maduro',
        automatedProcess:
          'Renderiza comparativo visual de 12 meses: conta sem trava vs. conta protegida pelo Disjuntor Diário de 2.0% via WebSocket.',
        inputStateKey: 'zone03.long_audit_chapters',
        outputStateKey: 'zone03.long_executive_video',
        runtimeCadence: 'Quinzenal · Quarta 10:00',
        active: true,
      },
      {
        id: 'z3-long-3',
        track: 'long_16x9',
        stepOrder: 3,
        agentName: 'Integrador Painel Guardião + Calculadora de Ruína',
        role: 'Onboarding guiado de API Token para contas de alto LTV',
        automatedProcess:
          'Gera tutorial de 2 minutos acoplado ao vídeo ensinando a conectar o token Read/Trade ao Painel Guardião gratuito.',
        inputStateKey: 'zone03.long_executive_video',
        outputStateKey: 'zone03.long_ltv_package',
        runtimeCadence: 'Quinzenal · Quinta 09:00',
        active: true,
      },
      {
        id: 'z3-long-4',
        track: 'long_16x9',
        stepOrder: 4,
        agentName: 'Curador Editorial YouTube Executivo',
        role: 'Thumbnails sóbrias (estante freijó + curva de risco) e SEO',
        automatedProcess:
          'Publica nos horários nobres de profissionais liberais (domingo manhã / quarta noite) via sessão isolada GoLogin.',
        inputStateKey: 'zone03.long_ltv_package',
        outputStateKey: 'zone03.openbot_long_ready',
        runtimeCadence: 'Quinzenal · Domingo 08:30',
        active: true,
      },
    ],
    antiDetect: {
      vmCode: 'VM-GAMMA-03',
      browserEngine: 'GoLogin',
      profileId: 'gl_br_rj_44109_marcelo_exec',
      proxyEndpoint: 'socks5://br-rj-static-03.residencial.local:10803',
      proxyRegionAndAsn: 'Rio de Janeiro, BR · ASN Oi Fibra Residencial Fixo',
      hardwareFingerprint: 'macOS Ventura Intel/M1 · Retina 2560x1600 · Canvas Seed #C303',
      cdpWebSocketUrl: 'ws://127.0.0.1:9223/devtools/browser/zone03-gamma',
      cookieVaultPath: '/zones/zona_03_marcelo_ferraz/.vault/cookies_marcelo.json',
      timezoneAndLocale: 'America/Sao_Paulo (UTC-3) · pt-BR',
      isolationRules: [
        'Isolamento absoluto da Zona 01 (Lucas Quant) para que o algoritmo nunca cruze o grafo social dos dois experts IA.',
        'Janelas de postagem matinais (07:45) e fim de expediente (18:30) alinhadas a médicos, engenheiros e empresários.',
        'Verificação dupla de fingerprint de áudio/vídeo antes do disparo pelo OpenBot.',
      ],
    },
    openBotJobs: [
      {
        id: 'ob-z3-1',
        track: 'short_9x16',
        seriesOrFormat: 'Diagnóstico Matinal · Matemática da Ruína & Trava 2%',
        targetPlatform: 'Instagram Reels + YouTube Shorts + TikTok',
        cronExpression: '45 07 * * 1-5',
        humanWindowLabel: 'Seg a Sex · 07:45 BRT',
        jitterWindowMin: 10,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Agendado',
      },
      {
        id: 'ob-z3-2',
        track: 'long_16x9',
        seriesOrFormat: 'Autópsia Completa de 100 Trades + Painel Guardião API',
        targetPlatform: 'YouTube Longo 16:9',
        cronExpression: '30 08 * * 0',
        humanWindowLabel: 'Domingo · 08:30 BRT',
        jitterWindowMin: 8,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Pronto CDP',
      },
    ],
    metrics: {
      shortsTargetWeek: 5,
      shortsCompletedWeek: 5,
      longsTargetWeek: 1,
      longsCompletedWeek: 1,
      hookRate3sPct: 76.1,
      avgRetentionPct: 91.0,
      bioCtrPct: 3.9,
      demoApiTokens7d: 74,
      activeLtvAccounts: 31,
    },
    customModules: [
      {
        id: 'mod-z3-1',
        name: 'Motor de Disjuntor Diário 2.0% (Circuit Breaker)',
        category: 'Auditoria API',
        targetTrack: 'Ambos',
        endpointOrScript: 'node zones/zona_03/guardian/circuit_breaker_daemon.js',
        notes: 'Monitora drawdown em tempo real via proposal_open_contract para demonstrações reais nos vídeos.',
        enabled: true,
      },
    ],
  },
  {
    zoneId: 'zone-04-delta-autopsia',
    zoneCode: 'ZONA-04',
    plateName: 'Placa Delta · Motion Tátil 2.5D Global',
    channelId: 'canal-04-autopsia-grafico',
    channelHandle: '@autopsiadografico',
    channelTitle: 'Autópsia do Gráfico · Motion 2.5D',
    namespaceDir: '/zones/zona_04_autopsia_25d/',
    checkpointThreadPrefix: 'zone04_autopsia25d_isolated',
    airGapGuarantee:
      'Motor gráfico Remotion/AE isolado com Dual-Grid (#F4F5F7 Papel Teoria vs. #0B0E14 Carbono Arena API). Shorts 100% sem voz para alcance global + Longos 16:9 modulares reaproveitando 80% das cenas.',
    shortEngineSummary:
      'Pipeline vertical 9:16 (22s–34s · Zero Voz): Cursor tátil 2.5D + Dark Phonk low-pass + interrupção Zeigarnik (Ficha/Mão) rompiendo barreira de idioma.',
    longEngineSummary:
      'Pipeline horizontal 16:9 (8m–12m · Documental 145 WPM): Mesa 3D infinita compilando 5 padrões da semana + entrega do Atlas 20 Padrões e Bot XML Circuit Breaker.',
    squadAgents: [
      {
        id: 'z4-short-1',
        track: 'short_9x16',
        stepOrder: 1,
        agentName: 'Extrator Geométrico ticks_history (Teoria vs. Armadilha)',
        role: 'Captura de pivôs reais de violinada em 1HZ100V, R_75 e XAUUSD',
        automatedProcess:
          'Converte séries reais de ticks da API Deriv em coordenadas SVG/JSON normalizadas divididas em Ato 1 (Expectativa) e Ato 2 (Armadilha).',
        inputStateKey: 'zone04.deriv_ticks_segment',
        outputStateKey: 'zone04.pattern_geometry_json',
        runtimeCadence: 'Diário · 10:00 UTC',
        active: true,
      },
      {
        id: 'z4-short-2',
        track: 'short_9x16',
        stepOrder: 2,
        agentName: 'Renderizador Remotion 2.5D & Cursor Tracking',
        role: 'Câmera isométrica (rotateX 14deg) + transição Papel Claro -> Arena Escura',
        automatedProcess:
          'Anima desenho progressivo das velas, seta pontilhada e mira da câmera perseguindo o cursor em 60fps.',
        inputStateKey: 'zone04.pattern_geometry_json',
        outputStateKey: 'zone04.raw_motion_9x16',
        runtimeCadence: 'Diário · 11:00 UTC',
        active: true,
      },
      {
        id: 'z4-short-3',
        track: 'short_9x16',
        stepOrder: 3,
        agentName: 'Designer de Foley Tátil & Interrupção Zeigarnik',
        role: 'Dark Phonk instrumental + som de grafite, clique e carimbo API LOCK 2%',
        automatedProcess:
          'Sincroniza impacto sonoro em cada pivô sem nenhuma palavra falada, habilitando distribuição orgânica global (BR, EUA, Europa, Ásia).',
        inputStateKey: 'zone04.raw_motion_9x16',
        outputStateKey: 'zone04.global_short_master',
        runtimeCadence: 'Diário · 11:45 UTC',
        active: true,
      },
      {
        id: 'z4-short-4',
        track: 'short_9x16',
        stepOrder: 4,
        agentName: 'Auditor das 7 Regras Forenses 2.5D',
        role: 'Verificação de paleta hexadecimal, zero poluição HUD e loop perfeito',
        automatedProcess:
          'Confere contraste #F4F5F7 / #0B0E14, fluidez de 60fps e prepara pacote limpo para o OpenBot Global.',
        inputStateKey: 'zone04.global_short_master',
        outputStateKey: 'zone04.openbot_short_ready',
        runtimeCadence: 'Pré-disparo OpenBot',
        active: true,
      },
      {
        id: 'z4-long-1',
        track: 'long_16x9',
        stepOrder: 1,
        agentName: 'Montador Modular 80% Reuso (Compilado 5 Padrões)',
        role: 'Reaproveitamento inteligente das cenas 2.5D da semana em 16:9',
        automatedProcess:
          'Reencapsula os 5 Shorts da semana em viewport widescreen 1920x1080 adicionando barra lateral de Telemetria API (18% da tela).',
        inputStateKey: 'zone04.weekly_5_patterns_archive',
        outputStateKey: 'zone04.long_documentary_timeline',
        runtimeCadence: 'Semanal · Sexta 14:00 UTC',
        active: true,
      },
      {
        id: 'z4-long-2',
        track: 'long_16x9',
        stepOrder: 2,
        agentName: 'Narrador Documental Barítono (145 WPM)',
        role: 'Locução analítica exclusiva para o formato longo YouTube',
        automatedProcess:
          'Adiciona explicação estatística profunda sobre liquidez, stop hunt e execução automatizada sobre a mesa 3D infinita.',
        inputStateKey: 'zone04.long_documentary_timeline',
        outputStateKey: 'zone04.long_voiced_cut',
        runtimeCadence: 'Semanal · Sábado 10:00 UTC',
        active: true,
      },
      {
        id: 'z4-long-3',
        track: 'long_16x9',
        stepOrder: 3,
        agentName: 'Arquiteto do Atlas 20 Padrões + Bot Circuit Breaker',
        role: 'Ponte de conversão LTV embutida no PDF interativo e XML',
        automatedProcess:
          'Vincula cada capítulo do vídeo longo à página correspondente do Atlas gratuito com botão direto para gerar o API Token na Conta Demo.',
        inputStateKey: 'zone04.long_voiced_cut',
        outputStateKey: 'zone04.long_atlas_bundle',
        runtimeCadence: 'Semanal · Sábado 15:00 UTC',
        active: true,
      },
      {
        id: 'z4-long-4',
        track: 'long_16x9',
        stepOrder: 4,
        agentName: 'Publicador Global Multi-Feed YouTube 16:9',
        role: 'Thumbnails minimalistas de alto contraste (Expectativa vs. Realidade)',
        automatedProcess:
          'Agenda estreia semanal via CDP isolado com títulos traduzidos (PT/EN/ES) e link fixado para o Atlas Oficial.',
        inputStateKey: 'zone04.long_atlas_bundle',
        outputStateKey: 'zone04.openbot_long_ready',
        runtimeCadence: 'Semanal · Domingo 17:00 UTC',
        active: true,
      },
    ],
    antiDetect: {
      vmCode: 'VM-DELTA-04',
      browserEngine: 'Dolphin{anty}',
      profileId: 'dlp_global_04_autopsia25d',
      proxyEndpoint: 'socks5://us-mia-static-04.residencial.local:10804',
      proxyRegionAndAsn: 'Miami / Global Tier-1 · ASN AT&T Residential Static IP',
      hardwareFingerprint: 'Windows 11 · NVIDIA RTX 4070 WebGL · 2560x1440 · Canvas Seed #D425',
      cdpWebSocketUrl: 'ws://127.0.0.1:9224/devtools/browser/zone04-delta',
      cookieVaultPath: '/zones/zona_04_autopsia_25d/.vault/cookies_global25d.json',
      timezoneAndLocale: 'America/New_York (UTC-5) · en-US / pt-BR Multi-Audio',
      isolationRules: [
        'Proxy Tier-1 dedicado para maximizar CPM e alcance internacional dos Shorts 9:16 sem voz.',
        'Isolamento total de hardware/cookies em relação às Zonas brasileiras 01, 02 e 03.',
        'Pipeline Remotion exporta ProRes/MP4 limpo direto para a pasta vigiada pelo daemon OpenBot da Zona 04.',
      ],
    },
    openBotJobs: [
      {
        id: 'ob-z4-1',
        track: 'short_9x16',
        seriesOrFormat: 'Short 2.5D Zero-Voz · Teoria Papel Claro vs. Violinada Escura',
        targetPlatform: 'TikTok Global + YouTube Shorts + Reels',
        cronExpression: '00 15 * * *',
        humanWindowLabel: 'Diário · 15:00 UTC (12:00 BRT)',
        jitterWindowMin: 12,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Agendado',
      },
      {
        id: 'ob-z4-2',
        track: 'short_9x16',
        seriesOrFormat: 'Short 2.5D · Ficha Técnica + Carimbo API LOCK 2%',
        targetPlatform: 'YouTube Shorts + TikTok Global',
        cronExpression: '30 22 * * 2,4,6',
        humanWindowLabel: 'Ter/Qui/Sáb · 22:30 UTC',
        jitterWindowMin: 9,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Pronto CDP',
      },
      {
        id: 'ob-z4-3',
        track: 'long_16x9',
        seriesOrFormat: 'Documentário 2.5D (10m) · 5 Armadilhas da Semana + Atlas API',
        targetPlatform: 'YouTube Longo 16:9 (Multi-Legenda PT/EN/ES)',
        cronExpression: '00 18 * * 0',
        humanWindowLabel: 'Domingo · 18:00 UTC (15:00 BRT)',
        jitterWindowMin: 10,
        exifAndHashClean: true,
        autoPostEnabled: true,
        statusLabel: 'Fila Render',
      },
    ],
    metrics: {
      shortsTargetWeek: 10,
      shortsCompletedWeek: 9,
      longsTargetWeek: 1,
      longsCompletedWeek: 1,
      hookRate3sPct: 81.2,
      avgRetentionPct: 93.4,
      bioCtrPct: 5.1,
      demoApiTokens7d: 186,
      activeLtvAccounts: 52,
    },
    customModules: [
      {
        id: 'mod-z4-1',
        name: 'Render Farm Remotion 2.5D (Dual-Grid SVG)',
        category: 'Automação',
        targetTrack: 'Ambos',
        endpointOrScript: 'npx remotion render zones/zona_04/src/index.ts Autopsia25D',
        notes: 'Compila cenas 9:16 e reencapsula automaticamente 80% dos vetores para a timeline 16:9 de domingo.',
        enabled: true,
      },
    ],
  },
];

export function buildPortableDockerComposeYaml(zones: TectonicChannelZone[]): string {
  const servicesBlock = zones
    .map((z, idx) => {
      const port = 9221 + idx;
      const slug = z.zoneCode.toLowerCase().replace('-', '_');
      return `  ${slug}_engine:
    image: python:3.11-slim
    container_name: deriv_${slug}
    working_dir: /workspace${z.namespaceDir}
    environment:
      - ZONE_ID=${z.zoneId}
      - ZONE_CODE=${z.zoneCode}
      - CHANNEL_HANDLE=${z.channelHandle}
      - ANTIDETECT_ENGINE=${z.antiDetect.browserEngine}
      - ANTIDETECT_PROFILE_ID=${z.antiDetect.profileId}
      - ANTIDETECT_PROXY=${z.antiDetect.proxyEndpoint}
      - CDP_ENDPOINT=${z.antiDetect.cdpWebSocketUrl}
      - CHECKPOINT_PREFIX=${z.checkpointThreadPrefix}
    volumes:
      - .${z.namespaceDir}:/workspace${z.namespaceDir}
    networks:
      - net_${slug}_airgap

  ${slug}_openbot:
    image: ghcr.io/openbot-workers/cdp-poster:latest
    container_name: openbot_${slug}
    depends_on:
      - ${slug}_engine
    environment:
      - TARGET_CDP_WS=ws://host.docker.internal:${port}/devtools/browser/${slug}
      - SANITIZE_EXIF_SHA256=true
      - ACTIVE_JOBS_COUNT=${z.openBotJobs.filter((j) => j.autoPostEnabled).length}
    volumes:
      - .${z.namespaceDir}outbox:/watch_outbox
      - .${z.antiDetect.cookieVaultPath}:/vault/cookies.json:ro
    networks:
      - net_${slug}_airgap`;
    })
    .join('\n\n');

  const networksBlock = zones
    .map((z) => {
      const slug = z.zoneCode.toLowerCase().replace('-', '_');
      return `  net_${slug}_airgap:\n    driver: bridge\n    internal: false`;
    })
    .join('\n');

  return `# Deriv Dark Studio — Arquitetura Tectônica Portátil (4 Zonas Air-Gapped + Anti-Detect CDP + OpenBot)
# Uso local ou VPS: docker compose -f docker-compose.zones.yml up -d
version: "3.9"

services:
${servicesBlock}

networks:
${networksBlock}
`;
}

export function buildZoneOpenBotWorkerJson(zone: TectonicChannelZone): string {
  return JSON.stringify(
    {
      schemaVersion: '2.0-tectonic-airgap',
      zoneCode: zone.zoneCode,
      plateName: zone.plateName,
      channelHandle: zone.channelHandle,
      isolatedNamespace: zone.namespaceDir,
      antiDetectBinding: {
        vmCode: zone.antiDetect.vmCode,
        engine: zone.antiDetect.browserEngine,
        profileId: zone.antiDetect.profileId,
        proxy: zone.antiDetect.proxyEndpoint,
        cdpWebSocketUrl: zone.antiDetect.cdpWebSocketUrl,
        cookieVaultPath: zone.antiDetect.cookieVaultPath,
        timezone: zone.antiDetect.timezoneAndLocale,
      },
      pipelines: {
        short_9x16_agents: zone.squadAgents
          .filter((a) => a.track === 'short_9x16' && a.active)
          .map((a) => ({ step: a.stepOrder, name: a.agentName, out: a.outputStateKey })),
        long_16x9_agents: zone.squadAgents
          .filter((a) => a.track === 'long_16x9' && a.active)
          .map((a) => ({ step: a.stepOrder, name: a.agentName, out: a.outputStateKey })),
      },
      openBotSchedules: zone.openBotJobs,
      customModules: zone.customModules,
    },
    null,
    2
  );
}
