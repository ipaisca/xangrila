import { Post } from './types';

export const CAMPAIGN_END_DATE = "2026-01-09T22:00:00";

export const POSTS_DATA: Post[] = [
  // FASE 1
  { date: "26/Nov/2025", format: "Carrossel", theme: "Mapa de Setores", briefing: "Capa 3D 'Onde curtir?'. Mapa isométrico. Cores neon dividindo VIP/Front/Onstage.", stories: "Enquete: Qual setor é a sua cara?", phase: "fase1", type: "content" },
  { date: "27/Nov/2025", format: "Reels Motion", theme: "Save the Date / Lineup", briefing: "Arte oficial animada. Fundo pulsando no beat. Tipografia com impacto.", stories: "Countdown Sticker: Faltam X dias.", phase: "fase1", type: "content" },
  { date: "28/Nov/2025", format: "Foto Manipulação", theme: "O Palco dos Sonhos", briefing: "Maori vazia manipulada com luzes, lasers e logo GL gigante.", stories: "Link de compra: 'Já imaginou estar aqui?'", phase: "fase1", type: "content" },
  { date: "29/Nov/2025", format: "Reels Cortes", theme: "A Emoção do Show", briefing: "Edição rápida. Clipes antigos do GL + Banco de imagem verão. Filtro quente.", stories: "Música no talo. Link: 'Garanta seu lugar'.", phase: "fase1", type: "content" },
  { date: "30/Nov/2025", format: "Estático Clean", theme: "Aviso de Virada de Lote", briefing: "Fundo preto, texto minimalista: 'LOTE ATUAL: 85% VENDIDO'.", stories: "Repost com GIF de Alerta.", phase: "fase1", type: "content" },
  { date: "01/Dez/2025", format: "Reels Tipo", theme: "Hit do Momento", briefing: "Kinetic Typography. Só letra gigante batendo com a música. Cores piscando.", stories: "Box: Complete a música.", phase: "fase1", type: "content" },
  { date: "02/Dez/2025", format: "Carrossel", theme: "Por que 'Onstage'?", briefing: "Foco Ticket Alto. Fotos: Parrilla, Whisky, Visão do Palco.", stories: "Close em bebidas premium.", phase: "fase1", type: "content" },

  // FASE 2 (Includes Countdowns)
  { date: "05/Dez/2025", format: "Reels Remix", theme: "O Verão te Espera", briefing: "Mix de vídeos Xangri-lá (praia) + Hits animados.", stories: "Termômetro de ansiedade.", phase: "fase2", type: "content" },
  { date: "10/Dez/2025", format: "Estático", theme: "⚠️ Faltam 30 Dias", briefing: "Arte minimalista elegante. Número 30 dourado em destaque.", stories: "Sticker Contagem Regressiva: 30 dias.", phase: "fase2", type: "countdown" },
  { date: "10/Dez/2025", format: "Estático", theme: "Checklist de Verão", briefing: "Estilo bloco de notas: Óculos, Protetor, Ingresso GL.", stories: "O que não pode faltar na mala?", phase: "fase2", type: "content" },
  { date: "15/Dez/2025", format: "Motion", theme: "⏳ Faltam 25 Dias", briefing: "Fundo preto. Texto piscando levemente. 'Está passando rápido'.", stories: "Lembrete de virada de lote.", phase: "fase2", type: "countdown" },
  { date: "15/Dez/2025", format: "Reels VFX", theme: "O Setlist dos Sonhos", briefing: "Vinil girando ou playlist 3D animada.", stories: "Caixinha: Qual música não pode faltar?", phase: "fase2", type: "content" },
  { date: "20/Dez/2025", format: "Estático", theme: "⚠️ Faltam 20 Dias", briefing: "Tipografia 3D metálica. Sensação de peso e importância.", stories: "Marque quem vai com você.", phase: "fase2", type: "countdown" },
  { date: "20/Dez/2025", format: "Carrossel", theme: "Dicas de Look", briefing: "Moodboard 'Fit do Embaixador'. Inspiração de roupas.", stories: "Votação de Looks.", phase: "fase2", type: "content" },
  { date: "24/Dez/2025", format: "Motion", theme: "Feliz Natal", briefing: "GL com gorro (manipulação). Partículas de ouro/neve.", stories: "Desejo de Natal da equipe.", phase: "fase2", type: "content" },
  { date: "25/Dez/2025", format: "Story/Feed", theme: "🎁 Faltam 15 Dias", briefing: "Tema Natalino + Urgência. 'O melhor presente chega em 15 dias'.", stories: "Contagem regressiva no almoço.", phase: "fase2", type: "countdown" },
  { date: "26/Dez/2025", format: "Reels", theme: "O Presente que faltou", briefing: "Não ganhou o que queria? Se dê o ingresso de presente.", stories: "Link direto de compra.", phase: "fase2", type: "content" },
  { date: "30/Dez/2025", format: "Motion", theme: "🔥 Faltam 10 Dias", briefing: "Entrando na zona quente. Cores neon vibrantes. Alarme.", stories: "Ansiedade a mil!", phase: "fase2", type: "countdown" },
  { date: "30/Dez/2025", format: "Estático", theme: "Meta de Ano Novo", briefing: "Texto: 'Meta 2026: Começar o ano com o Embaixador'.", stories: "Sua meta nº 1 é...", phase: "fase2", type: "content" },

  // FASE 3 (High Urgency)
  { date: "01/Jan/2026", format: "Reels Épico", theme: "BEM-VINDO 2026", briefing: "Fogos + Melhores momentos. 'O ano começou'.", stories: "Contagem: Faltam 8 dias.", phase: "fase3", type: "content" },
  { date: "02/Jan/2026", format: "Estático", theme: "🚨 Faltam 7 Dias", briefing: "Número 7 gigante em vidro/neon. Uma semana exata.", stories: "Sequência de hype diária.", phase: "fase3", type: "countdown" },
  { date: "03/Jan/2026", format: "Reels Info", theme: "Como Chegar", briefing: "Google Earth Studio Zoom: Espaço -> Xangri-lá.", stories: "Mapa estático com pontos.", phase: "fase3", type: "content" },
  { date: "04/Jan/2026", format: "Motion", theme: "✋ Faltam 5 Dias", briefing: "Mão mostrando 5 dedos ou número 5 em chamas.", stories: "Faltam 5 dias!!!", phase: "fase3", type: "countdown" },
  { date: "04/Jan/2026", format: "Carrossel", theme: "Pode x Não Pode", briefing: "Infográfico clean com ícones vetoriais. Regras.", stories: "Box de dúvidas.", phase: "fase3", type: "content" },
  { date: "05/Jan/2026", format: "Estático", theme: "Faltam 4 Dias", briefing: "Número 4 estilizado.", stories: "Depoimentos de fãs.", phase: "fase3", type: "countdown" },
  { date: "06/Jan/2026", format: "Motion", theme: "⏰ Faltam 3 Dias", briefing: "Efeito Tic-Tac. Relógio correndo rápido.", stories: "Está chegando!!", phase: "fase3", type: "countdown" },
  { date: "06/Jan/2026", format: "Reels Teaser", theme: "A Estrutura", briefing: "Imagens da montagem do palco.", stories: "A montagem começou.", phase: "fase3", type: "content" },
  { date: "07/Jan/2026", format: "Estático", theme: "💣 Faltam 2 Dias", briefing: "Design agressivo. Vermelho e Preto. 'Última chance'.", stories: "Link, Link, Link.", phase: "fase3", type: "countdown" },
  { date: "07/Jan/2026", format: "Estático", theme: "ÚLTIMOS INGRESSOS", briefing: "Alerta de Sold Out iminente.", stories: "Print da tela de vendas.", phase: "fase3", type: "content" },
  { date: "08/Jan/2026", format: "Reels Hype", theme: "😱 É AMANHÃ", briefing: "Edição muito rápida. Voz GL 'Aí bebê'. Drop insano.", stories: "Já separou o look?", phase: "fase3", type: "countdown" },
  { date: "09/Jan/2026", format: "Múltiplos", theme: "👑 É HOJE!", briefing: "Manhã: Bom dia Embaixador. Tarde: Portões abrem 22h.", stories: "Cobertura completa.", phase: "fase3", type: "countdown" }
];