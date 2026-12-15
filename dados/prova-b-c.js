/* PROVA B — “Gabarito 01” (fotos WA0070 a WA0075) e PROVA C (foto WA0068)
 * Nenhuma das duas traz gabarito. Por isso:
 *  - status "fundamentado": não há gabarito no material; a resposta indicada decorre de lei/doutrina conferida. Pontua, mas fica sinalizada.
 *  - status "pendente":     resposta não pôde ser confirmada com segurança. NÃO pontua; fica só para consulta, com análise apresentada como hipótese.
 *  - status "incompleta":   a foto não traz a questão inteira (falta enunciado ou alternativas). Registrada para rastreabilidade; não pode ser resolvida.
 * As marcações a caneta visíveis nas fotos são de quem fez a prova e NÃO foram usadas como gabarito.
 */
(function () {
  var Q = window.EST_BANCO.questoes;
  var SEMGAB = "Não há gabarito no material. Resposta indicada com base na legislação e na doutrina (ver comentário).";
  function add(o) {
    o.disciplina = "Direito Processual Civil";
    if (!o.tipo) o.tipo = "multipla";
    if (o.status === "fundamentado") o.gabaritoOrigem = SEMGAB;
    Q.push(o);
  }

  /* ───────────── PROVA B ───────────── */

  add({
    id: "B01", prova: "B", numero: 1, status: "incompleta",
    tema: "Competência", subtema: "Competência de foro e de juízo", assunto: "Preliminares de incompetência e ilegitimidade passiva de órgão público",
    dificuldade: 2,
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0071.jpg e WA0070.jpg", pagina: "2/8" },
    motivo: `A foto começa no meio do enunciado: falta todo o início do caso (que está na página 1/8, não fotografada). Sem os fatos, não é possível resolver nem validar a questão.`,
    enunciado: `[…] caráter absoluto. Diante desses argumentos, pleiteou a remessa dos autos à Comarca de Belo Horizonte, onde deverá ser distribuído entre uma das Varas da Fazenda Pública.<br>A ré também alegou, em sede preliminar, a ilegitimidade passiva. Sustentou tratar-se de órgão público, não possuindo, portanto, personalidade jurídica. Argumentou que a ação deveria haver sido ajuizada em face do Estado de Minas Gerais.<br>Diante desse contexto, é correto afirmar:`,
    alternativas: [
      { l: "a", t: `Ambas as defesas preliminares serão acolhidas.` },
      { l: "b", t: `A primeira defesa preliminar não será acolhida, pois a competência de juízo somente deve ser determinada depois de definida a competência de foro.` },
      { l: "c", t: `A segunda defesa preliminar não pode ser acolhida, pois, segundo o STJ, a ação deve ser ajuizada em face do órgão público, e não da pessoa jurídica em que ele está contido.` },
      { l: "d", t: `Nenhuma das defesas preliminares pode ser acolhida.` },
      { l: "e", t: `No mérito, o autor será derrotado.` }
    ]
  });

  add({
    id: "B02", prova: "B", numero: 2, status: "fundamentado",
    tema: "Litisconsórcio", subtema: "Fontes do litisconsórcio", assunto: "Comunhão, conexão e afinidade",
    dificuldade: 2, natureza: "conceitual",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0070.jpg", pagina: "2/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0071.jpg"] },
    enunciado: `Marque a correta:`,
    alternativas: [
      { l: "a", t: `No direito positivo brasileiro, cabe ao autor decidir livremente se haverá ou não litisconsórcio, seja ele ativo ou passivo.`,
        x: `A escolha só é livre no litisconsórcio facultativo. No necessário, a formação é imposta pela lei ou pela natureza da relação jurídica (art. 114).`, c: "generalizacao" },
      { l: "b", t: `Se houver solidariedade passiva entre os devedores de uma obrigação, e se o autor optar por ajuizar a ação em face de todos os devedores solidários, haverá litisconsórcio passivo por conexão.`,
        x: `Devedores solidários estão vinculados pela <b>mesma obrigação</b>: é o exemplo típico de litisconsórcio por <b>comunhão</b> de obrigações (art. 113, I), não por conexão.`, c: "fontes-litisconsorcio" },
      { l: "c", t: `Se o credor ajuíza ação de cobrança em face do devedor principal e do fiador, haverá litisconsórcio passivo por comunhão.`,
        x: `Devedor e fiador obrigam-se por contratos distintos (o principal e a fiança): não há uma única obrigação comum. As causas ligam-se pelo mesmo pedido — litisconsórcio por <b>conexão</b> (art. 113, II).`, c: "fontes-litisconsorcio" },
      { l: "d", t: `Se o mesmo proprietário de dois imóveis diversos, alugados a dois inquilinos distintos, ajuíza uma ação de despejo em face de ambos os inquilinos, haverá litisconsórcio por afinidade.`,
        x: `Indicada como correta. São dois contratos e dois imóveis: não há obrigação comum nem identidade de pedido ou de causa de pedir. Existe apenas um ponto comum de fato ou de direito — <b>afinidade</b> de questões (art. 113, III).` },
      { l: "e", t: `N.R.A.`,
        x: `Há alternativa correta (a letra “d”).` }
    ],
    correta: "d",
    comentario: {
      exp: `O art. 113 lista três graus de ligação que autorizam o litisconsórcio, do mais forte para o mais fraco. <b>Comunhão</b> (I): os litisconsortes participam da mesma relação jurídica (codevedores solidários, condôminos). <b>Conexão</b> (II): as relações são distintas, mas o pedido ou a causa de pedir coincidem. <b>Afinidade</b> (III): relações distintas, pedidos distintos, apenas uma questão de fato ou de direito em comum — é o chamado litisconsórcio impróprio. Dois inquilinos de imóveis diferentes só têm em comum o locador e o tipo de questão discutida.`,
      peg: `As alternativas “b” e “c” trocam entre si os rótulos “comunhão” e “conexão”.`,
      dif: `Mesma obrigação = comunhão. Obrigações diferentes com o mesmo pedido/causa = conexão. Só um ponto parecido = afinidade.`,
      dica: `Quanto mais distantes as relações jurídicas, mais se desce no art. 113: I → II → III.`,
      aviso: `Questão sem gabarito no material. A classificação da alternativa “c” (devedor e fiador) é discutida em doutrina; a alternativa “d”, porém, é exemplo consolidado de afinidade.`
    },
    refs: ["cpc-113", "cpc-114"]
  });

  add({
    id: "B03", prova: "B", numero: 3, status: "fundamentado",
    tema: "Litisconsórcio", subtema: "Litisconsórcio unitário", assunto: "Regime dos atos e da prova",
    dificuldade: 3, natureza: "conceitual",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0070.jpg", pagina: "2/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0071.jpg"] },
    enunciado: `Marque a correta:`,
    alternativas: [
      { l: "a", t: `O caráter unitário do litisconsórcio encontra seu fundamento em normas processuais.`,
        x: `A unitariedade decorre da “natureza da relação jurídica” discutida (art. 116), isto é, do <b>direito material</b>: é a indivisibilidade da relação que impõe a decisão uniforme.`, c: "necessario-unitario" },
      { l: "b", t: `No litisconsórcio unitário, o ato benéfico praticado por um litisconsorte beneficia apenas aquele litisconsorte que o praticou.`,
        x: `No unitário, os atos de um “poderão beneficiar” os outros (art. 117): o ato benéfico aproveita a todos.`, c: "regime-litisconsortes" },
      { l: "c", t: `Mesmo que estejamos diante de um litisconsórcio unitário, se a prova documental produzida por um litisconsorte for prejudicial a ele e, portanto, aos demais litisconsortes, ela poderá ser considerada pelo juiz.`,
        x: `Indicada como correta. A prova, uma vez produzida, pertence ao processo: o juiz a aprecia “independentemente do sujeito que a tiver promovido” (art. 371 — princípio da aquisição da prova). Produzir prova não é ato de disposição do direito.` },
      { l: "d", t: `No litisconsórcio unitário, são eficazes os atos praticados por um litisconsorte, sejam eles benéficos ou prejudiciais.`,
        x: `Os atos <b>prejudiciais</b> praticados por um só litisconsorte unitário não produzem efeito contra os demais (art. 117).`, c: "regime-litisconsortes" },
      { l: "e", t: `No litisconsórcio unitário, se a prova documental produzida por um litisconsorte for prejudicial a ele e, portanto, aos demais litisconsortes, ela não poderá ser considerada pelo juiz.`,
        x: `É a negação da alternativa “c”. A regra do art. 117 protege contra atos de <b>disposição</b> (confissão, renúncia, reconhecimento), não impede o juiz de valorar um documento que está nos autos (art. 371).`, c: "regime-litisconsortes" }
    ],
    correta: "c",
    comentario: {
      exp: `No litisconsórcio unitário, “os atos e as omissões de um não prejudicarão os outros, mas os poderão beneficiar” (art. 117). A questão testa o <b>limite</b> dessa regra: ela se dirige às condutas pelas quais a parte dispõe de sua posição (confessar, renunciar, reconhecer o pedido, deixar de recorrer). A <b>prova</b> é diferente: depois de juntada, integra o processo e serve ao convencimento do juiz, favoreça ou não quem a trouxe.`,
      peg: `“c” e “e” são opostas: uma delas tem de estar certa. O raciocínio automático (“no unitário nada prejudica os outros”) leva à “e”.`,
      dif: `<b>Confissão</b> de um litisconsorte não prejudica os demais (art. 391). <b>Documento</b> juntado por um litisconsorte pode ser usado contra todos (art. 371).`,
      dica: `Ato de vontade prejudicial: não se comunica. Prova: é do processo.`,
      aviso: `Questão sem gabarito no material; resposta indicada a partir dos arts. 117 e 371 do CPC.`
    },
    refs: ["cpc-116", "cpc-117", "cpc-371", "cpc-391"]
  });

  add({
    id: "B04", prova: "B", numero: 4, status: "pendente",
    tema: "Litisconsórcio", subtema: "Classificação", assunto: "Litisconsórcio simples e unitário — exemplos",
    dificuldade: 3, natureza: "conceitual",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0070.jpg (enunciado, a, b) e WA0073.jpg (c, d, e)", pagina: "2/8 e 3/8" },
    motivo: `Sem gabarito no material. Pela legislação, quatro alternativas apresentam erro identificável; a alternativa restante (“a”) depende de posição doutrinária que não pôde ser confirmada (se o litisconsórcio entre credores solidários é simples ou unitário). Não pontua até validação com o professor ou com o gabarito oficial.`,
    enunciado: `Marque a correta:`,
    alternativas: [
      { l: "a", t: `O litisconsórcio formado entre credores solidários é simples.`,
        x: `<b>Ponto controvertido.</b> O art. 274 do Código Civil admite resultados diferentes para os credores solidários (o julgamento contrário a um não atinge os demais), o que favorece a ideia de litisconsórcio simples; parte da doutrina, porém, sustenta que é unitário quando a obrigação é indivisível.` },
      { l: "b", t: `No litisconsórcio simples, em regra, o ato prejudicial praticado por um litisconsorte somente prejudica aquele que o praticou, mas o ato benéfico favorece a todos os litisconsortes.`,
        x: `Em princípio errada: no litisconsórcio simples os litisconsortes são “litigantes distintos” (art. 117) — o ato de um, em regra, nem prejudica nem beneficia os outros. A comunicação do ato benéfico é própria do unitário.`, c: "regime-litisconsortes" },
      { l: "c", t: `Litisconsórcio simples é aquele em que a decisão não pode ser uniforme para todos os litisconsortes.`,
        x: `Em princípio errada: no simples a decisão <b>pode</b> ser diferente, mas nada impede que seja igual para todos. O que caracteriza o simples é a possibilidade de decisões distintas, não a obrigatoriedade.`, c: "necessario-unitario" },
      { l: "d", t: `O litisconsórcio ativo formado entre duas vítimas de dois acidentes automobilísticos distintos é um litisconsórcio por conexão e simples.`,
        x: `Em princípio errada: acidentes distintos geram causas de pedir distintas — a ligação é de mera <b>afinidade</b> (art. 113, III), não de conexão. É, de fato, simples.`, c: "fontes-litisconsorcio" },
      { l: "e", t: `É unitário e necessário o litisconsórcio formado entre marido e mulher, para ajuizar ação que verse sobre direito real imobiliário.`,
        x: `Em princípio errada: para <b>propor</b> a ação basta o consentimento do outro cônjuge (art. 73, caput); não se exige litisconsórcio ativo. Se ambos propuserem, será facultativo unitário (compare com a questão A06).`, c: "necessario-unitario" }
    ],
    hipotese: "a",
    comentario: {
      exp: `Por eliminação, a alternativa “a” é a candidata mais provável: as outras quatro contêm erros que podem ser demonstrados com o texto do CPC. Ainda assim, a afirmação da letra “a” é discutida em doutrina, e a prova não traz gabarito. <b>Trate como hipótese</b> e confirme com o material da disciplina.`,
      dif: `Relacione com a questão A06 (cônjuges na reivindicatória: facultativo unitário) e com a questão B02 (afinidade × conexão).`
    },
    refs: ["cpc-113", "cpc-116", "cpc-117", "cpc-73", "cc-274"]
  });

  add({
    id: "B05", prova: "B", numero: 5, status: "fundamentado",
    tema: "Litisconsórcio", subtema: "Litisconsórcio necessário", assunto: "Necessariedade, unitariedade, ônus e dever",
    dificuldade: 3, natureza: "conceitual",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0073.jpg", pagina: "3/8" },
    obsTranscricao: `Foto inclinada; o final de algumas linhas está pouco nítido, mas o texto é legível.`,
    enunciado: `Marque a correta:`,
    alternativas: [
      { l: "a", t: `Em regra, se o litisconsórcio é unitário, ele é também necessário. Todavia, essa regra pode ser afastada por norma especial, caso em que, embora unitário, o litisconsórcio será facultativo.`,
        x: `Indicada como correta. Se a decisão tem de ser igual para todos, em regra todos precisam participar (art. 114). A exceção ocorre quando a lei autoriza um só legitimado a agir — por exemplo, o condômino que reivindica sozinho a coisa comum (CC, art. 1.314): litisconsórcio facultativo unitário.` },
      { l: "b", t: `No litisconsórcio facultativo, que é regulado por norma dispositiva, o autor possui o ônus de formar o litisconsórcio.`,
        x: `No facultativo não há ônus algum: o autor <b>pode</b> formá-lo ou não, sem qualquer consequência desfavorável (art. 113: “podem litigar”).`, c: "necessario-unitario" },
      { l: "c", t: `No litisconsórcio necessário, que é imposto por norma cogente, o autor possui o dever de formar o litisconsórcio.`,
        x: `Tecnicamente trata-se de <b>ônus</b>, não de dever: se o autor não requerer a citação de todos, sofre a consequência processual da extinção (art. 115, parágrafo único), mas não descumpre obrigação perante ninguém.`, c: "necessario-unitario" },
      { l: "d", t: `No direito positivo vigente, somente existem dois casos de litisconsórcio necessário: o litisconsórcio necessário pela natureza da relação jurídica e o litisconsórcio necessário por disposição de lei.`,
        x: `O art. 114 menciona essas duas fontes, mas a prova trabalha (ver questão 6 desta mesma prova) com a possibilidade de uma terceira: o litisconsórcio necessário criado por negócio jurídico processual (art. 190). O “somente” torna a afirmação discutível. <b>Ponto de atenção</b>: quem segue estritamente o texto do art. 114 poderia considerá-la correta.`, c: "generalizacao" },
      { l: "e", t: `Todo litisconsórcio simples é facultativo.`,
        x: `Existe litisconsórcio <b>necessário simples</b>, imposto por lei sem exigência de decisão uniforme (exemplo clássico: confinantes na ação de usucapião).`, c: "necessario-unitario" }
    ],
    correta: "a",
    comentario: {
      exp: `A alternativa “a” reproduz a relação correta entre os dois conceitos: unitariedade <b>normalmente</b> traz necessariedade, mas não sempre. Compare com a questão A09, da outra prova, em que a mesma ideia aparece com “sempre” (e por isso está errada). As demais alternativas exploram a diferença entre <b>faculdade</b>, <b>ônus</b> e <b>dever</b> e a existência do litisconsórcio necessário simples.`,
      peg: `Alternativa “c”: parece óbvia (“necessário → dever”), mas em processo civil quase tudo o que a parte “tem de fazer” é ônus.`,
      dif: `<b>Dever</b>: conduta exigível por outrem; o descumprimento é ilícito. <b>Ônus</b>: conduta no próprio interesse; o descumprimento só gera desvantagem para quem se omite.`,
      dica: `“Em regra” salva a alternativa “a”; “somente” e “todo” condenam a “d” e a “e”.`,
      aviso: `Questão sem gabarito no material. A resposta “a” tem base segura; a alternativa “d” é a que exige mais cuidado (ver comentário).`
    },
    refs: ["cpc-114", "cpc-115", "cpc-116", "cpc-113", "cc-1314", "cpc-190"]
  });

  add({
    id: "B06", prova: "B", numero: 6, status: "pendente",
    tema: "Litisconsórcio", subtema: "Litisconsórcio necessário", assunto: "Litisconsórcio necessário por negócio jurídico processual",
    dificuldade: 3, natureza: "caso",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0073.jpg", pagina: "3/8" },
    motivo: `Sem gabarito no material. A resposta depende da posição doutrinária adotada pelo professor sobre o “litisconsórcio necessário negocial”, que não pôde ser confirmada em fonte primária. Não pontua até validação.`,
    enunciado: `Um mesmo instrumento documentou dois negócios jurídicos materiais: um contrato de locação e um contrato de fiança. Inseriu-se nesse instrumento ainda um negócio jurídico processual, estabelecendo-se cláusula consoante a qual <em>“em qualquer ação fundada no contrato de locação, o fiador dever atuar, necessariamente, como litisconsorte do locatário”</em>. Diante dessas informações, marque a correta:`,
    alternativas: [
      { l: "a", t: `A cláusula que documentou o negócio jurídico processual deve ser invalidada, pois ela estabeleceu litisconsórcio necessário, sem que ele decorra da natureza da relação jurídica ou de alguma disposição legal.`,
        x: `Parte da leitura literal do art. 114 (só lei ou natureza da relação). Fica afastada se se admitir que as partes podem convencionar sobre seus ônus e poderes processuais (art. 190).` },
      { l: "b", t: `A cláusula que documentou o negócio jurídico processual contém um vício, pois não é possível estabelecer litisconsórcio necessário fora das hipóteses legais. Todavia, é possível preservá-la, evitando sua invalidação. Aplica-se ao caso a conversão. Assim, a cláusula deverá ser interpretada como se ela estabelecesse um litisconsórcio facultativo.`,
        x: `Pressupõe, como a “a”, que o negócio é viciado. Além disso, um litisconsórcio que já seria facultativo por lei não precisaria de cláusula alguma.` },
      { l: "c", t: `A cláusula que documentou o negócio jurídico processual não contém qualquer vício, pois, na sistemática do Código de Processo Civil de 2015, admite-se a celebração de negócios jurídicos processuais atípicos. Assim, passou-se a admitir, no direito brasileiro, o litisconsórcio necessário negocial.`,
        x: `<b>Hipótese mais provável.</b> O art. 190 permite às partes capazes, em causas que admitam autocomposição, convencionar sobre ônus, poderes, faculdades e deveres processuais; locador, locatário e fiador são partes do instrumento.` },
      { l: "d", t: `A cláusula que documentou o negócio jurídico processual somente seria válida se o juiz também houvesse participado do negócio jurídico.`,
        x: `Em princípio errada: os negócios processuais do art. 190 são celebrados pelas partes, “antes ou durante o processo”; o juiz apenas controla a validade (parágrafo único), não precisa ser parte do negócio.` },
      { l: "e", t: `N.R.A.`, x: `Depende da validação das demais.` }
    ],
    hipotese: "c",
    comentario: {
      exp: `A questão pergunta se as partes podem <b>criar</b>, por convenção, um litisconsórcio necessário que a lei não prevê. O art. 190 do CPC consagrou a cláusula geral de negociação processual, e há doutrina que admite expressamente o litisconsórcio necessário de origem negocial — o que tornaria correta a alternativa “c” e explicaria por que, na questão 5 desta prova, a afirmação de que “somente existem dois casos” de litisconsórcio necessário seria falsa. Como não há gabarito, isso fica registrado como <b>hipótese</b>.`,
      dif: `Fontes da necessariedade no texto legal: lei e natureza da relação (art. 114). Fonte adicional discutida em doutrina: negócio jurídico processual (art. 190).`
    },
    refs: ["cpc-190", "cpc-114"]
  });

  add({
    id: "B07", prova: "B", numero: 7, status: "fundamentado",
    tema: "Litisconsórcio", subtema: "Classificação", assunto: "Exemplos de litisconsórcio facultativo unitário",
    dificuldade: 2, natureza: "conceitual",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0073.jpg (enunciado, a, b) e WA0075.jpg (c, d, e)", pagina: "3/8 e 4/8" },
    obsTranscricao: `As alternativas “c”, “d” e “e” estão em foto desfocada (WA0075). O sentido é seguro, mas algumas palavras foram reconstruídas pelo contexto; pode haver pequenas diferenças de redação em relação ao original.`,
    enunciado: `Constitui exemplo de litisconsórcio facultativo unitário:`,
    alternativas: [
      { l: "a", t: `O litisconsórcio passivo entre os cônjuges, na ação anulatória de casamento ajuizada pelo Ministério Público.`,
        x: `É <b>necessário</b> e unitário: não se pode anular o casamento sem a presença dos dois cônjuges, e a decisão é a mesma para ambos.`, c: "necessario-unitario" },
      { l: "b", t: `O litisconsórcio passivo entre o proprietário registral e os proprietários dos imóveis confinantes, na ação de usucapião.`,
        x: `É <b>necessário</b> (a lei exige a citação de todos) e <b>simples</b> (a decisão pode variar em relação a cada confinante). Exemplo clássico de necessário simples.`, c: "necessario-unitario" },
      { l: "c", t: `O litisconsórcio ativo entre as vítimas de um mesmo acidente automobilístico, na ação indenizatória por elas ajuizada.`,
        x: `É facultativo, mas <b>simples</b>: cada vítima tem o seu próprio direito à indenização, e os resultados podem ser diferentes.`, c: "necessario-unitario" },
      { l: "d", t: `O litisconsórcio passivo entre os cônjuges que tenham contraído matrimônio por regime diverso do regime da separação absoluta de bens, na ação que verse sobre direito real imobiliário.`,
        x: `No polo <b>passivo</b>, ambos os cônjuges “serão necessariamente citados” (art. 73, § 1º, I): litisconsórcio necessário.`, c: "necessario-unitario" },
      { l: "e", t: `O litisconsórcio ativo entre os condôminos, na ação que possui por objeto a reivindicação do imóvel em condomínio.`,
        x: `Indicada como correta. Cada condômino pode reivindicar a coisa de terceiro sozinho (CC, art. 1.314) — facultativo; mas, se litigarem juntos, a decisão sobre a propriedade será a mesma para todos — unitário.` }
    ],
    correta: "e",
    comentario: {
      exp: `Para classificar, responda a duas perguntas: “todos precisavam estar no processo?” (necessário/facultativo) e “a decisão precisa ser igual para todos?” (unitário/simples). Só os condôminos na reivindicatória reúnem <b>não</b> na primeira e <b>sim</b> na segunda. A mesma estrutura foi cobrada, em forma de caso prático, na questão A06.`,
      peg: `Alternativa “d”: cônjuges e direito real imobiliário lembram a questão do casal autor (facultativo), mas aqui eles são <b>réus</b> — necessário.`,
      dif: `Cônjuges <b>autores</b>: consentimento (art. 73, caput). Cônjuges <b>réus</b>: citação de ambos (art. 73, § 1º).`,
      dica: `Facultativo unitário = vários legitimados para defender sozinhos a mesma relação indivisível.`,
      aviso: `Questão sem gabarito no material; resposta indicada a partir do art. 1.314 do CC e dos arts. 73, 114 e 116 do CPC.`
    },
    refs: ["cc-1314", "cpc-73", "cpc-114", "cpc-116"]
  });

  add({
    id: "B08", prova: "B", numero: 8, status: "pendente",
    tema: "Litisconsórcio", subtema: "Litisconsórcio multitudinário", assunto: "Limitação, litisconsórcio superveniente e afinidade",
    dificuldade: 3, natureza: "conceitual",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0075.jpg", pagina: "4/8" },
    obsTranscricao: `Foto muito desfocada. A transcrição abaixo é aproximada: várias palavras foram reconstruídas pelo contexto e podem não coincidir com o original.`,
    motivo: `Sem gabarito no material e com foto desfocada: a redação das alternativas não pôde ser transcrita com segurança, e duas delas (“b” e “e”) dependem de noções doutrinárias que não foram confirmadas. Não pontua até que haja uma foto legível e validação.`,
    enunciado: `Marque a correta:`,
    alternativas: [
      { l: "a", t: `O litisconsórcio multitudinário, seja necessário ou facultativo, deve ser reduzido pelo juiz.`,
        x: `Em princípio errada: só o litisconsórcio <b>facultativo</b> pode ser limitado (art. 113, § 1º).`, c: "multitudinario" },
      { l: "b", t: `O litisconsórcio multitudinário equivale ao litisconsórcio recusável do Código de Processo Civil de 1939.`,
        x: `Não confirmada. Exige conhecimento da disciplina do código de 1939, que não consta do material analisado.` },
      { l: "c", t: `O litisconsórcio multitudinário, seja necessário ou facultativo, deve ser reduzido pelo juiz, desde que haja requerimento do réu.`,
        x: `Em princípio errada pelo mesmo motivo da “a”: o litisconsórcio necessário não pode ser limitado.`, c: "multitudinario" },
      { l: "d", t: `O direito positivo brasileiro não admite o litisconsórcio superveniente.`,
        x: `Em princípio errada: o litisconsórcio pode formar-se depois do início do processo — por exemplo, pela citação do litisconsorte necessário faltante (art. 115, parágrafo único) ou pelo chamamento ao processo (art. 131).`, c: "generalizacao" },
      { l: "e", t: `No litisconsórcio por afinidade, a admissão do litisconsórcio condiciona-se ao atendimento do critério da convicção única.`,
        x: `Não confirmada. A expressão final está pouco legível na foto e o critério mencionado não foi localizado nas fontes consultadas.` }
    ],
    hipotese: null,
    comentario: {
      exp: `Três alternativas (“a”, “c” e “d”) podem ser afastadas com o texto do CPC. Entre “b” e “e” não foi possível decidir com segurança, tanto pela qualidade da foto quanto pela falta de gabarito. <b>Não há hipótese de resposta registrada.</b>`
    },
    refs: ["cpc-113", "cpc-115", "cpc-131"]
  });

  add({
    id: "B09", prova: "B", numero: 9, status: "fundamentado",
    tema: "Competência", subtema: "Determinação da competência", assunto: "Etapas do raciocínio de fixação da competência",
    dificuldade: 3, natureza: "conceitual",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0075.jpg", pagina: "4/8" },
    obsTranscricao: `O final das linhas está desfocado na foto. Os trechos finais das alternativas “a”, “c”, “d” e “e” foram reconstruídos pelo contexto e podem ter pequenas diferenças de redação.`,
    enunciado: `Sobre a competência é CORRETO afirmar:`,
    alternativas: [
      { l: "a", t: `Para determinar a Justiça competente, o aplicador do direito deve orientar-se pelo seguinte procedimento: <b>(1.º)</b> verificar se a competência é de uma das Justiças Especiais; <b>(2.º)</b> diante de resposta negativa, verificar se a competência é da Justiça Comum Estadual; <b>(3.º)</b> finalmente, se negativa a resposta, a competência será da Justiça Comum Federal.`,
        x: `A ordem dos dois últimos passos está invertida. A competência da Justiça Federal é taxativa (Constituição, art. 109) e deve ser verificada antes; a Justiça <b>Estadual</b> é a residual — fica com o que não for das Especiais nem da Federal.`, c: "competencia-etapas" },
      { l: "b", t: `Imediatamente depois de determinar qual é a Justiça competente, o aplicador do direito deverá determinar a competência de foro.`,
        x: `Antes do foro é preciso saber se a causa é de competência <b>originária</b> de tribunal ou de órgão de primeiro grau (competência hierárquica). Só depois se define o foro.`, c: "competencia-etapas" },
      { l: "c", t: `No momento em que o autor propõe a ação, deve, desde já, determinar, em sua petição inicial, qual é a competência hierárquica, indicando-a expressamente em seu texto.`,
        x: `A petição inicial indica “o juízo a que é dirigida” (art. 319, I). Não há exigência de o autor declarar expressamente, no texto, a competência hierárquica.`, c: "competencia-etapas" },
      { l: "d", t: `Imediatamente depois de determinar a competência de foro, o aplicador do direito deverá determinar a competência de juízo, isto é, deverá determinar qual juízo existente no foro é o competente.`,
        x: `Indicada como correta. Definido o foro (comarca, seção ou subseção), o passo seguinte é identificar, entre os juízos ali existentes, qual é o competente (vara cível, de família, da Fazenda Pública etc.), conforme a organização judiciária.` },
      { l: "e", t: `Apenas excepcionalmente a competência caberá aos órgãos de superposição. Por isso, somente se examina se a causa compete a esses órgãos no último passo do método de determinação da competência em concreto.`,
        x: `A competência originária dos tribunais de superposição (STF e STJ) é realmente excepcional, mas justamente por ser taxativa na Constituição é examinada no <b>início</b> do raciocínio, não no fim.`, c: "competencia-etapas" }
    ],
    correta: "d",
    comentario: {
      exp: `A doutrina organiza a determinação da competência em etapas sucessivas, do mais geral para o mais específico: (1) qual é a <b>Justiça</b> competente — primeiro os tribunais de superposição, depois as Justiças Especiais, depois a Federal e, por exclusão, a Estadual; (2) se a competência <b>originária</b> é de tribunal ou de juízo de primeiro grau; (3) qual o <b>foro</b> (território); (4) qual o <b>juízo</b> dentro do foro; (5) competência interna; (6) competência recursal. A alternativa “d” descreve corretamente a passagem do passo 3 para o 4.`,
      peg: `Alternativa “a”: a ordem parece natural (“a Estadual é a mais comum”), mas o critério é o inverso — o que é taxativo vem antes; o que é residual vem por último.`,
      dif: `<b>Foro</b> = unidade territorial (comarca, seção judiciária). <b>Juízo</b> = órgão jurisdicional dentro do foro (vara).`,
      dica: `Justiça → originária → foro → juízo. O residual (Justiça Estadual) é sempre o último a ser testado.`,
      aviso: `Questão sem gabarito no material e com trechos reconstruídos. A sequência de etapas é construção doutrinária; a referência ao art. 109 da Constituição não foi conferida em fonte primária nesta data.`
    },
    refs: ["cpc-319"],
    refsPendentes: [`Constituição Federal, art. 109 (competência da Justiça Federal) — citado sem conferência do texto oficial nesta data.`, `Sequência de etapas de determinação da competência — construção doutrinária, sem dispositivo legal único.`]
  });

  add({
    id: "B10", prova: "B", numero: 10, status: "incompleta",
    tema: "Intervenção de terceiros", subtema: "Panorama das modalidades", assunto: "Classificação: provocada/espontânea e ação/inserção",
    dificuldade: 3,
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0075.jpg", pagina: "4/8" },
    similares: ["A17"],
    motivo: `A foto mostra o enunciado e o quadro, mas as alternativas estão na página seguinte, que não foi fotografada. O enunciado e o quadro são idênticos aos da questão 17 da Prova A (A17), que está completa e comentada — possível duplicidade.`,
    enunciado: `Considerando seus estudos sobre intervenção de terceiros, interprete e complete o quadro abaixo. Em seguida, marque a alternativa que indica a sequência que completa corretamente o quadro:
<table class="tq"><thead><tr><th></th><th>P/E</th><th>A/I</th></tr></thead><tbody>
<tr><th>A</th><td>(1)</td><td>I</td></tr>
<tr><th>DL</th><td>P</td><td>(2)</td></tr>
<tr><th>CP</th><td>(3)</td><td>A/I (a depender da corrente)</td></tr>
<tr><th>IDPJ</th><td>(4)</td><td>(5)</td></tr>
<tr><th><em>AC</em></th><td>(6)</td><td>I</td></tr>
</tbody></table>`,
    alternativas: []
  });

  add({
    id: "B17", prova: "B", numero: 17, status: "incompleta",
    tema: "Competência", subtema: "Competência internacional", assunto: "Limites da jurisdição nacional",
    dificuldade: 2,
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0074.jpg", pagina: "não legível" },
    obsTranscricao: `Foto desfocada; transcrição aproximada.`,
    motivo: `A foto mostra apenas as quatro últimas alternativas (“f” a “i”). O enunciado e as alternativas “a” a “e” estão em página não fotografada.`,
    enunciado: `[…] (enunciado não fotografado)`,
    alternativas: [
      { l: "f", t: `A competência será da Justiça grega, em atenção ao princípio do melhor interesse do menor.` },
      { l: "g", t: `A competência será da Justiça belga.` },
      { l: "h", t: `A competência será da Justiça brasileira. O processo deverá ser instaurado perante a Justiça Comum Estadual. O foro competente é o da comarca de Belo Horizonte. O juízo competente é uma das Varas Cíveis da capital.` },
      { l: "i", t: `A competência será da Justiça grega.` }
    ]
  });

  add({
    id: "B18", prova: "B", numero: 18, status: "pendente", tipo: "discursiva",
    tema: "Intervenção de terceiros", subtema: "Panorama das modalidades", assunto: "Identificação da modalidade de intervenção em julgados",
    dificuldade: 3, natureza: "caso",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0074.jpg (instruções, a, b, início de c) e WA0072.jpg (final de c, d, e)", pagina: "páginas finais" },
    obsTranscricao: `A foto WA0074 está desfocada: os julgados “a” e “b” foram transcritos de forma aproximada. Os julgados “d” e “e” (foto WA0072) estão legíveis. Na foto, o campo de resposta do julgado “d” traz “DL” escrito a caneta por quem fez a prova — não é gabarito.`,
    motivo: `Questão de resposta escrita (não é de múltipla escolha) e sem gabarito no material. As classificações abaixo são hipóteses fundamentadas, para estudo; não pontuam.`,
    enunciado: `A qual modalidade de intervenção de terceiros cada um dos julgados abaixo se referem?<br><br>
<b><u>Atenção:</u></b><br>
(1) Caso haja assistência, esclareça qual é a modalidade observada; se não for indicada a modalidade, a resposta será considerada incorreta.<br>
(2) Ao passar a resposta para o quadro, utilize o seguinte código:<br>
- AS, no lugar de assistência simples;<br>
- AL, no lugar de assistência litisconsorcial;<br>
- DL, no lugar de denunciação da lide;<br>
- CP, no lugar de chamamento ao processo;<br>
- IDPJ, no lugar de incidente de desconsideração de personalidade jurídica;<br>
- AC, no lugar de <em>amicus curiae</em>.`,
    itens: [
      { l: "a", t: `<em>INTERVENÇÃO DE TERCEIROS – […] – Transporte rodoviário – Empresas de transporte coletivo de passageiros que ingressaram voluntariamente nos autos, como […] da municipalidade, da qual são permissionárias, na ação promovida por pessoa idosa que procura obter passe livre, isenção de tarifa, sob alegação de padecer de enfermidades que exigem o deslocamento até médicos e hospitais, sem que tenha recursos para o custeio das passagens – Interesse jurídico das agravantes que, ao ingressarem deixam de ser terceiras e passam a ser partes, submetendo-se aos efeitos da coisa julgada, com ganho de tempo e maior eficácia do processo – Intervenção deferida – Recurso provido</em> (baseado em: 1º TACSP – AI 1257925-0 – Presidente Prudente – 11ª C. – Rel. Juiz Urbano Ruiz – J. 11.12.2003).<br>Modalidade de intervenção: __________`,
        hip: "Assistência (AS ou AL — dúvida)",
        x: `Ingresso <b>voluntário</b> de terceiro com interesse jurídico em favor de uma das partes: é assistência. A dúvida é a espécie: a relação das permissionárias é com o Município assistido (o que sugere assistência simples), mas a ementa afirma que elas “passam a ser partes, submetendo-se aos efeitos da coisa julgada”, linguagem própria da assistência litisconsorcial. Sem gabarito, não é possível afirmar qual das duas o professor considerou.` },
      { l: "b", t: `<em>INTERVENÇÃO DE TERCEIROS – […] pela Fazenda Pública ao seu agente, tido como causador do dano cuja reparação é perseguida pelos autores – Indeferimento corretamente pronunciado pelo juízo a quo – Diversidade de fundamentos da pretensão indenizatória deduzida perante o Poder Público e a pretensão regressiva deste contra o servidor culpado – Interpretação do inciso […] do artigo […] do Código de Processo Civil que não permite […], pela via incidental, de todo e qualquer pretensão regressiva, sob pena de afronta ao princípio da economia processual – Agravo não provido</em> (TJSP – AI 137.787-5 – Ribeirão Preto – 9ª CDPúb. – Rel. Des. Paulo Dimas Mascaretti – J. 23.02.2000 – v.u.).<br>Modalidade de intervenção: __________`,
        hip: "DL — denunciação da lide",
        x: `A Fazenda Pública (ré) tenta trazer o servidor para exercer contra ele <b>pretensão regressiva</b> na mesma ação: é a hipótese típica de denunciação da lide fundada no direito de regresso (hoje, art. 125, II). O julgado a indeferiu por ampliar indevidamente o objeto do processo.` },
      { l: "c", t: `<em>[…] – CONTRATO COM INSTITUIÇÃO FINANCEIRA PARA COBRANÇA DOS TÍTULOS – COBRANÇA INDEVIDA – Feita pelo banco. 1. É pertinente a […] quando provado o contrato entre a empresa e a instituição financeira para a cobrança de títulos e o agir culposo desta que cobrou título já pago, causando prejuízo para o devedor que bem cumpriu a sua obrigação. 2. Recurso Especial não conhecido</em> (STJ – RESP 565952 – RS – 3ª T. – Rel. Min. Carlos Alberto Menezes Direito – DJU 21.06.2004 – p. 00220).<br>Modalidade de intervenção: __________`,
        hip: "DL — denunciação da lide",
        x: `A empresa demandada pelo devedor pretende responsabilizar o banco que, por contrato, fazia a cobrança e agiu com culpa: há obrigação contratual de indenizar em <b>regresso</b> — denunciação da lide (art. 125, II). O banco não é codevedor solidário nem fiador, o que afasta o chamamento.` },
      { l: "d", t: `<em>PROCESSUAL CIVIL – Agravo Interno contra decisão que indeferiu pedido de […] - Inexistência de interesse processual - Interesse meramente econômico - Decisão mantida - Desprovimento - O fato da [rectius: de a] requerente possuir imóvel na mesma rua em que ocorreram as supostas invasões de área pública denota mero interesse econômico - Não tem cabimento a afirmação de que deve intervir no feito porque seu interesse está condicionado ao interesse da coletividade...</em> (TJPB – AGInt-AI 200.2011.024394-2/001 – Rel. Des. Genésio Gomes Pereira Filho – DJe 22.05.2012 – p. 8).<br>Modalidade de intervenção: __________`,
        hip: "AS — assistência simples (pedido indeferido)",
        x: `O terceiro <b>pediu para intervir</b> e teve o pedido negado por ter interesse “meramente econômico”. A exigência de interesse <b>jurídico</b> é o requisito da assistência (art. 119). Como a requerente não é titular da relação discutida, a modalidade pretendida seria a simples.` },
      { l: "e", t: `<em>AGRAVO DE INSTRUMENTO – Ação de cobrança de cotas condominiais. Ingresso de terceiro possuidor […]. Hipótese de […]. Ao terceiro que detém relação jurídica ligada por conexidade com a relação litigiosa, mas autônoma, e que só se alterará ou extinguirá por eficácia reflexa da sentença, assiste intervir na lide […]. Decisão reformada</em> (TJRS – AI 198065799 – RS – 9ª C.Cív. – Relª Desª Mara Larsen Chechi – J. 04.08.1998).<br>Modalidade de intervenção: __________`,
        hip: "AS — assistência simples",
        x: `A ementa descreve com precisão a assistência simples: o terceiro tem relação jurídica <b>autônoma</b>, apenas conexa com a discutida, e que será atingida por <b>eficácia reflexa</b> da sentença.` }
    ],
    comentario: {
      exp: `A questão dá ementas com a palavra-chave suprimida e pede o nome da intervenção. O método é procurar os <b>marcadores</b> de cada instituto: “pretensão regressiva” → denunciação da lide; “ingresso voluntário” + “interesse jurídico” → assistência; “eficácia reflexa” → assistência simples; “codevedor/fiador” → chamamento; “sócio/patrimônio” → IDPJ; “representatividade” → amicus curiae.`,
      dica: `Regresso = DL. Reflexo = AS. Direito próprio em jogo = AL. Coobrigado = CP.`
    },
    refs: ["cpc-119", "cpc-121", "cpc-124", "cpc-125", "cpc-130"]
  });

  /* ───────────── PROVA C ───────────── */

  add({
    id: "C19", prova: "C", numero: 19, status: "incompleta",
    tema: "Pressupostos processuais", subtema: "Litispendência e coisa julgada", assunto: "Identidade de ações",
    dificuldade: 2,
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0068.jpg", pagina: "5/6" },
    obsTranscricao: `Captura de tela em baixa resolução. O número da questão não aparece; foi deduzido por anteceder a questão 20.`,
    motivo: `A foto começa no último parágrafo do enunciado. Falta a descrição da primeira ação (ajuizada pela esposa), indispensável para saber se há identidade de partes, pedido e causa de pedir.`,
    enunciado: `[…] Em 30-05-2022, João ajuizou ação de divórcio em face de Maria. Baseado em argumentação semelhante à utilizada pela esposa, João pleiteou: (a) a decretação do divórcio do casal; (b) a concessão a ele da guarda dos menores; (c) a condenação da ré ao pagamento de pensão alimentícia aos filhos no valor de R$10.000,00.<br>Diante destes fatos, é CORRETO afirmar:`,
    alternativas: [
      { l: "a", t: `O juiz deverá extinguir o segundo processo sem resolver-lhe o mérito, pois há coisa julgada.` },
      { l: "b", t: `O juiz deverá extinguir o segundo processo sem resolver-lhe o mérito, pois há litispendência.` },
      { l: "c", t: `O juiz deverá examinar o mérito de ambas as ações.` },
      { l: "d", t: `O juiz deverá examinar o mérito de ambas as ações em conjunto, uma vez que existe entre elas litispendência.` },
      { l: "e", t: `O juiz não apreciará o mérito da segunda ação, por faltar legitimidade ao autor.` }
    ]
  });

  add({
    id: "C20", prova: "C", numero: 20, status: "pendente",
    tema: "Sujeitos do processo", subtema: "Capacidade processual e postulatória", assunto: "Ação de despejo no Juizado Especial Cível",
    dificuldade: 3, natureza: "caso",
    origem: { arquivo: "PROVA 16-12/IMG-20261215-WA0068.jpg", pagina: "5/6" },
    obsTranscricao: `Captura de tela em baixa resolução. Um botão do aplicativo cobre o meio das alternativas “c”, “d” e “e”; os trechos entre colchetes foram reconstruídos pelo contexto.`,
    motivo: `Sem gabarito no material, e parte das alternativas “c”, “d” e “e” está encoberta na foto. A hipótese de resposta depende justamente de um trecho encoberto da alternativa “e”. Não pontua até que haja foto legível.`,
    enunciado: `João e Pedro celebraram contrato verbal de locação do apartamento localizado na Rua Arthur Bernardes, 73/1003, Centro, Viçosa-MG, o primeiro na condição de locador e o segundo na condição de locatário, fixando em R$1.000,00 o valor mensal do aluguel. Sete meses após a celebração do contrato, João manifestou a intenção de extingui-lo, solicitando a Pedro a desocupação do imóvel, pois precisaria mudar-se com sua família para o apartamento. A manifestação de João encontra amparo na Lei 8.245/1991, art. 47, inciso III, que permite a retomada do imóvel para uso próprio. Pedro, entretanto, resistiu à pretensão de João, recusando-se a desocupar o imóvel. Diante desse contexto, João ajuizou ação de despejo em face de Pedro. Pela ação de despejo, pretendia obter a extinção judicial do contrato, além de exercer o direito obrigacional de retomada do imóvel. Ao ajuizar a ação, João atribuiu à causa o valor de R$12.000,00, já que o art. 58, inciso III, da Lei 8.245/1991 estabelece que, nas ações de despejo, o valor da causa corresponde a doze meses de aluguel. A ação foi proposta perante o Juizado Especial Cível da Comarca de Viçosa, órgão jurisdicional competente para o processo, à vista do art. 3.º, inciso III, da Lei 9.099/1995, segundo o qual “O Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cíveis de menor complexidade, assim consideradas: [...] a ação de despejo para uso próprio”. Diante desse contexto, é correto afirmar:`,
    alternativas: [
      { l: "a", t: `Se João for casado pelo regime de participação final nos aquestos ou viver em união estável, necessariamente seu cônjuge ou companheiro também deverá figurar no polo ativo.`,
        x: `Em princípio errada: mesmo nas ações reais imobiliárias a lei exige apenas <b>consentimento</b> do cônjuge para propor a ação (art. 73, caput), não litisconsórcio ativo. E o despejo nem sequer é ação real.`, c: "necessario-unitario" },
      { l: "b", t: `Se João for casado pelo regime de participação final nos aquestos ou viver em união estável, será necessária a autorização de seu cônjuge ou companheiro para o ajuizamento da ação.`,
        x: `Em princípio errada: o consentimento do art. 73 é exigido para ação que verse sobre <b>direito real imobiliário</b>. O próprio enunciado frisa que o despejo exerce “direito obrigacional de retomada” — é ação pessoal.`, c: "capacidades" },
      { l: "c", t: `Mesmo que João estivesse preso, a ação pode[ria ser aju]izada perante o Juizado Especial Cível Estadual.`,
        x: `Em princípio errada: o preso não pode ser parte no Juizado Especial (Lei 9.099/95, art. 8º, caput).`, c: "capacidades" },
      { l: "d", t: `Aplicando a teoria da asserção, concluímo[s que João n]ão possui legitimação ativa para o ajuizamento da ação descrita.`,
        x: `Em princípio errada (se a reconstrução estiver correta): João afirma ser o locador; pela teoria da asserção, a legitimidade é aferida a partir do que se afirma na inicial — e o locador é o legitimado para o despejo.` },
      { l: "e", t: `João possui capacidade postulatória para o [ajuizamento d]a ação descrita.`,
        x: `<b>Hipótese mais provável</b>, se o texto encoberto for este: no Juizado Especial, nas causas de até 20 salários mínimos, a parte pode atuar sem advogado (Lei 9.099/95, art. 9º). O valor da causa (R$ 12.000,00) ficava abaixo desse teto em 2022. Se o trecho encoberto contiver uma negação, a conclusão se inverte.` }
    ],
    hipotese: "e",
    comentario: {
      exp: `O enunciado fornece dados para testar três conceitos: (1) <b>integração da capacidade</b> do cônjuge — só para ações reais imobiliárias, e mediante consentimento, não litisconsórcio; (2) <b>quem pode ser parte no Juizado</b> — o preso não pode; (3) <b>capacidade postulatória</b> — excepcionalmente atribuída à própria parte no Juizado, nas causas de até 20 salários mínimos. A insistência do enunciado no “direito obrigacional” e no valor da causa aponta para as alternativas “b” (falsa) e “e” (verdadeira), mas a foto encobre parte do texto.`,
      dif: `<b>Capacidade de ser parte</b> (ter direitos) × <b>capacidade processual</b> (estar em juízo por si) × <b>capacidade postulatória</b> (peticionar; em regra, do advogado).`,
      dica: `Despejo = ação pessoal. Art. 73 = ação real imobiliária.`
    },
    refs: ["cpc-73", "l8245-47", "l9099-3", "l9099-8", "l9099-9"]
  });
})();
