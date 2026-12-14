import { DarkChannelBlueprint } from '../types/studio';
import { CANAL_02_FORENSIC_DOSSIER } from './canal02DossierData';
import { CANAL_04_FORENSIC_DOSSIER } from './canal04DossierData';

export const GENERATED_CHANNELS: DarkChannelBlueprint[] = [
  {
    id: 'canal-01-lucas-quant',
    numberLabel: '01',
    name: 'Lucas Quant · O Rebelde do Código',
    handle: '@lucasquant.api',
    mode: 'expert_ia',
    modeLabel: 'Com Expert de IA · Avatar 01 Armazenado',
    subNiche: 'Trading Algorítmico Acessível, Automação Python & Conexão Direta WebSocket v3 (Deriv)',
    platforms: ['TikTok', 'YouTube Shorts', 'YouTube Longo (Tutoriais Colab & API)'],
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_xrda2ixrda2ixrda_54db001a.jpeg',
    secondaryImageUrl: '/assets/aistudio/Gemini_Generated_Image_twyznltwyznltwyz_4f2c8ff2.jpeg',
    imageAlt: 'Lucas Quant (25 anos), dev brasileiro de óculos pretos arredondados, brinco de argola na orelha esquerda e moletom preto em apartamento real com MacBook rodando código WebSocket.',
    viralThesis:
      'Psicologia de trade é gambiarra pra tentar consertar humano clicando às 23h30 com 450ms de atraso; 45 linhas de Python no WebSocket v3 oficial executam em 38ms sem amígdala cerebral.',
    whyItScalesLtv:
      'A estética Anti-Guru (apartamento brasileiro real, luz de plafon de teto, câmera de iPhone 24mm sem bokeh falso) destrói a rejeição contra vendedores de curso. O seguidor baixa o Notebook Google Colab gratuito, abre a conta Deriv pelo link de afiliada para gerar o API Token na Demo e permanece operando via código no longo prazo.',
    targetAudience:
      'Traders cansados de quebrar banca na madrugada por impulso emocional, devs/entusiastas de tecnologia e jovens adultos céticos com gurus de palco.',
    personaOrVisualIdentity: {
      headline:
        'Lucas Henrique Vasconcelos (25 anos) · Ex-dev backend · Arquétipo O Rebelde (80%) + Sábio/Hacker Ético (20%)',
      visualPrompt:
        'Raw candid vertical smartphone photo (9:16), taken on iPhone 15 Pro main camera, 24mm wide lens, deep depth of field where background stays sharp and realistic. A 25-year-old Brazilian male developer and quant trader (Lucas) sitting casually on a beige upholstered chair at a glass dining table inside a real middle-class Brazilian apartment at night. He has messy wavy dark brown hair, medium olive-fair Brazilian skin with real visible pores and slight natural late-night under-eye circles, dark matte rounded prescription glasses, thin mustache and short chin goatee, a small silver hoop earring ONLY on his left ear, wearing a faded black pullover hoodie with a subtle thin silver chain tucked inside the collar and black sweat shorts. Neutral relaxed mouth closed with a slight confident analytical half-smirk, looking directly at the camera lens ready to speak. On the glass table beside him: an open silver MacBook Pro displaying dark-mode Python WebSocket terminal logs and tick charts, a simple black wireless mouse, tangled charger cables, a gray backpack, and a black energy drink can. Background shows a beige MDF TV panel with a turned-off black TV, an older white split air conditioner near the ceiling, sliding glass balcony doors with white Brazilian safety mesh netting at night, illuminated by a bright white square crystal ceiling fixture casting real natural indoor shadows. Unedited smartphone camera look, subtle ISO 800 indoor digital grain, zero studio neon lighting, zero AI skin smoothing.',
      voiceAndCadence:
        '24–27 anos, barítono leve / tenor médio urbano neutro (155–170 WPM nos ganchos, desacelerando para 125 WPM nos números de latência). ElevenLabs Multilingual v2: Stability 58%–68%, Similarity 82%, Style 5%–12% + Room Reverb 3%–5% e room tone de sala/cooler em -48dB.',
      editingRhythm:
        'Plano médio-curto frontal no apartamento real (0–4s Hook), corte seco para tela real do MacBook/Google Colab assinando wss://ws.derivws.com/websockets/v3 (R_75 e 1HZ100V), retorno rápido com meio-sorriso irônico e fechamento ético apontando para teste em Conta Demo.'
    },
    derivApiFunnel: {
      leadMagnetName: 'Kit Starter WebSocket v3 + Notebook Google Colab Gratuito (3 Scripts Auditados)',
      derivMarketFocus: 'wss://ws.derivws.com/websockets/v3?app_id=1089 · R_75 & 1HZ100V (24/7)',
      apiMechanism:
        'Zero instalação no PC: o seguidor abre o Notebook no Google Colab, cria sua conta gratuita Deriv pelo link do tutorial, acessa Conta Demo > Account Settings > API Token (Read/Trade) e cola a chave para ver o ping de 38ms ao vivo.',
      stepByStepConversion: [
        'Short ataca o contraste entre clique humano emocional às 23h30 (450ms, 115 bpm) e execução fria via WebSocket (38ms).',
        'Seguidor acessa o link na bio e abre o Kit Starter no Google Colab junto ao vídeo de 90s ensinando a gerar o API Token na Conta Demo.',
        'Após semanas testando parâmetros sem risco na Demo, migra voluntariamente para capital real mantendo travas rígidas de stop diário na conta vinculada vitaliciamente à sua afiliação.'
      ]
    },
    viralTriggersApplied: [
      'Realismo Cru de Smartphone (Apartamento brasileiro real destrói filtro anti-propaganda)',
      'Contraste Biológico vs. Código Frio (115 bpm & 450ms vs. 0 emoção & 38ms)',
      'Desmistificação Rebelde ("Se não cabe em if/else, não é estratégia, é aposta")'
    ],
    retentionBenchmarks: {
      hookRate3s: '78% projetado',
      avgWatchDuration: '50s em vídeo de 54s',
      postingCadence: '1 Short/TikTok por dia + 1 tutorial Colab/API semanal no YouTube'
    },
    scripts: [
      {
        id: 'lq-script-1',
        title: 'O Manifesto das 23h (Dor Emocional vs. Frieza do Código)',
        platform: 'TikTok & YouTube Shorts',
        duration: '54 segundos',
        triggerUsed: 'Identificação Visceral Noturna + Prova de Latência',
        hook0to3s:
          'Onze e meia da noite é o horário oficial em que o ser humano entrega tudo o que ganhou na semana.',
        retentionLoop12s:
          'E aí amanhã você vai culpar o seu psicológico e comprar mais um curso de controle emocional. Sendo bem sincero? O problema não é falta de mindset. É biologia.',
        bodyDevelopment:
          'Quando você toma um loss cansado, seu batimento sobe pra 115 e seu clique leva 450 milissegundos até o servidor. Olha esse terminal em Python aqui do lado: conectado direto no WebSocket v3 oficial da corretora. Trinta e oito milissegundos. Sem adrenalina, sem tentar dobrar lote pra se vingar do gráfico. O mais bizarro é que essa API é aberta, documentada e gratuita, mas quase ninguém fala disso porque código de 45 linhas não vende mentoria de palco.',
        payoffAndApiBridge:
          'Eu deixei esse notebook pronto no Google Colab lá no link do perfil pra você rodar na Conta Demo sem instalar nada no PC. Gera seu token gratuito, olha o ping ao vivo e tira sua própria conclusão.',
        visualDirection:
          '0-3s: Lucas na mesa de vidro da sala à noite sob luz do plafon, MacBook aberto ao lado. 14-30s: Corte seco para tela real do MacBook recebendo JSON via WebSocket em 38ms. 45-54s: Volta para Lucas com meio-sorriso tranquilo.'
      },
      {
        id: 'lq-script-2',
        title: 'A Porta dos Fundos Oficial (Curiosidade Técnica / Latência)',
        platform: 'TikTok & Reels',
        duration: '50 segundos',
        triggerUsed: 'Segredo Técnico Documentado + Demonstração Colab',
        hook0to3s:
          'A própria corretora tem uma conexão direta pra código que 99% dos traders nem sabe onde fica o botão.',
        retentionLoop12s:
          'Todo mundo opera pela interface visual cheia de animação pesada no navegador. Enquanto o gráfico desenha a vela na sua tela, o dado bruto já passou pelo WebSocket faz tempo.',
        bodyDevelopment:
          'Olha aqui no Colab: com wss://ws.derivws.com/websockets/v3, eu assino o stream do Volatility 100 de 1 segundo em tempo real. Cada tick bate aqui em menos de 40 milissegundos, já com trava dura de stop diário escrita no código. Se bater o limite, o script encerra a sessão e desliga a chave na sua cara.',
        payoffAndApiBridge:
          'Quer testar essa leitura na sua própria conta de simulação hoje? Peguei o kit starter com os 3 scripts auditados e um vídeo de 90 segundos mostrando onde gera o API Token na Demo. Tá aberto lá na bio.',
        visualDirection:
          '0-3s: Keyframe frontal 9:16 do Lucas olhando direto pra lente. 18-36s: Close real na célula do Google Colab exibindo {"ticks": "1HZ100V", "subscribe": 1} e trava de stop diário.'
      },
      {
        id: 'lq-script-3',
        title: 'O Teste do if / else (Desmascarando Subjetividade)',
        platform: 'YouTube Shorts & TikTok',
        duration: '56 segundos',
        triggerUsed: 'Confronto Rebelde Anti-Guru',
        hook0to3s:
          'Se você não consegue explicar sua entrada em cinco linhas de if e else, você não tá operando. Você tá apostando.',
        retentionLoop12s:
          'Guru adora falar pra você sentir a força do candle ou esperar a região ficar bonita. Tenta escrever região bonita num compilador Python pra ver o erro que ele te devolve.',
        bodyDevelopment:
          'No mercado quantitativo não existe acho. Ou o desvio dos últimos N ticks cruzou o gatilho matemático e a latência tá abaixo de 60ms, ou o código não faz absolutamente nada. Ele pode ficar quatro horas olhando o R_75 sem sentir tédio, sem coçar o dedo e sem inventar entrada.',
        payoffAndApiBridge:
          'Eu subi o repositório gratuito com o conector WebSocket já configurado pra rodar direto no navegador. Cria seu token na Conta Demo pelo guia da bio, roda o simulador de ticks e vê pela primeira vez uma regra sendo respeitada 100% das vezes.',
        visualDirection:
          '0-4s: Lucas inclinando levemente a cabeça com ironia seca. 20-42s: Terminal escuro monitorando R_75 por horas com status "aguardando critério matemático" sem disparar ordem impulsiva.'
      }
    ]
  },
  {
    id: 'canal-02-lab-247',
    numberLabel: '02',
    name: 'Laboratório 24/7 · Tela Pura DBot',
    handle: '@lab247.sinteticos',
    mode: 'faceless_dark',
    modeLabel: '100% Dark Tela Pura · OBS 9:16 Nativo',
    subNiche:
      'Gravação de Tela Pura 9:16 (app.deriv.com/bot + Scanner WebSocket 24/7), Timelapses Reais 2fps->60fps & Escala PT-BR + ES-LATAM',
    platforms: [
      'TikTok (9:16 Tela Pura)',
      'YouTube Shorts (9:16)',
      'Instagram Reels (PT-BR)',
      'Canal Clone ES-LATAM',
    ],
    imageUrl: '/assets/canal_02_lab247_avatar.svg',
    secondaryImageUrl: '/assets/aistudio/Gemini_Generated_Image_y41pk3y41pk3y41p_e681cce6.jpeg',
    imageAlt:
      'Avatar universal 1:1 #0E0F14 combinando blocos No-Code do Deriv Bot, pulso vertical verde #00E676 de spike Boom/Crash e assinatura 24/7 acompanhado da gravação vertical 9:16 real do DBot.',
    viralThesis:
      'Gravação de tela vertical nativa (1080x1920, Zoom 130%) direto do app.deriv.com/bot real: custo zero de IA, zero cara de montagem e conversão máxima porque o espectador vê exatamente a mesma tela oficial que vai abrir 30s depois na Conta Demo — incluindo os losses vermelhos estancados pela trava.',
    whyItScalesLtv:
      'Enquanto 95% falham espremendo tela horizontal 16:9 no celular, o setup Chrome --app em 9:16 + Captura Fantasma OBS a 2 fps (3h = 300 MB -> 30x fluido em 60 fps) permite montar cada vídeo de 50s em <12 min. Com interface Deriv em Inglês universal (Run, Summary, Stake), 1 único Clean_Master.mp4 alimenta 2 vídeos/dia em PT-BR e Espanhol LATAM capturando cadastros todo fim de semana.',
    targetAudience:
      'Público Brasil + América Latina que trabalha em horário comercial (opera à noite e no sábado/domingo com B3 e Forex fechados) e quer automação visual No-Code auditável na Conta Demo.',
    personaOrVisualIdentity: {
      headline:
        'Motor de Tela Pura Vertical 1080x1920 (Chrome --app Dark #0E0F14 · Zoom 130% · Halo #FFD600 · Safe Zones TikTok)',
      visualPrompt:
        'Native 9:16 vertical screen capture (1080x1920) of Chrome --app=https://app.deriv.com/bot in official Dark Theme (#0E0F14), zero browser tabs or bookmarks. Top 48px OBS status bar in JetBrains Mono: "DOM 03:18 | CONTA DEMO | TIMELAPSE 30X". Top 40% displays live BOOM 1000 INDEX / Volatility 100 (1s) tick chart with #00E676 green spike. Center noble zone (130% zoom) shows crisp DBot No-Code visual XML blocks (STAKE: 1.00 USD, STOP LOSS: 15.00 USD, TAKE PROFIT: 20.00 USD) with a subtle #FFD600 yellow cursor halo (35% opacity) hovering over STOP LOSS. Bottom section (elevated 220px above bottom edge and 140px clear on right edge for TikTok Safe Zone) displays open TRANSACTIONS / SUMMARY drawer showing real green Wins (+0.95 USD) and real red Losses (-1.00 USD).',
      voiceAndCadence:
        'Clique seco real do mouse no frame 0.0s + ticks acelerados sutis (-26dB) no timelapse + Voz ElevenLabs masculina ágil de técnico na bancada (155 WPM, zero tom de vendedor) duplicada em PT-BR e Espanhol Neutro sobre o Clean_Master.mp4.',
      editingRhythm:
        'Esqueleto fixo de 50s (<12 min de montagem): 00–03s Zoom no relógio de fim de semana + clique seco em Run -> 03–12s Halo #FFD600 nos 3 blocos XML ($1 / Filtro / Trava $15) -> 12–38s Timelapse 30x com desaceleração 1x por 3s aos 24s bem na sequência vermelha -> 38–50s Zoom no Summary real + arquivo .xml.',
    },
    derivApiFunnel: {
      leadMagnetName:
        'Biblioteca 24/7: Pacote Templates XML Travados (Deriv Bot) + Scanner WebSocket 24/7 (API Read)',
      derivMarketFocus:
        'app.deriv.com/bot + WebSocket v3 (API Read) · Volatility 100 (1s), Boom 1000 & Crash 1000 (24/7)',
      apiMechanism:
        'O espectador vê a própria tela oficial do Deriv Bot em inglês universal (Run, Summary, Stake). Para abrir o Scanner WebSocket 24/7 (API Token Read) e importar o exato arquivo .xml mostrado no vídeo, cria sua conta gratuita Deriv pelo link da bio (PT-BR e ES-LATAM) e testa no mesmo sábado ou domingo na Conta Demo.',
      stepByStepConversion: [
        'Gancho 0–3s exibe o Scanner WebSocket 24/7 ("DOMINGO 02:40 · B3 FECHADA") ou o clique seco em Run na janela vertical 9:16 do DBot.',
        'Aos 24s, o timelapse desacelera de 30x para 1x mostrando 3 velas contra e provando que o XML manteve Stake Fixo $1.00 e respeitou a trava.',
        'Espectador baixa gratuitamente o pacote XML + Scanner na bio, cria a conta Deriv pelo link de afiliada para gerar o API Token Read e roda na Conta Demo.',
      ],
    },
    viralTriggersApplied: [
      'Tela Pura Vertical Nativa 1080x1920 (Zero cara de IA + Blocos XML 130% legíveis no celular)',
      'Captura Fantasma 2 fps -> 60 fps (3h reais em 30x fluido com desaceleração dramática 1x aos 24s)',
      'Honestidade Radical no Summary (Mostra losses vermelhos reais estancados pela trava de $15)',
      'Linha Clean_Master.mp4 Multilíngue (1 gravação em EN = post duplo PT-BR + Espanhol em 3 min)',
    ],
    retentionBenchmarks: {
      hookRate3s: '82% projetado (Clique 0.0s + Scanner)',
      avgWatchDuration: '45s em vídeo de 50s',
      postingCadence: '2 vídeos/dia · 14/sem (PT-BR + Clone ES-LATAM)',
    },
    scripts: [
      {
        id: 'lab-script-1',
        title: 'Série 01 · Roteiro-Motor Oficial 50s: Plantão Fim de Semana (Boom 1000 · Timelapse 30x)',
        platform: 'TikTok, Shorts & Reels (PT-BR + Clone ES)',
        duration: '50 segundos',
        triggerUsed: 'Arbitragem Domingo 01:45 + Desaceleração 1x na Sequência Vermelha',
        hook0to3s:
          'Domingo, uma e quarenta e cinco da manhã. B3 fechada, mas deixei esse bloco visual caçando spikes no Boom 1000.',
        retentionLoop12s:
          'Zero linha de código. Regra simples: entrada de um dólar e trava rígida se recuar quinze. Vamos acelerar quatro horas em trinta segundos.',
        bodyDevelopment:
          'Na primeira hora, onze entradas limpas. Mas repara no minuto oitenta e quatro [desacelera de 30x para 1x por 3s]: três velas contra seguidas — aqui o trader manual já teria dobrado a mão e quebrado...',
        payoffAndApiBridge:
          '...o bloco segurou o lote fixo e fechou o ciclo. Deixei esse exato arquivo XML gratuito na Biblioteca 24/7 do perfil pra você importar e testar na conta Demo.',
        visualDirection:
          '00–03s: Zoom rápido na barra OBS 48px (DOM 01:45 | CONTA DEMO) + clique seco no botão verde Run. 03–12s: Halo amarelo #FFD600 aponta Stake $1 e Stop Loss $15. 12–38s: Timelapse 30x (gravado a 2fps) freando para 1x aos 24s nos losses vermelhos. 38–50s: Zoom no Summary elevado 220px + arquivo .xml.',
      },
      {
        id: 'lab-script-2',
        title: 'Série 02 · Duelo de Duas Janelas 9:16 (Martingale #B71C1C vs. Stake Fixo XML #00C853)',
        platform: 'TikTok & YouTube Shorts (9:16 Empilhado)',
        duration: '52 segundos',
        triggerUsed: 'Comparação Visual Simultânea Duas Janelas Reais no OBS',
        hook0to3s:
          'Duas janelas reais abertas no mesmo índice sintético: em cima um bot comum da internet dobrando lote; embaixo o XML travado.',
        retentionLoop12s:
          'Os dois recebem exatamente o mesmo tick ao vivo no Volatility 100 de um segundo. Nos primeiros vinte minutos o bot de cima parece ganhar mais rápido — olha o que acontece na primeira sequência contra.',
        bodyDevelopment:
          'Repara na faixa vermelha superior aos vinte e seis segundos: um dólar vira dois, quatro, oito, dezesseis, trinta e dois... seis ticks contra e a margem inteira evapora ao vivo. Agora olha a janela verde inferior: o template da Biblioteca 24/7 mantém stake fixo de um dólar, absorve os losses vermelhos no Summary e desarma sozinho no limite de segurança.',
        payoffAndApiBridge:
          'Excluí qualquer robô com martingale solto e subi apenas os templates XML com trava rígida lá na Biblioteca 24/7 do perfil pra você validar na Conta Demo.',
        visualDirection:
          'Duas janelas Chrome --app empilhadas em 1080x1920: Topo com faixa #B71C1C mostrando progressão $1->$32 até derreter; Base com faixa #00C853 mantendo Stake: 1.00 USD intacto dentro da Safe Zone (140px direita / 220px base).',
      },
      {
        id: 'lab-script-3',
        title: 'Série 03 · Scanner WebSocket 24/7 + XML (Matriz Bilíngue PT-BR & ES-LATAM)',
        platform: 'TikTok, Reels & Canal Clone Espanhol',
        duration: '48 segundos',
        triggerUsed: 'Capa Padronizada Scanner 38ms + Duplicação Clean_Master.mp4',
        hook0to3s:
          'Sábado, duas e quarenta da manhã: antes de ligar qualquer bloco no Deriv Bot, eu olho essa tela de trinta e oito milissegundos.',
        retentionLoop12s:
          'Esse Scanner WebSocket lê os três índices sintéticos ao vivo via API Read: Crash 1000 tá lateral em laranja, mas o Volatility 100 de um segundo acabou de abrir tendência limpa.',
        bodyDevelopment:
          'Em vez de adivinhar ativo no escuro, corto direto pro DBot em modo aplicativo, arrasto o XML específico de tendência do Volatility 100 com trava de quinze dólares e solto o timelapse de duas frames por segundo. Em três horas de madrugada, vinte e quatro ciclos executados respeitando cada centavo do limite. [Versão ES-LATAM no mesmo Clean_Master: "Sábado, dos y cuarenta de la mañana. Bolsa y Forex cerrados..."]',
        payoffAndApiBridge:
          'Tanto o Scanner WebSocket 24/7 quanto o pacote XML estão liberados gratuitamente no link do perfil. Gera seu token Read na Conta Demo e testa neste fim de semana.',
        visualDirection:
          '00–04s: Tela real do Scanner WebSocket 24/7 (Ref 02 armazenada: pill DOMINGO 02:40 · B3 FECHADA + cards R_100 38ms, Boom 1000 e Crash 1000). 05–48s: Corte seco para importação do .xml no DBot em inglês universal pronto para exportar Clean_Master.mp4.',
      },
    ],
    forensicDossier: CANAL_02_FORENSIC_DOSSIER,
  },
  {
    id: 'canal-03-marcelo-ferraz',
    numberLabel: '03',
    name: 'Marcelo Ferraz · Sistemas & Risco',
    handle: '@marceloferraz.risco',
    mode: 'expert_ia',
    modeLabel: 'Com Expert de IA · Avatar 02 Armazenado',
    subNiche:
      'Engenharia de Sobrevivência Estatística, Proteção Patrimonial & Trava Institucional de Drawdown (2%) via API Deriv',
    platforms: [
      'YouTube Shorts',
      'TikTok',
      'Instagram Reels',
      'YouTube Longo (Auditorias & Gestão Multi-Ativos)',
    ],
    imageUrl: '/assets/aistudio/Gemini_Generated_Image_lpi6imlpi6imlpi6_b48e7a63.jpeg',
    secondaryImageUrl: '/assets/aistudio/Gemini_Generated_Image_ddw466ddw466ddw4__2__12966690.jpeg',
    imageAlt:
      'Marcelo Ferraz (41 anos), engenheiro de risco brasileiro sem óculos, têmporas grisalhas, barba curta 4mm e camisa polo azul-ardósia em escritório doméstico matinal com estante freijó, café preto, caderno de equações e MacBook rodando curva de drawdown.',
    viralThesis:
      'Disciplina emocional falha quando o capital sangra: ele desmonta gurus de "90% de acerto" com a calma de um cirurgião e mostra como um disjuntor mecânico via API Token trava a conta automaticamente ao bater 2.0% de recuo diário.',
    whyItScalesLtv:
      'Isolamento total de portfólio (zero canibalização com Lucas Quant): enquanto o Canal 01 captura volume jovem na madrugada, Marcelo Ferraz grava pela manhã (07h30–09h00) em home-office de madeira freijó e atrai médicos, engenheiros, empresários e traders maduros (35–55 anos) de Alto Ticket que preservam capital e operam Ouro, Forex e Sintéticos controlados por anos no seu link de afiliada.',
    targetAudience:
      'Médicos, engenheiros, empresários e traders capitalizados (35–55 anos) céticos com salas de sinais que buscam proteção patrimonial, auditoria matemática de extrato e travas automáticas de drawdown.',
    personaOrVisualIdentity: {
      headline:
        'Marcelo Augusto Ferraz (41 anos) · Ex-gestor de risco operacional · O Governante/Guardião (75%) + Sábio Cético (25%)',
      visualPrompt:
        'Maintaining the exact same 41-year-old Brazilian man, facial geometry, short dark hair with silver-gray temples, trimmed 4mm salt-and-pepper full beard, plain matte dark slate-navy pique polo shirt, brushed steel watch with brown leather strap, and authentic morning-lit Brazilian apartment home-office from the reference image: raw unedited iPhone 15 Pro 24mm photo, natural morning sunlight through horizontal window blinds, wooden bookshelf with real books and stacked papers, white split AC with wall conduit, wooden desk with MacBook Pro displaying clean drawdown risk dashboard, white coffee mug and handwritten notebook, visible skin pores, deep smartphone depth of field, zero studio lighting, zero artificial bokeh.',
      voiceAndCadence:
        'Barítono brasileiro maduro (38–44 anos), grave, seco, articulado e sem pressa (130–142 WPM, pausa cirúrgica de 0.5s antes de cravar percentuais de ruína). ElevenLabs Multilingual v2: Stability 72%–78%, Similarity 84%–85%, Style 0%–8% + Room Reverb curto (2.5%) e Room Tone diurno em -50dB.',
      editingRhythm:
        'Plano médio-curto matinal na mesa freijó (0–3s Hook frontal calmo), corte B-Roll POV para equações à caneta no caderno e Painel Guardião no MacBook lendo profit_table/statement via WebSocket v3, fechamento sereno apontando para auditoria gratuita em Conta Demo.',
    },
    derivApiFunnel: {
      leadMagnetName:
        'Painel Guardião de Patrimônio + Calculadora de Ruína Conectada via API Token Deriv',
      derivMarketFocus:
        'wss://ws.derivws.com/websockets/v3 · Ouro (frxXAUUSD), Forex Majors & Sintéticos Controlados (R_10, R_25)',
      apiMechanism:
        'Lê statement, profit_table, balance e proposal_open_contract via WebSocket v3 para auditar Expectativa Matemática real por ativo/horário e acionar trava automática (circuit breaker) ao atingir 2.0% de drawdown diário ou 3 losses seguidos.',
      stepByStepConversion: [
        'Short desmonta a farsa dos "90% de acerto" ou faz a autópsia real de como o 3º loss consecutivo destrói semanas de ganho na sexta à tarde.',
        'Profissional acessa o link do perfil para usar gratuitamente o Painel Guardião de Patrimônio e auditar seus últimos 100 trades.',
        'Cria ou vincula sua conta Deriv pelo seu link de afiliada, gera o API Token (iniciando na Conta Demo) e mantém o disjuntor de 2% ativo em operações multi-ativos de longo prazo e alto ticket LTV.',
      ],
    },
    viralTriggersApplied: [
      'Ataque Anti-Guru Cirúrgico ("Um único stop sem trava leva 14 dias de ganho de uma sala de 90% de acerto")',
      'Autópsia Matemática do 3º Loss ("94% do prejuízo aconteceu após as 15h de sexta-feira por sequestro biológico")',
      'Disjuntor Mecânico via API ("Minha conta corta a própria chave de API se o recuo bater dois por cento")',
    ],
    retentionBenchmarks: {
      hookRate3s: '76% projetado',
      avgWatchDuration: '53s em vídeo de 58s',
      postingCadence: '5 vídeos curtos/semana (manhã) + 1 auditoria profunda quinzenal no YouTube 16:9',
    },
    scripts: [
      {
        id: 'mf-script-1',
        title: 'A Fraude Matemática dos "90% de Acerto" (Assimetria Oculta)',
        platform: 'YouTube Shorts, Reels & TikTok',
        duration: '58 segundos',
        triggerUsed: 'Ataque Anti-Guru + Prova de Expectativa Matemática',
        hook0to3s:
          'Uma estratégia com noventa por cento de acerto é a forma mais rápida de destruir uma conta grande.',
        retentionLoop12s:
          'Parece contraditório, mas eu auditei dezenas de extratos reais de profissionais que caíram exatamente nessa armadilha. Repara no número da quarta coluna desse relatório aqui — é ali que mora a falência invisível.',
        bodyDevelopment:
          'Quem vende sala de sinais esconde a assimetria negativa: você ganha dez dólares em nove operações seguidas, acumula noventa... e na décima operação segura um prejuízo aberto sem trava que leva cento e quarenta. Sua expectativa matemática era negativa desde o primeiro clique, só estava mascarada pela taxa de acerto. Gestão séria não depende de torcida: quando você conecta um painel de risco direto no API Token da conta, o sistema calcula sua expectativa real por ativo e trava novas ordens no instante em que o recuo diário bate dois por cento.',
        payoffAndApiBridge:
          'Eu deixei essa calculadora e o painel Guardião gratuitos no link do perfil. Conecta primeiro na sua conta Demo, audita seus últimos cem trades e enxerga a matemática nua do seu operacional.',
        visualDirection:
          '0-3s: Marcelo frontal na mesa freijó sob luz solar da persiana, polo azul-ardósia e relógio de couro marrom visível. 15-38s: Corte B-Roll para caderno escrito à mão + Painel Guardião no MacBook expondo a assimetria (-$140 vs +$10).',
      },
      {
        id: 'mf-script-2',
        title: 'Autópsia do Terceiro Loss (Por Que Engenheiros e Médicos Quebram Sexta à Tarde)',
        platform: 'Instagram Reels, Shorts & TikTok',
        duration: '60 segundos',
        triggerUsed: 'Autópsia de Patrimônio + Alívio de Culpa Institucional',
        hook0to3s:
          'Noventa e quatro por cento do prejuízo dessa conta aconteceu depois das quinze horas de uma única sexta-feira.',
        retentionLoop12s:
          'O dono desse extrato não é nenhum amador imprudente — é um engenheiro experiente que operou com disciplina durante vinte e dois dias seguidos. O que aconteceu na sexta às três da tarde não foi falha técnica. Foi sequestro biológico após o terceiro stop.',
        bodyDevelopment:
          'Olha a curva de patrimônio puxada via WebSocket oficial: até a operação número dois do dia, o risco por entrada era fixo em meio por cento no Ouro. A partir do terceiro loss seguido, o tamanho do lote triplica em onze minutos tentando recuperar o dia. Em qualquer mesa institucional, um disjuntor automático teria desligado o terminal dele às quinze e zero quatro. Você não precisa ser sobre-humano — só precisa de uma trava mecânica externa que bloqueie sua sessão antes da espiral emocional começar.',
        payoffAndApiBridge:
          'O Painel Guardião que faz essa leitura automática via API Token está liberado gratuitamente no link do perfil. Configura seu teto diário no simulador e nunca mais opere sem disjuntor.',
        visualDirection:
          '0-4s: Marcelo apontando calmamente com a caneta preta para o relatório. 16-42s: Close nítido na curva verde/vermelha do MacBook mostrando onde o circuit breaker de 2.0% teria estancado o drawdown às 15h04.',
      },
      {
        id: 'mf-script-3',
        title: 'O Mito de Operar Muito (Overtrading Auditado via profit_table)',
        platform: 'YouTube Shorts & TikTok',
        duration: '55 segundos',
        triggerUsed: 'Revelação Estatística via API + Dupla Trava Gêmea',
        hook0to3s:
          'Se você faz mais de seis operações por dia, você provavelmente está trabalhando de graça para o ruído do gráfico.',
        retentionLoop12s:
          'Quando a gente puxa a tabela profit_table direto pela API oficial da corretora e separa o resultado por ordem cronológica do dia, aparece um padrão assustador quase em toda conta manual.',
        bodyDevelopment:
          'As três primeiras operações da manhã, feitas com mente descansada e critério limpo, concentram quase todo o retorno positivo do mês. Da quinta operação em diante, a expectativa matemática despenca: entra fadiga decisória, entra tédio e entra devolução de lucro. Por isso meu painel tem duas travas gêmeas na API: teto de perda diária e teto de cliques diários. Bateu a cota estatística, o dia acabou.',
        payoffAndApiBridge:
          'Quer rodar esse diagnóstico no seu próprio histórico? O acesso gratuito ao Painel Guardião e o guia do token de leitura estão no link do perfil.',
        visualDirection:
          '0-3s: Marcelo em enquadramento 9:16 sereno com caneca branca de café ao lado. 17-39s: B-Roll POV das mãos anotando a queda de expectativa a partir do 5º trade diante do MacBook conectado ao endpoint profit_table.',
      },
    ],
  },
  {
    id: 'canal-04-autopsia-grafico',
    numberLabel: '04',
    name: 'Autópsia do Gráfico · Motion 2.5D',
    handle: '@autopsiadografico',
    mode: 'faceless_dark',
    modeLabel: '100% Dark Faceless · Motion 2.5D',
    subNiche:
      'Dissecação Geométrica 2.5D de Padrões de Preço (Teoria vs. Armadilha) + Bots XML & Disjuntor API Deriv',
    platforms: [
      'TikTok (9:16 Sem Voz · Global)',
      'YouTube Shorts (9:16)',
      'Instagram Reels (9:16)',
      'YouTube Longo (16:9 · 8–12 min)',
    ],
    imageUrl: '/assets/canal_04_autopsia_25d_avatar.svg',
    imageAlt:
      'Grade carbono escura #0B0E14 em perspectiva isométrica 2.5D com duas velas verdes cirúrgicas, linha tracejada amarela, nó luminoso e cursor apontando no centro com trava API LOCK 2%.',
    viralThesis:
      'Animação geométrica 2.5D hipnótica guiada por cursor (Modo Papel Claro #F4F5F7 vs. Modo Arena API #0B0E14): rompe 100% a barreira de idioma nos Shorts com Dark Phonk + Foley tátil e converte pesado no YouTube Longo entregando o Atlas Esquemático + Bot XML/Disjuntor na API Deriv.',
    whyItScalesLtv:
      'Enquanto canais gringos desse estilo só vendem PDFs estáticos (e o iniciante quebra clicando atrasado sem stop), o @autopsiadografico entrega de graça o Caderno de 20 Padrões + Template XML DBot e Monitor WebSocket com Circuit Breaker. O seguidor abre a conta Deriv pelo link embutido no Atlas, gera o API Token na Demo e reaproveita 80% das cenas 2.5D dos Shorts no vídeo semanal de 10 minutos.',
    targetAudience:
      'Audiência global de trading (PT/ES/EN sem barreira vocal nos Shorts), iniciantes e intermediários atraídos por padrões visuais limpos que sofrem com violinadas manuais e querem travas automatizadas.',
    personaOrVisualIdentity: {
      headline:
        'O Anatomista Gráfico / Perito Geométrico · Tactile 2.5D Isometric Chart Motion (Cursor Tracking 3D)',
      visualPrompt:
        'Tactile 2.5D isometric financial chart animation frame, 3D tilted plane (RotateX +18deg, RotateY -20deg, RotateZ +4deg, 35mm lens subtle peripheral depth of field). Dual grid system: Mode A off-white technical blueprint paper (#F4F5F7) with crisp #D0D5DD 64px grid lines, vibrant teal-green (#00A878) and coral-red (#F04438) candlesticks casting realistic physical drop-shadows (4px 8px 10px), dashed black geometric projection vectors (AB=CD, 100% amplitude), amber pivot nodes (#F59E0B) with 3px black stroke; Mode B deep dark carbon arena (#0B0E14) with steel-blue grid (#1F2937), surgical neon green (#10B981) and crimson (#EF4444) candles, glowing green TARGET zone, solid red STOP-LOSS / API CIRCUIT BREAKER barrier, and a high-contrast black-and-white vector cursor arrow tracking the breakout point.',
      voiceAndCadence:
        'Engenharia Sonora Dual — Shorts 9:16 (22s–35s): Zero locução (alcance global), Dark Phonk 105–122 BPM com filtro Low-Pass submerso na Ficha Técnica + Foley tátil (catraca, pop mecânico, caneta ASMR, ticks). YouTube Longo 16:9 (8–12m): Barítono Documental ElevenLabs Multilingual v2 (145 WPM · Stability 72% · Similarity 84% · Style 6%) + Dark Ambient (-26dB).',
      editingRhythm:
        'Frame 0.0s já abre com câmera 3D inclinada perseguindo o cursor; estalo de nós e badges táteis; aos 65%–75% do Short entra Blur 25px + Ficha Física do Caderno com mão traçando a seta final ("CADERNO + BOT API NA BIO") antes do drop musical e disparo das velas até o TARGET / TRAVA API.',
    },
    derivApiFunnel: {
      leadMagnetName:
        'Atlas Visual Autópsia (20 Padrões Auditados) + Pacote Bots XML DBot & Disjuntor API Deriv',
      derivMarketFocus:
        'wss://ws.derivws.com/websockets/v3 + DBot XML · 1HZ100V, R_75, BOOM1000, CRASH1000 & frxXAUUSD',
      apiMechanism:
        'Cada ficha do Atlas possui um código de execução (ex.: PADRÃO #04 BULLISH FLAG + TRAVA ANTI-VIOLINADA 2-LOSS). Para importar o XML pronto no Deriv Bot ou ligar o Monitor WebSocket via ticks_history, o seguidor cria a conta Deriv pelo link oficial do Atlas e gera seu API Token na Conta Demo.',
      stepByStepConversion: [
        'Short 2.5D sem voz prende até o fim com a Interrupção Zeigarnik da Ficha Técnica desenhada à mão ("CADERNO + BOT XML NA BIO").',
        'No episódio semanal 16:9 (8–12 min), a Mesa de Perícia Widescreen prova em 500 ocorrências via API a diferença entre clique humano atrasado e execução com Disjuntor.',
        'Seguidor baixa o Atlas gratuito, cria conta Deriv pelo link embutido, importa o XML com Stop-Loss/Circuit Breaker na Demo e escala LTV recorrente.',
      ],
    },
    viralTriggersApplied: [
      'Hipnose Tátil 2.5D Sem Fronteira de Idioma (Cursor Tracking 3D + Dark Phonk + Foley ASMR)',
      'Interrupção Zeigarnik aos 70% (Blur 25px + Ficha do Caderno com mão desenhando antes do payoff)',
      'Contraste Visual Teoria vs. Arena Real (Inversão do Papel Claro #F4F5F7 para Carbono Escuro #0B0E14 na violinada)',
      'Sinergia 80% Reaproveitada (5 Shorts 9:16 da semana montam 1 Documentário 16:9 campeão de LTV)',
    ],
    retentionBenchmarks: {
      hookRate3s: '84% projetado (0.0s em movimento)',
      avgWatchDuration: '25s em Short de 26s · 6m45s em 10m',
      postingCadence: '5 a 7 Shorts 9:16/sem (Sem Voz) + 1 Vídeo Longo 16:9/sem (8–12 min)',
    },
    scripts: [
      {
        id: 'ag-script-1',
        title: 'F-CURTO 01 · Geometria Pura: Três Vales e o Rio (AB=CD · 100% Amplitude)',
        platform: 'TikTok, Shorts & Reels (9:16 · Zero Voz + Phonk/SFX)',
        duration: '26 segundos',
        triggerUsed: 'Hipnose Geométrica 2.5D + Interrupção Zeigarnik na Ficha',
        hook0to3s:
          '[00.0s–02.5s · SEM VOZ] Câmera 3D (RotateY -20°) já em movimento segue o cursor puxando linha vermelha grossa em 2 topos descendentes (Badge: LINHA DE RESISTÊNCIA + grave Dark Phonk 115 BPM).',
        retentionLoop12s:
          '[02.5s–15.5s] Cursor traça zigue-zague pontilhado nos 3 vales (1º, 2º, 3º FUNDO), marca BREAK no rompimento, mede 100% do 1º vale e projeta exaustão em [C] com GATILHO API SHORT, STOP-LOSS e TARGET [D].',
        bodyDevelopment:
          '[15.5s–20.0s · INTERRUPÇÃO ZEIGARNIK] Grade 3D recebe Blur 25px; Phonk entra em filtro Low-Pass submerso. Surge a Ficha Branca do Caderno de Autópsia onde uma mão com caneta preta desenha a seta final do rio (scribble ASMR) sob o topo: CADERNO + BOT XML NA BIO.',
        payoffAndApiBridge:
          '[20.0s–26.0s · PAYOFF] Foco seco volta à grade 3D com drop pesado do Phonk; velas vermelhas imprimem rápido respeitando o STOP-LOSS até cravar TARGET ATINGIDO · EXECUÇÃO FRIA (Atlas + Bot XML na bio).',
        visualDirection:
          'Modo A (#F4F5F7 Papel Claro), idêntico ao Vídeo Ref 01 armazenado: sombra projetada nos candles, cotas azuis 100% AB=CD, ficha técnica com mão ilustrada aos 15.5s e disparo veloz de ticks no desfecho.',
      },
      {
        id: 'ag-script-2',
        title: 'F-CURTO 02 · A Armadilha: Bullish Flag & Autópsia de Violinada (Humano vs. API)',
        platform: 'TikTok, Shorts & Reels (9:16 · Claro -> Glitch Escuro)',
        duration: '32 segundos',
        triggerUsed: 'Quebra de Crença Visual (Teoria do Livro vs. Captura de Liquidez)',
        hook0to3s:
          '[00.0s–04.0s · MODO CLARO] Cursor desenha FLAGPOLE e FLAG perfeitos; cursor humano apressado clica no primeiro pavio acima da bandeira estampando alerta vermelho: ENTRADA HUMANA (IMPULSO · 450ms).',
        retentionLoop12s:
          '[08.0s–16.0s · GLITCH PARA MODO ESCURO #0B0E14] O papel branco queima para a grade carbono escura: a vela deixa pavio longo (FAKEOUT), despenca e o humano arrasta o stop para baixo até o COLAPSO (-$420).',
        bodyDevelopment:
          '[16.0s–21.0s · FICHA FORENSE] Fundo desfoca; entra a ficha AUTÓPSIA #014: FALSO ROMPIMENTO — GUIA + FILTRO API NA BIO mostrando à caneta a diferença entre pavio de euforia e fechamento confirmado.',
        payoffAndApiBridge:
          '[21.0s–32.0s · RESOLUÇÃO API] Gráfico rebobina 6 velas no Grid Escuro. Badge verde [FILTRO API DERIV: AGUARDA FECHAMENTO + TRAVA 2%] ignora a violinada, entra em 38ms e crava o TARGET amarelo/verde.',
        visualDirection:
          'Combina Modo A (#F4F5F7) nos primeiros 8s com inversão glitch para Modo B (#0B0E14, referência direta do Vídeo Ref 02 Bullish Flag) destacando zonas translúcidas de STOP-LOSS e TARGET.',
      },
      {
        id: 'ag-script-3',
        title: 'F-LONGO 01 · Testamos os 5 Padrões Mais Famosos em 1.000 Trades via API (3 Quebraram)',
        platform: 'YouTube Longo Widescreen (16:9 · Barítono 145 WPM)',
        duration: '10 minutos',
        triggerUsed: 'Documentário Forense Widescreen + Prova Estatística de 1.000 Trades',
        hook0to3s:
          'Se você já estudou análise gráfica por cinco minutos na internet, já viu essa bandeira perfeita prometendo lucro fácil — até três velas vermelhas esmagarem quem clicou atrasado.',
        retentionLoop12s:
          'Conectamos um script direto no WebSocket oficial para testar 1.000 ocorrências reais dos cinco padrões mais famosos: três destruíram a conta manual e apenas dois sobreviveram com filtro.',
        bodyDevelopment:
          'Em Mesa 3D Infinita 16:9 com HUD lateral de telemetria (18% da tela), disseca Três Vales e o Rio (AB=CD), Bullish Flag (degradação do payoff 3:1 para 1:1 pela latência humana), Topo Duplo Apressado e Falso Rompimento, provando em 200 trades lado a lado que o Disjuntor de 2 Loss Diários via API vale mais que o desenho.',
        payoffAndApiBridge:
          'Compilei as fichas técnicas dos cinco padrões junto com os templates XML já travados para rodar no simulador oficial. Pacote gratuito no primeiro link da descrição: abra sua conta Demo, gere o API Token de leitura e valide cada número sem arriscar um centavo.',
        visualDirection:
          'Palco 2.5D 16:9 (80% da tela com 3x histórico de velas) + HUD fosco superior esquerdo; capítulos alternam Papel Claro (#F4F5F7) na teoria e Carbono Escuro (#0B0E14) no teste via ticks_history.',
      },
    ],
    forensicDossier: CANAL_04_FORENSIC_DOSSIER,
  },
];

