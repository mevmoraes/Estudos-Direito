/* Estrutura-base do banco de questões.
 * As questões ficam em arquivos separados (um por prova) que fazem EST_BANCO.questoes.push(...).
 * Veja ATUALIZAR-BANCO.md para o passo a passo de inclusão de novas questões.
 */
window.EST_BANCO = {
  versao: "2026-12-15",
  titulo: "Estudos de Direito",
  estudante: "Ícaro",

  /* Arquivos de origem analisados (relatório de cobertura) */
  fontes: {
    A: {
      nome: "DIR 341 — 2ª Prova (12.12.2022) — Gabarito 1",
      instituicao: "Universidade Federal de Viçosa — Departamento de Direito",
      arquivo: "PROVA 16-12/Prova 2.pdf",
      descricao: "PDF de 8 páginas (fotos da prova). 20 questões objetivas, todas legíveis. O quadro de respostas da 1ª página está preenchido em vermelho e foi usado como gabarito.",
      questoesNaProva: 20
    },
    B: {
      nome: "Prova “Gabarito 01” (litisconsórcio, competência e intervenção de terceiros)",
      instituicao: "Não identificada nas fotos (mesmo padrão gráfico da prova de DIR 341)",
      arquivo: "PROVA 16-12/IMG-20261215-WA0070.jpg, WA0071.jpg, WA0073.jpg, WA0075.jpg, WA0074.jpg, WA0072.jpg",
      descricao: "Seis fotos de uma prova de 8 páginas. Só aparecem as páginas 2/8, 3/8, 4/8 e duas páginas finais. Sem quadro de respostas. As questões 11 a 16 não foram fotografadas.",
      questoesNaProva: 18
    },
    C: {
      nome: "Prova não identificada (página 5/6)",
      instituicao: "Não identificada na foto",
      arquivo: "PROVA 16-12/IMG-20261215-WA0068.jpg",
      descricao: "Captura de tela de uma única página, em baixa resolução, com um botão do aplicativo cobrindo parte das alternativas da questão 20.",
      questoesNaProva: 20
    }
  },

  /* Todos os arquivos do repositório e o que cada um contém */
  arquivos: [
    { arquivo: "PROVA 16-12/Prova 2.pdf", tipo: "PDF (imagens, sem texto pesquisável)", conteudo: "Prova A completa: questões 1 a 20 e quadro de respostas.", questoes: "A01–A20" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0066.jpg", tipo: "Foto (captura de tela)", conteudo: "Duplicata da página 6/8 da Prova A (questões 14, 15 e 16).", questoes: "duplicata de A14–A16" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0067.jpg", tipo: "Foto (recorte)", conteudo: "Duplicata da questão 3 da Prova A.", questoes: "duplicata de A03" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0068.jpg", tipo: "Foto (captura de tela)", conteudo: "Prova C, página 5/6: final da questão 19 e questão 20.", questoes: "C19 (fragmento), C20" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0069.jpg", tipo: "Foto (recorte)", conteudo: "Duplicata do final da questão 5 e da questão 6 da Prova A.", questoes: "duplicata de A05–A06" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0070.jpg", tipo: "Foto", conteudo: "Prova B, página 2/8: final da questão 1, questões 2 e 3, início da questão 4.", questoes: "B01 (fragmento), B02, B03, B04" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0071.jpg", tipo: "Foto", conteudo: "Outra foto da mesma página 2/8 da Prova B (duplicata da WA0070, mostra uma linha a mais da questão 1).", questoes: "duplicata de B01–B04" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0072.jpg", tipo: "Foto", conteudo: "Prova B, página final: julgados “c” (final), “d” e “e” da questão 18.", questoes: "B18" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0073.jpg", tipo: "Foto", conteudo: "Prova B, página 3/8: final da questão 4, questões 5 e 6, início da questão 7.", questoes: "B04, B05, B06, B07" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0074.jpg", tipo: "Foto (desfocada)", conteudo: "Prova B: final da questão 17 e início da questão 18 (instruções e julgados “a”, “b” e início do “c”).", questoes: "B17 (fragmento), B18" },
    { arquivo: "PROVA 16-12/IMG-20261215-WA0075.jpg", tipo: "Foto (desfocada)", conteudo: "Prova B, página 4/8: final da questão 7, questões 8 e 9, enunciado da questão 10 (sem as alternativas).", questoes: "B07, B08, B09, B10 (fragmento)" },
    { arquivo: "PROVA 16-12/TESTE", tipo: "Arquivo de texto", conteudo: "Arquivo de teste (contém apenas um ponto). Sem questões.", questoes: "—" },
    { arquivo: "README.md", tipo: "Markdown", conteudo: "Descrição do repositório. Sem questões.", questoes: "—" }
  ],

  /* Padrões de confusão: cada alternativa errada pode apontar para um destes.
   * tipo: conceito | norma | competencia | interpretacao | aplicacao  (usado nas hipóteses de causa do erro) */
  confusoes: {
    "ass-simples-litis": { rotulo: "Assistência simples × assistência litisconsorcial", tipo: "conceito",
      revisar: "Na simples, o terceiro tem relação com o assistido (interesse reflexo — arts. 121 a 123). Na litisconsorcial, a sentença influi na relação entre o terceiro e o adversário do assistido (art. 124); é o caso do adquirente do bem litigioso (art. 109, § 2º) e do substituído (art. 18, p. único)." },
    "espontanea-provocada": { rotulo: "Intervenção espontânea × provocada", tipo: "conceito",
      revisar: "Espontânea: o terceiro pede para entrar (assistência). Provocada: uma parte o traz (denunciação, chamamento, IDPJ). O amicus curiae pode ser dos dois modos (art. 138)." },
    "acao-insercao": { rotulo: "Intervenção por ação × por inserção", tipo: "conceito",
      revisar: "Por ação: a intervenção traz uma nova demanda (denunciação = ação regressiva). Por inserção: o terceiro ingressa em relação processual já existente, sem pedido novo (assistência, amicus curiae)." },
    "sucessao-substituicao": { rotulo: "Sucessão processual × substituição processual × representação", tipo: "conceito",
      revisar: "Sucessão = troca de parte (arts. 108 a 110). Substituição = alguém em nome próprio defende direito alheio (art. 18). Representação = alguém em nome alheio defende direito alheio (não é parte)." },
    "necessario-unitario": { rotulo: "Litisconsórcio necessário × unitário", tipo: "conceito",
      revisar: "Necessário diz respeito à obrigatoriedade de formação (art. 114). Unitário diz respeito ao resultado uniforme (art. 116). Existem as quatro combinações: necessário unitário, necessário simples (usucapião), facultativo unitário (condôminos na reivindicatória) e facultativo simples." },
    "regime-litisconsortes": { rotulo: "Regime dos atos no litisconsórcio simples × unitário", tipo: "norma",
      revisar: "Art. 117: no simples, litigantes distintos (atos de um não prejudicam nem beneficiam os outros). No unitário, atos e omissões de um não prejudicam os demais, mas podem beneficiá-los. Recurso: art. 1.005." },
    "fontes-litisconsorcio": { rotulo: "Comunhão × conexão × afinidade (art. 113)", tipo: "conceito",
      revisar: "Comunhão de direitos ou obrigações (I): a mesma relação jurídica, como na solidariedade. Conexão (II): mesmo pedido ou mesma causa de pedir. Afinidade (III): só um ponto comum de fato ou de direito, com relações jurídicas distintas." },
    "multitudinario": { rotulo: "Limitação do litisconsórcio multitudinário", tipo: "norma",
      revisar: "Art. 113, § 1º: só o litisconsórcio FACULTATIVO pode ser limitado, quando comprometer a rápida solução do litígio ou dificultar a defesa ou o cumprimento da sentença." },
    "denunciacao-chamamento": { rotulo: "Denunciação da lide × chamamento ao processo", tipo: "conceito",
      revisar: "Denunciação (art. 125): direito de regresso/evicção; cabe ao autor ou ao réu; é uma ação. Chamamento (art. 130): só o réu, para trazer coobrigados (afiançado, cofiadores, devedores solidários)." },
    "denunciacao-legitimados": { rotulo: "Quem pode denunciar a quem", tipo: "aplicacao",
      revisar: "Só quem é PARTE denuncia (art. 125, caput), e só contra quem lhe deve garantia: o alienante imediato (I) ou o obrigado a indenizar em regresso (II). Antes de marcar, desenhe a cadeia: quem vendeu a quem?" },
    "denunciacao-julgamento": { rotulo: "Quando a denunciação é julgada", tipo: "norma",
      revisar: "Art. 129: a denunciação só é julgada se o denunciante for VENCIDO na ação principal. Se ele vencer, o pedido da denunciação não é examinado. Tudo na mesma sentença." },
    "denunciacao-obrigatoriedade": { rotulo: "Denunciação: dever, ônus ou faculdade", tipo: "norma",
      revisar: "Art. 125, § 1º: quem não denuncia não perde o direito de regresso — poderá exercê-lo em ação autônoma. O art. 456 do CC, que sustentava a “obrigatoriedade”, foi revogado." },
    "per-saltum": { rotulo: "Denunciação per saltum × execução per saltum", tipo: "norma",
      revisar: "Denunciação: só ao alienante IMEDIATO (art. 125, I) — não se pula elos da cadeia. Execução: o autor pode cumprir a sentença diretamente contra o denunciado (art. 128, p. único)." },
    "amicus-natureza": { rotulo: "Natureza e requisitos do amicus curiae", tipo: "conceito",
      revisar: "Art. 138: pessoa natural ou jurídica, órgão ou entidade especializada, com representatividade adequada; de ofício ou a requerimento; interesse institucional (não jurídico); é intimado, não citado; em regra não recorre." },
    "idpj-procedimento": { rotulo: "Procedimento do IDPJ", tipo: "norma",
      revisar: "Arts. 133 a 137: depende de pedido da parte ou do MP (nunca de ofício); cabe em todas as fases; o sócio é CITADO logo após a instauração; decide-se por decisão interlocutória; vale para a desconsideração inversa." },
    "citacao-intimacao": { rotulo: "Citação × intimação do terceiro", tipo: "norma",
      revisar: "Amicus curiae: intimação (art. 138). Sócio no IDPJ: citação (art. 135). Denunciado e chamado: citação (arts. 126 e 131)." },
    "generalizacao": { rotulo: "Generalizações absolutas (“sempre”, “somente”, “em qualquer caso”)", tipo: "interpretacao",
      revisar: "Em Processo Civil quase toda regra tem exceção. Ao ver “sempre”, “somente”, “em todos os casos”, “em nenhuma hipótese”, procure a exceção antes de marcar." },
    "sucessao-regras": { rotulo: "Regras da sucessão processual (inter vivos × causa mortis)", tipo: "norma",
      revisar: "Inter vivos (art. 109): depende do consentimento da parte contrária. Causa mortis (art. 110): independe de consentimento, mas não ocorre se o direito for intransmissível (art. 485, IX)." },
    "competencia-etapas": { rotulo: "Etapas de determinação da competência", tipo: "competencia",
      revisar: "Ordem usual do raciocínio: (1) Justiça competente; (2) competência originária — órgão superior ou inferior; (3) foro; (4) juízo; (5) competência interna; (6) competência recursal." },
    "capacidades": { rotulo: "Capacidade de ser parte × personalidade jurídica × capacidade postulatória", tipo: "conceito",
      revisar: "Entes sem personalidade jurídica podem ser parte (art. 75, IX). Capacidade postulatória é a aptidão para praticar atos em juízo (em regra, do advogado; exceção: JEC até 20 salários mínimos — art. 9º da Lei 9.099/95)." },
    "litisconsorcio-outras": { rotulo: "Litisconsórcio × outras figuras (assistência, chamamento)", tipo: "conceito",
      revisar: "Quem deve ser citado porque a sentença o atinge diretamente é litisconsorte necessário (parte), não assistente. Chamamento ao processo só existe nas hipóteses do art. 130." }
  },

  questoes: []
};
