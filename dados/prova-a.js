/* PROVA A — DIR 341 (UFV) — 2ª Prova — 12.12.2022 — Gabarito 1
 * Origem: PROVA 16-12/Prova 2.pdf
 * Gabarito: quadro de respostas da página 1/8 (manuscrito em vermelho), conferido com a legislação.
 * Redação dos enunciados e alternativas transcrita das fotos, sem alterações.
 */
(function () {
  var Q = window.EST_BANCO.questoes;
  var ARQ = "PROVA 16-12/Prova 2.pdf";
  var GAB = "Quadro de respostas da própria prova (página 1/8, manuscrito em vermelho)";
  function add(o) {
    o.prova = "A"; o.disciplina = "Direito Processual Civil"; o.tipo = "multipla";
    o.status = "validado"; o.gabaritoOrigem = GAB;
    o.origem.arquivo = ARQ;
    Q.push(o);
  }

  add({
    id: "A01", numero: 1, tema: "Intervenção de terceiros", subtema: "Assistência", assunto: "Poderes do assistente simples e espécies de assistência",
    dificuldade: 2, natureza: "conceitual",
    origem: { pagina: "2/8" },
    enunciado: `Acerca da assistência, marque a alternativa CORRETA:`,
    alternativas: [
      { l: "a", t: `Quem celebrou negócio jurídico com uma das partes do processo, adquirindo o bem disputado, pode pleitear a sucessão processual e, caso ela não seja aceita, pode intervir como assistente simples.`,
        x: `Errada pelo final. O adquirente do bem litigioso pode, sim, pedir a sucessão (que depende do consentimento da parte contrária — art. 109, § 1º). Se ela for recusada, ele intervém como assistente <b>litisconsorcial</b>, e não simples (art. 109, § 2º), porque o direito discutido passou a ser dele.`, c: "ass-simples-litis" },
      { l: "b", t: `A assistência é intervenção por inserção e, em regra, provocada.`,
        x: `A primeira parte está certa (o assistente se insere em processo alheio, sem formular demanda nova). O erro é dizer que é, em regra, provocada: a assistência é, em regra, <b>espontânea</b> — é o terceiro quem pede para intervir (art. 119).`, c: "espontanea-provocada" },
      { l: "c", t: `A assistência é intervenção por ação e espontânea.`,
        x: `É espontânea, mas não é “por ação”: o assistente não propõe demanda nova, apenas adere ao processo existente para ajudar uma das partes. É intervenção por <b>inserção</b>.`, c: "acao-insercao" },
      { l: "d", t: `Havendo substituição processual, o substituído pode intervir como assistente simples.`,
        x: `O substituído é o titular do direito discutido; por isso intervém como assistente <b>litisconsorcial</b> (art. 18, parágrafo único).`, c: "ass-simples-litis" },
      { l: "e", t: `O assistente simples pode fazer no processo tudo aquilo que o assistido poderia fazer, desde que não viole a liberdade de disposição do assistido acerca do seu próprio direito e da sua estratégia de defesa.`,
        x: `Correta. O assistente simples “exercerá os mesmos poderes” do assistido (art. 121), mas sua atuação é subordinada: não pode impedir que o assistido reconheça o pedido, desista, renuncie ou transija (art. 122).` }
    ],
    correta: "e",
    comentario: {
      exp: `A questão cobra duas coisas ao mesmo tempo: a <b>classificação</b> da assistência (espontânea, por inserção) e a diferença entre as suas <b>duas espécies</b>. O assistente simples é um auxiliar da parte: tem os mesmos poderes processuais (pode contestar, produzir prova, recorrer), mas não é dono do direito discutido. Por isso a vontade do assistido prevalece sempre que houver conflito, especialmente nos atos de disposição.`,
      peg: `As alternativas “a” e “d” começam com uma afirmação verdadeira e erram em uma única palavra no final (“simples” no lugar de “litisconsorcial”). Leia cada alternativa até o fim.`,
      dif: `<b>Assistente simples</b>: tem relação jurídica com o assistido; sofre efeitos reflexos da sentença. <b>Assistente litisconsorcial</b>: tem relação jurídica com o adversário do assistido — o direito discutido também é dele (art. 124).`,
      dica: `Pergunte: “o direito em disputa é do terceiro?”. Se for (adquirente do bem, substituído), a assistência é litisconsorcial.`,
      ex: `Sublocatário na ação de despejo contra o locatário: assistente simples. Comprador do imóvel litigioso: assistente litisconsorcial do vendedor.`
    },
    refs: ["cpc-119", "cpc-121", "cpc-122", "cpc-124", "cpc-109", "cpc-18"]
  });

  add({
    id: "A02", numero: 2, tema: "Intervenção de terceiros", subtema: "Denunciação da lide", assunto: "Julgamento da denunciação",
    dificuldade: 2, natureza: "caso",
    origem: { pagina: "2/8" },
    enunciado: `Se, em determinado processo, foi oferecida denunciação da lide, e se, neste mesmo processo, o juiz julgar procedente o pedido formulado na ação principal, ele <b><u>DEVERÁ</u></b>:`,
    alternativas: [
      { l: "a", t: `Julgar a denunciação em nova e posterior sentença.`,
        x: `A denunciação é julgada na <b>mesma sentença</b> da ação principal: “o juiz passará ao julgamento da denunciação” (art. 129). Não há sentença posterior.`, c: "denunciacao-julgamento" },
      { l: "b", t: `Julgar prejudicada a denunciação, desde que o denunciante seja o réu da ação principal.`,
        x: `É o inverso. Se o pedido principal foi procedente, o <b>réu</b> foi vencido; se foi ele quem denunciou, a denunciação <b>tem</b> de ser julgada. Ela só fica sem exame quando o denunciante é o vencedor (art. 129, parágrafo único).`, c: "denunciacao-julgamento" },
      { l: "c", t: `Julgar a denunciação, desde que o denunciante tenha sido vencido na ação principal, podendo reconhecer ou não o direito do denunciante contra o denunciado.`,
        x: `Correta. É a regra do art. 129, caput: só se julga a denunciação se o denunciante for vencido. E julgar não significa acolher: o juiz pode entender que não há direito de regresso.` },
      { l: "d", t: `Julgar a denunciação, desde que seu oferecimento seja obrigatório, podendo reconhecer ou não o direito do denunciante contra o denunciado.`,
        x: `O julgamento não depende de “obrigatoriedade”. No CPC/2015 a denunciação não é obrigatória: o regresso pode ser buscado em ação autônoma (art. 125, § 1º).`, c: "denunciacao-obrigatoriedade" },
      { l: "e", t: `Julgar a denunciação, quer o denunciante seja o autor, quer seja o réu.`,
        x: `Se o denunciante for o <b>autor</b> e o pedido principal for procedente, ele venceu: a denunciação não terá o pedido examinado (art. 129, parágrafo único).`, c: "denunciacao-julgamento" }
    ],
    correta: "c",
    comentario: {
      exp: `A denunciação da lide é uma <b>ação regressiva eventual</b>: o denunciante diz “se eu perder, quero ser indenizado pelo denunciado”. Logo, ela só precisa ser julgada se a condição acontecer, isto é, se o denunciante for vencido. Como o enunciado só informa que o pedido principal foi procedente, tudo depende de quem denunciou: se foi o réu (vencido), julga-se; se foi o autor (vencedor), não se examina.`,
      peg: `O enunciado não diz quem denunciou. As alternativas “b” e “e” tentam fazer você presumir. “Pedido procedente” = autor venceu, réu perdeu.`,
      dif: `Denunciação <b>julgada</b> não é o mesmo que denunciação <b>procedente</b>. O juiz pode examinar e rejeitar o direito de regresso.`,
      dica: `Denunciação = “seguro”: só se aciona se houver sinistro (derrota do denunciante).`
    },
    refs: ["cpc-129", "cpc-125", "cpc-126"]
  });

  add({
    id: "A03", numero: 3, tema: "Sujeitos do processo", subtema: "Sucessão processual", assunto: "Sucessão inter vivos e causa mortis",
    dificuldade: 2, natureza: "conceitual",
    origem: { pagina: "2/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0067.jpg"] },
    enunciado: `Acerca da sucessão processual é correto afirmar:`,
    alternativas: [
      { l: "a", t: `Em qualquer caso, a sucessão processual somente se aperfeiçoa se com ela concordar o adversário do sucedido.`,
        x: `O consentimento da parte contrária é exigido apenas na sucessão <b>inter vivos</b> por alienação do bem litigioso (art. 109, § 1º). Na sucessão por morte, não se pede a concordância de ninguém (art. 110).`, c: "generalizacao" },
      { l: "b", t: `Na ação negatória de paternidade, que é ajuizada pelo marido para impugnar a paternidade dos filhos nascidos de sua mulher, falecendo o autor durante o processo, ele será sucedido pelo seu espólio, não sendo cabível, neste caso, a sucessão pelos herdeiros, já que o resultado do processo produzirá, entre outros, reflexos de ordem patrimonial, repercutindo sobre a futura partilha.`,
        x: `É o contrário: por se tratar de ação de estado, a lei atribui o prosseguimento aos <b>herdeiros</b> do impugnante, e não ao espólio (art. 1.601, parágrafo único, do Código Civil). O espólio sucede o falecido em relações patrimoniais.`, c: "sucessao-regras" },
      { l: "c", t: `Com a morte da parte, sempre haverá sucessão, independente da anuência do adversário e da natureza do direito discutido no processo.`,
        x: `A anuência realmente não é exigida, mas a natureza do direito importa: se a ação for <b>intransmissível</b>, o processo é extinto sem resolução do mérito (art. 485, IX). O “sempre” torna a frase falsa.`, c: "generalizacao" },
      { l: "d", t: `A regra ditada pelo Código de Processo Civil para a sucessão <em>causa mortis</em> somente se aplica às pessoas naturais, não se podendo invocar a analogia para aplicá-la às pessoas jurídicas.`,
        x: `A regra é aplicada por analogia à extinção de pessoas jurídicas (incorporação, fusão, cisão total): a sociedade sucessora assume o lugar da extinta no processo.`, c: "sucessao-regras" },
      { l: "e", t: `Na ação em que se pleiteia em face da União, do Estado ou do Município a dispensação de um medicamento, a morte do autor durante o procedimento não implicará a sucessão processual.`,
        x: `Correta. O direito a receber o medicamento é personalíssimo: morrendo o autor, não há o que transmitir aos herdeiros. O processo é extinto sem resolução do mérito (art. 485, IX), em vez de prosseguir com sucessores.` }
    ],
    correta: "e",
    comentario: {
      exp: `Sucessão processual é a <b>troca de sujeitos</b> no processo. Há dois regimes: (1) por ato entre vivos — em regra a alienação do bem litigioso não muda as partes, e o adquirente só sucede o alienante se o adversário consentir (art. 109); (2) por morte — o espólio ou os sucessores assumem o processo independentemente de consentimento (art. 110), <b>desde que</b> o direito seja transmissível. Nas ações personalíssimas, a morte extingue o processo (art. 485, IX).`,
      peg: `A alternativa “c” é sedutora porque metade dela é verdadeira (não se exige anuência). O erro está em “sempre” e em desprezar a natureza do direito.`,
      dif: `<b>Espólio</b> (massa patrimonial, representada pelo inventariante) × <b>herdeiros</b> (sucedem pessoalmente, como nas ações de estado).`,
      dica: `Direito personalíssimo morre com o titular: não há sucessão, há extinção.`,
      rel: `Suspensão do processo pela morte da parte e habilitação dos sucessores: arts. 313, I e §§ 1º e 2º, e 687 a 692 do CPC.`
    },
    refs: ["cpc-108", "cpc-109", "cpc-110", "cpc-485-ix", "cc-1601"]
  });

  add({
    id: "A04", numero: 4, tema: "Sujeitos do processo", subtema: "Sucessão e substituição processual", assunto: "Alienação da coisa litigiosa",
    dificuldade: 3, natureza: "caso",
    origem: { pagina: "2/8 e 3/8" },
    enunciado: `“A” e “B”, respectivamente autor e réu, discutem em processo judicial a propriedade de um imóvel. No curso do procedimento, “B” aliena a “C” o imóvel objeto da lide. Diante desse negócio jurídico, “C” apresenta uma petição, pleiteando ao juiz que lhe autorize a ocupar a posição de “B” na relação processual. O juiz, antes de decidir o requerimento formulado por “C”, determina a intimação de “A”, para que este se manifeste a respeito. “A”, manifestando-se, opõe-se à alteração subjetiva na relação jurídica processual. Diante dessa narração, pode-se dizer que nesse processo ocorre:`,
    alternativas: [
      { l: "a", t: `Assistência.`,
        x: `“C” poderia intervir como assistente litisconsorcial (art. 109, § 2º), mas a narrativa não diz que ele o fez: ele pediu para <b>suceder</b> “B”, e o pedido foi recusado. O fenômeno que efetivamente ocorre é outro.`, c: "sucessao-substituicao" },
      { l: "b", t: `Sucessão processual.`,
        x: `A sucessão dependia do consentimento de “A” (art. 109, § 1º). Como “A” se opôs, <b>não houve</b> sucessão: “B” continua no processo.`, c: "sucessao-substituicao" },
      { l: "c", t: `Representação.`,
        x: `Representante atua em nome alheio e não é parte. “B” continua sendo parte e atua em nome próprio.`, c: "sucessao-substituicao" },
      { l: "d", t: `Assistência simples.`,
        x: `Ainda que “C” viesse a intervir, sua assistência seria litisconsorcial, nunca simples, porque o direito discutido passou a ser dele (art. 109, § 2º).`, c: "ass-simples-litis" },
      { l: "e", t: `Substituição processual.`,
        x: `Correta. A alienação não altera a legitimidade das partes (art. 109, caput). “B” permanece no processo em nome próprio, mas agora defendendo um direito que já pertence a “C”: é legitimação extraordinária — substituição processual.` }
    ],
    correta: "e",
    comentario: {
      exp: `O raciocínio tem três passos. (1) “B” vendeu o imóvel litigioso: a legitimidade das partes não muda (art. 109, caput). (2) “C” pediu para ocupar o lugar de “B”: isso é sucessão e depende do consentimento de “A” (§ 1º) — que foi negado. (3) Resultado: “B” segue como réu, em nome próprio, defendendo direito que agora é de “C”. Quem pleiteia direito alheio em nome próprio é <b>substituto processual</b> (art. 18). A sentença atingirá “C” mesmo assim (art. 109, § 3º).`,
      peg: `A banca descreve um pedido de sucessão para induzir a alternativa “b”. O detalhe decisivo é a última frase: “A” se opôs.`,
      dif: `<b>Sucessão</b>: sai um, entra outro. <b>Substituição</b>: fica o mesmo, mas defendendo direito de outro. <b>Representação</b>: o representante não é parte.`,
      dica: `Vendeu a coisa litigiosa e o adversário não deixou trocar? O vendedor vira substituto processual do comprador.`
    },
    refs: ["cpc-109", "cpc-18", "cpc-108"]
  });

  add({
    id: "A05", numero: 5, tema: "Intervenção de terceiros", subtema: "Denunciação da lide", assunto: "Legitimidade para denunciar e hipóteses de cabimento",
    dificuldade: 3, natureza: "caso", contextoDe: "A04",
    origem: { pagina: "3/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0069.jpg (alternativas d, e, f)"] },
    enunciado: `Considerando os fatos narrados na questão anterior, é correto afirmar que:`,
    alternativas: [
      { l: "a", t: `C pode intervir no processo apresentando denunciação da lide contra A.`,
        x: `Dois erros: “C” não é parte, e só as partes promovem denunciação (art. 125, caput); além disso, “C” não tem direito de regresso contra “A”.`, c: "denunciacao-legitimados" },
      { l: "b", t: `C pode intervir no processo apresentando denunciação da lide contra B.`,
        x: `“C” teria, em tese, direitos de evicção contra “B” (seu alienante), mas a denunciação é instrumento das <b>partes</b>. “C” é terceiro: não pode ingressar no processo por meio de denunciação.`, c: "denunciacao-legitimados" },
      { l: "c", t: `B pode apresentar denunciação da lide contra C.`,
        x: `A garantia da evicção corre do alienante para o adquirente. “B” é o alienante: é ele quem deve garantia a “C”, não o contrário. “B” não tem regresso contra “C”.`, c: "denunciacao-legitimados" },
      { l: "d", t: `A pode apresentar denunciação da lide contra C.`,
        x: `“A” não adquiriu nada de “C” nem tem contra ele direito de regresso por lei ou contrato. Nenhuma hipótese do art. 125.`, c: "denunciacao-legitimados" },
      { l: "e", t: `B pode apresentar chamamento ao processo para provocar a intervenção de C no polo passivo.`,
        x: `O chamamento só cabe nas hipóteses do art. 130 (fiança e solidariedade passiva). “C” não é fiador, afiançado nem devedor solidário.`, c: "denunciacao-chamamento" },
      { l: "f", t: `N.R.A.`,
        x: `Correta. Nenhuma das intervenções propostas é cabível. O caminho de “C” seria a assistência litisconsorcial (art. 109, § 2º), que não aparece entre as alternativas.` }
    ],
    correta: "f",
    comentario: {
      exp: `Desenhe a cadeia: <b>“B” vendeu a “C”</b> durante o processo que “A” move contra “B”. A denunciação da lide exige (1) que o denunciante seja <b>parte</b> e (2) que o denunciado lhe deva garantia (evicção) ou indenização em regresso. Só “C” teria algo a cobrar de “B” (se o imóvel for perdido), mas “C” não é parte. “A” e “B” são partes, mas nenhum deles tem regresso contra “C”. O chamamento também não se encaixa (art. 130). Por eliminação, nenhuma resposta anterior — N.R.A.`,
      peg: `A alternativa “b” acerta a relação material (evicção de “C” contra “B”), mas erra o instrumento: terceiro não “intervém denunciando”.`,
      dif: `Denunciação = regresso de uma <b>parte</b> contra terceiro. Assistência = ingresso <b>do terceiro</b> para ajudar uma parte.`,
      dica: `Em questão de denunciação, pergunte sempre: “quem é parte?” e “quem deve garantia a quem?”.`
    },
    refs: ["cpc-125", "cpc-130", "cpc-109", "cc-447"]
  });

  add({
    id: "A06", numero: 6, tema: "Litisconsórcio", subtema: "Classificação", assunto: "Litisconsórcio facultativo unitário",
    dificuldade: 3, natureza: "caso",
    origem: { pagina: "3/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0069.jpg"] },
    enunciado: `“A” e “B” são casados sob o regime da comunhão universal de bens. O casal é proprietário de um imóvel residencial urbano. Todavia este imóvel se encontra na posse de “C”, que se julga o verdadeiro proprietário. Diante destes fatos, “A” e “B” propuseram ação reivindicatória em face de “C”. Na narração acima o litisconsórcio é:`,
    alternativas: [
      { l: "a", t: `Necessário e facultativo.`,
        x: `Contradição em termos: necessário e facultativo são categorias opostas do mesmo critério (obrigatoriedade de formação).`, c: "necessario-unitario" },
      { l: "b", t: `Facultativo e simples.`,
        x: `É facultativo, mas não simples: a propriedade do imóvel é uma só, de modo que a decisão tem de ser a mesma para os dois cônjuges (art. 116).`, c: "necessario-unitario" },
      { l: "c", t: `Necessário e unitário.`,
        x: `É unitário, mas não necessário. No polo <b>ativo</b>, a lei exige apenas o consentimento do outro cônjuge (art. 73, caput), não a sua presença como autor. E qualquer condômino pode reivindicar sozinho (art. 1.314 do CC).`, c: "necessario-unitario" },
      { l: "d", t: `Facultativo e unitário.`,
        x: `Correta. Facultativo porque cada coproprietário poderia reivindicar sozinho (art. 1.314 do CC; art. 73, caput, do CPC exige só consentimento). Unitário porque a decisão sobre a propriedade não pode ser diferente para “A” e para “B” (art. 116).` },
      { l: "e", t: `Necessário e simples.`,
        x: `Nem necessário (não há obrigação de ambos demandarem) nem simples (a decisão tem de ser uniforme).`, c: "necessario-unitario" }
    ],
    correta: "d",
    comentario: {
      exp: `São duas perguntas independentes. <b>Era obrigatório os dois proporem a ação juntos?</b> Não: no polo ativo, a lei só exige o consentimento do cônjuge para ações reais imobiliárias (art. 73, caput), e o condômino pode reivindicar a coisa comum sozinho (CC, art. 1.314). Logo, facultativo. <b>A decisão pode ser diferente para cada um?</b> Não: ou o imóvel é do casal, ou não é. Logo, unitário.`,
      peg: `Confundir o art. 73, caput (consentimento para <b>propor</b> a ação) com o art. 73, § 1º (citação <b>necessária</b> de ambos quando são réus). Se o casal fosse réu, o litisconsórcio seria necessário.`,
      dif: `Necessário/facultativo responde “precisa formar?”. Unitário/simples responde “a sentença precisa ser igual para todos?”.`,
      dica: `Exemplo clássico de litisconsórcio <b>facultativo unitário</b>: condôminos (ou cônjuges) reivindicando a coisa comum.`
    },
    refs: ["cpc-73", "cpc-114", "cpc-116", "cc-1314"]
  });

  add({
    id: "A07", numero: 7, tema: "Intervenção de terceiros", subtema: "Denunciação da lide e assistência", assunto: "Denunciação pelo autor e interesse do alienante",
    dificuldade: 3, natureza: "caso", contextoDe: "A06",
    origem: { pagina: "3/8" },
    enunciado: `Considerando os fatos narrados na questão anterior e considerando ainda que, segundo sustentam A e B, o imóvel que disputam em juízo lhes foi vendido por D, examine as afirmações seguintes:<br><br>
<b>I-</b> Ao ajuizar a ação em face de C, os indivíduos A e B poderiam haver ajuizado, simultaneamente, a denunciação da lide em face de D.<br>
<b>II-</b> Caso A e B houvessem ajuizado regular e oportunamente a denunciação da lide em face de D, não estaríamos diante de verdadeira intervenção de terceiro.<br>
<b>III-</b> Ao ser citado, C poderá apresentar, juntamente com sua contestação, a denunciação da lide em face de D.<br>
<b>IV-</b> Ajuizada a ação de A e B em face de C, faculta-se a D intervir como assistente simples dos litisconsortes ativos.<br>
<b>V-</b> Ajuizada a ação de A e B em face de C, faculta-se a D intervir como assistente simples do réu.<br><br>
São corretas apenas as seguintes assertivas:`,
    alternativas: [
      { l: "a", t: `I, II e IV.`,
        x: `Correta. I: o autor denuncia na petição inicial (art. 126) o alienante imediato (art. 125, I). II: nesse caso o denunciado já integra o processo desde o início; não há ingresso de terceiro em processo pendente. IV: “D” tem interesse jurídico na vitória de “A” e “B”, pois, se perderem, responderá pela evicção.` },
      { l: "b", t: `I e IV.`,
        x: `I e IV estão corretas, mas a II também está: a denunciação feita pelo autor na inicial não é, para a doutrina, verdadeira intervenção de terceiro.`, c: "acao-insercao" },
      { l: "c", t: `II e IV.`,
        x: `Falta a I, que é texto de lei: o autor requer a citação do denunciado na petição inicial (art. 126).`, c: "denunciacao-legitimados" },
      { l: "d", t: `III e V.`,
        x: `Ambas erradas. III: “C” não comprou de “D” — não tem direito de evicção nem de regresso contra ele. V: “D” quer que “A” e “B” vençam, não “C”.`, c: "denunciacao-legitimados" },
      { l: "e", t: `III.`,
        x: `“C” não tem relação de garantia com “D” (não adquiriu dele). Faltam as hipóteses do art. 125.`, c: "denunciacao-legitimados" }
    ],
    correta: "a",
    comentario: {
      exp: `A cadeia é: <b>“D” vendeu a “A” e “B”</b>, que reivindicam o imóvel de “C”. Se “A” e “B” perderem, sofrerão evicção e poderão cobrar de “D” (CC, art. 447). Por isso: (I) podem denunciar “D” já na inicial; (II) como “D” é demandado desde o começo, tecnicamente não é um “terceiro que intervém”; (IV) “D” pode, por iniciativa própria, entrar como assistente simples dos autores (art. 119), pois sua relação é com os assistidos, não com “C”. Já “C” nada tem com “D”: (III) não pode denunciá-lo e (V) “D” não tem interesse em ajudá-lo.`,
      peg: `A assertiva II é a mais difícil: exige saber que “intervenção de terceiro” pressupõe um processo já pendente entre outras pessoas.`,
      dif: `Denunciação pelo <b>autor</b>: na petição inicial. Denunciação pelo <b>réu</b>: na contestação (art. 126).`,
      dica: `Quem responde pela evicção torce por quem comprou dele.`
    },
    refs: ["cpc-125", "cpc-126", "cpc-127", "cpc-119", "cc-447"]
  });

  add({
    id: "A08", numero: 8, tema: "Litisconsórcio", subtema: "Litisconsórcio multitudinário", assunto: "Limitação do número de litisconsortes",
    dificuldade: 1, natureza: "literal",
    origem: { pagina: "4/8" },
    enunciado: `Quanto ao litisconsórcio multitudinário, assinale a alternativa CORRETA:`,
    alternativas: [
      { l: "a", t: `O juiz pode limitar o número de litisconsortes facultativos quando o exagerado número de colitigantes dificultar a defesa.`,
        x: `Correta. É o texto do art. 113, § 1º: limita-se o litisconsórcio <b>facultativo</b> quando comprometer a rápida solução do litígio ou dificultar a defesa ou o cumprimento da sentença.` },
      { l: "b", t: `O réu pode, por simples manifestação de vontade e independente de qualquer outro requisito, recusar o litisconsórcio multitudinário, hipótese em que deverá o juiz necessariamente desmembrar o litisconsórcio, pondo fim à pluralidade subjetiva.`,
        x: `Não existe recusa por simples vontade: o réu <b>requer</b> a limitação e o juiz decide se estão presentes os requisitos legais (art. 113, §§ 1º e 2º).`, c: "multitudinario" },
      { l: "c", t: `O juiz pode limitar o número de litisconsortes necessários quando o exagerado número de colitigantes comprometer a rápida solução do litígio.`,
        x: `O motivo é legítimo, mas o litisconsórcio <b>necessário</b> não pode ser limitado — a presença de todos é obrigatória (art. 114).`, c: "multitudinario" },
      { l: "d", t: `O juiz pode limitar o número de litisconsortes, seja o litisconsórcio facultativo ou necessário, quando o exagerado número de colitigantes comprometer a rápida solução do litígio.`,
        x: `A limitação alcança apenas o litisconsórcio facultativo (art. 113, § 1º).`, c: "multitudinario" },
      { l: "e", t: `Em nenhuma hipótese pode o juiz <em>ex officio</em> realizar a limitação do número de litisconsortes, dependendo sempre da provocação da parte interessada.`,
        x: `O art. 113, § 1º, diz que “o juiz poderá limitar”, sem condicionar a requerimento; a doutrina admite a limitação de ofício, sobretudo quando o excesso compromete a rápida solução do litígio. “Em nenhuma hipótese” é absoluto demais.`, c: "generalizacao" }
    ],
    correta: "a",
    comentario: {
      exp: `Litisconsórcio multitudinário é aquele com número excessivo de litigantes. O CPC permite que o juiz o <b>limite</b> (desmembrando o processo), mas só se for <b>facultativo</b> e se houver um dos motivos legais: comprometer a rápida solução do litígio, dificultar a defesa ou dificultar o cumprimento da sentença. O pedido de limitação interrompe o prazo de resposta (§ 2º).`,
      peg: `Três alternativas (“a”, “c” e “d”) têm quase a mesma redação; muda apenas “facultativos”/“necessários”. A palavra-chave é <b>facultativo</b>.`,
      dica: `Só se limita o que não era obrigatório formar.`,
      rel: `Da decisão que rejeita o pedido de limitação cabe agravo de instrumento (art. 1.015, VIII, do CPC).`
    },
    refs: ["cpc-113", "cpc-114"]
  });

  add({
    id: "A09", numero: 9, tema: "Litisconsórcio", subtema: "Litisconsórcio necessário", assunto: "Necessariedade × unitariedade",
    dificuldade: 3, natureza: "conceitual",
    origem: { pagina: "4/8" },
    enunciado: `Quanto ao litisconsórcio necessário, é CORRETO afirmar:`,
    alternativas: [
      { l: "a", t: `Segundo a doutrina, há litisconsórcio necessário, quando, pela natureza da relação jurídica ou por disposição de lei, o juiz tiver de decidir a lide de modo uniforme para todas as partes.`,
        x: `Essa é a definição de litisconsórcio <b>unitário</b> (decisão uniforme — art. 116), não de necessário. A frase repete a redação criticada do CPC/1973, que misturava os dois conceitos.`, c: "necessario-unitario" },
      { l: "b", t: `A unitariedade induz a necessariedade, razão por que o litisconsórcio unitário sempre será também necessário.`,
        x: `Nem sempre: existe litisconsórcio <b>facultativo unitário</b> (por exemplo, condôminos reivindicando a coisa comum).`, c: "necessario-unitario" },
      { l: "c", t: `Embora o litisconsórcio unitário não seja obrigatoriamente necessário, o litisconsórcio necessário é, em todos os casos, também unitário.`,
        x: `A primeira parte está certa; a segunda, não: há litisconsórcio <b>necessário simples</b>, imposto por lei mesmo sem exigência de decisão uniforme (exemplo clássico: confinantes na usucapião).`, c: "necessario-unitario" },
      { l: "d", t: `A sentença proferida sem que haja sido regularmente citado o litisconsorte necessário é automática e inevitavelmente ineficaz.`,
        x: `O art. 115 distingue: a sentença é <b>nula</b> se a decisão deveria ser uniforme (I) e <b>ineficaz</b>, nos outros casos, apenas para os que não foram citados (II). Não é “automática e inevitavelmente ineficaz”.`, c: "regime-litisconsortes" },
      { l: "e", t: `É possível que a necessariedade decorra de disposição legal, ainda que a relação jurídica material controvertida não seja incindível.`,
        x: `Correta. O art. 114 prevê duas fontes de necessariedade: a lei <b>ou</b> a natureza da relação jurídica. Quando é a lei que impõe, a relação pode ser cindível — é o litisconsórcio necessário simples.` }
    ],
    correta: "e",
    comentario: {
      exp: `O CPC/2015 separou o que o código anterior confundia. <b>Necessário</b> (art. 114) = a presença de todos é obrigatória, por lei ou pela natureza da relação. <b>Unitário</b> (art. 116) = a decisão de mérito tem de ser igual para todos. Em regra o unitário é necessário, mas os conceitos não coincidem: há unitário facultativo e há necessário simples. As consequências da falta de citação também variam conforme a combinação (art. 115).`,
      peg: `Alternativa “a”: usa uma definição que parece correta porque era o texto do CPC/1973 (art. 47). Hoje descreve o unitário.`,
      dif: `Monte a tabela 2×2: necessário unitário (anulação de casamento pelo MP contra os cônjuges); necessário simples (usucapião); facultativo unitário (condôminos na reivindicatória); facultativo simples (vítimas do mesmo acidente).`,
      dica: `“Sempre” e “em todos os casos” nas alternativas “b” e “c” são o sinal do erro.`
    },
    refs: ["cpc-114", "cpc-115", "cpc-116"]
  });

  add({
    id: "A10", numero: 10, tema: "Litisconsórcio", subtema: "Litisconsórcio necessário", assunto: "Falta de citação do litisconsorte passivo necessário",
    dificuldade: 3, natureza: "caso",
    origem: { pagina: "4/8 e 5/8" },
    enunciado: `Marcelo submeteu-se a concurso público de provas e títulos promovido pela UFV destinado ao provimento de um cargo efetivo de professor, obtendo a primeira colocação. Carla também participou desse concurso, e obteve a segunda colocação. Apesar da classificação final, Carla foi nomeada e convocada para tomar posse no cargo. Diante da preterição, Marcelo impetrou mandado de segurança, para obter a invalidação da nomeação e impedir a posse de Carla. Esse foi o primeiro pedido formulado. Em sua petição inicial, Marcelo pleiteou também que a UFV seja forçada a nomeá-lo para o cargo, permitindo-lhe tomar posse dentro do prazo definido em lei. Esse foi o segundo pedido formulado. Considerando a situação narrada, é correto afirmar:`,
    alternativas: [
      { l: "a", t: `No polo passivo do mandado de segurança, deverão figurar a UFV e a candidata Carla. O litisconsórcio formado por essas pessoas é necessário e simples.`,
        x: `É necessário, mas não simples: a invalidação da nomeação de Carla não pode valer para a UFV e não valer para Carla. A decisão tem de ser uniforme — litisconsórcio <b>unitário</b> (art. 116).`, c: "necessario-unitario" },
      { l: "b", t: `Se a UFV reconhecer a procedência dos pedidos formulados na petição inicial, esse ato de disposição de direitos vinculará o juiz, que deverá proferir sentença de mérito favorável ao autor. Assim, o reconhecimento da procedência do pedido pela UFV produz reflexos na esfera jurídica da litisconsorte Carla.`,
        x: `No litisconsórcio unitário, os atos de um litisconsorte <b>não prejudicam</b> os demais (art. 117). O reconhecimento do pedido só pela UFV é ineficaz enquanto Carla não aderir.`, c: "regime-litisconsortes" },
      { l: "c", t: `Se o autor colocar no polo passivo apenas a UFV, o juiz deverá fixar prazo para que ele promova a citação de Carla. Se o autor, após ser intimado dessa decisão, não promover a citação dentro do prazo fixado pelo juiz, o processo deverá ser extinto sem resolução do mérito.`,
        x: `Correta. É a regra do art. 115, parágrafo único, reforçada, no mandado de segurança, pela Súmula 631 do STF.` },
      { l: "d", t: `Se os pedidos do autor forem acolhidos pela sentença, qualquer dos litisconsortes passivos poderá interpor recurso contra essa decisão. Se apenas a UFV recorrer, eventual decisão favorável do tribunal somente beneficiará a recorrente, não repercutindo na esfera jurídica da litisconsorte Carla. Isso constitui uma decorrência do princípio da autonomia dos litisconsortes.`,
        x: `No litisconsórcio unitário, o ato benéfico aproveita a todos: o recurso de um litisconsorte beneficia os demais (arts. 117 e 1.005). A autonomia plena vale para o litisconsórcio simples.`, c: "regime-litisconsortes" },
      { l: "e", t: `Carla deverá ser citada para integrar o processo. Entretanto a hipótese não é de litisconsórcio necessário passivo, mas sim de assistência simples provocada.`,
        x: `Carla será diretamente atingida pela sentença (perderá a nomeação): é <b>parte</b>, litisconsorte passiva necessária — não mera assistente. Além disso, a assistência é intervenção espontânea.`, c: "litisconsorcio-outras" },
      { l: "f", t: `Se o autor colocar no polo passivo apenas a UFV, a ré poderá chamar ao processo a candidata Carla.`,
        x: `Chamamento ao processo só cabe para fiadores, afiançado e devedores solidários (art. 130). A integração de Carla se faz pela citação determinada pelo juiz (art. 115, parágrafo único).`, c: "litisconsorcio-outras" }
    ],
    correta: "c",
    comentario: {
      exp: `Marcelo quer desfazer a nomeação de Carla. Não é possível anular o ato para a Universidade e mantê-lo para a nomeada: por isso Carla é <b>litisconsorte passiva necessária</b> e, quanto a esse pedido, o litisconsórcio é <b>unitário</b>. Daí decorre todo o regime: (1) se ela não for incluída, o juiz manda o autor requerer a citação, sob pena de extinção (art. 115, p. único; Súmula 631 do STF); (2) atos de disposição de um não prejudicam o outro; (3) atos benéficos — como o recurso — aproveitam a todos.`,
      peg: `As alternativas “b” e “d” descrevem o regime do litisconsórcio <b>simples</b> em um caso de litisconsórcio unitário.`,
      dif: `Unitário: “o que prejudica não se comunica; o que beneficia se comunica” (art. 117).`,
      dica: `Quem perde o cargo com a sentença tem de ser citado: é réu, não assistente.`
    },
    refs: ["cpc-114", "cpc-115", "cpc-116", "cpc-117", "cpc-1005", "stf-631"]
  });

  add({
    id: "A11", numero: 11, tema: "Intervenção de terceiros", subtema: "Assistência", assunto: "Sublocatário na ação de despejo",
    dificuldade: 2, natureza: "caso",
    origem: { pagina: "5/8" },
    enunciado: `“A”, como locador, e “B”, como locatário, celebraram contrato de locação, cujo objeto era um cômodo comercial. Fixou-se como termo final do contrato o dia 24.09.2022. Durante a execução do contrato, “B” sublocou o imóvel a “C”. Há um mês, “A” propôs ação de despejo por falta de pagamento de aluguéis. Diante do exposto, é correto afirmar:`,
    alternativas: [
      { l: "a", t: `O sublocatário poderá ser assistente litisconsorcial de “B”.`,
        x: `O sublocatário não tem relação jurídica com o locador “A” (adversário do assistido): seu contrato é com “B”. Falta o requisito do art. 124. A assistência é simples.`, c: "ass-simples-litis" },
      { l: "b", t: `O sublocatário poderá ser assistente simples de “B”.`,
        x: `Correta. A Lei do Inquilinato manda dar ciência da ação aos sublocatários, “que poderão intervir no processo como assistentes” (art. 59, § 2º). Como a sublocação depende da locação, o interesse é reflexo: assistência simples.` },
      { l: "c", t: `O sublocatário poderá ser assistente tanto de “A” quanto de “B”.`,
        x: `O sublocatário não tem interesse jurídico na vitória de “A”: se o despejo for decretado, a sublocação se extingue.`, c: "ass-simples-litis" },
      { l: "d", t: `Não é cabível a assistência na hipótese narrada.`,
        x: `É cabível e está expressamente prevista no art. 59, § 2º, da Lei nº 8.245/1991.` },
      { l: "e", t: `O sublocatário poderá intervir como assistente simples de “B”. E, ainda que a ação de despejo também houvesse sido ajuizada em face do sublocatário, sua posição no processo continuaria sendo a de assistente simples.`,
        x: `A primeira frase está certa; a segunda, não. Quem é demandado é <b>réu</b> (parte), em litisconsórcio com o locatário — não assistente.`, c: "litisconsorcio-outras" },
      { l: "f", t: `“C” pode requerer sua intervenção no processo por intermédio de chamamento.`,
        x: `O chamamento ao processo é requerido pelo <b>réu</b> (art. 130), não pelo próprio terceiro, e só para trazer coobrigados.`, c: "espontanea-provocada" },
      { l: "g", t: `“A” pode chamar “C” ao processo.`,
        x: `“A” é autor; o chamamento é faculdade exclusiva do réu (art. 130, caput).`, c: "denunciacao-chamamento" }
    ],
    correta: "b",
    comentario: {
      exp: `O sublocatário é o exemplo clássico de <b>assistente simples</b>: ele não tem vínculo com o locador, apenas com o locatário. Se o locatário perder o despejo, a sublocação cai por reflexo. Esse interesse jurídico reflexo autoriza a intervenção (CPC, art. 119), que a Lei do Inquilinato prevê expressamente e facilita, determinando a ciência do sublocatário.`,
      peg: `A alternativa “e” repete a resposta certa e acrescenta uma frase falsa. Se há duas alternativas com o mesmo começo, o erro está no acréscimo.`,
      dif: `Assistente simples: relação com o <b>assistido</b>. Assistente litisconsorcial: relação com o <b>adversário</b> do assistido (art. 124).`,
      dica: `Sublocatário = assistente simples. Guarde como exemplo-padrão.`
    },
    refs: ["l8245-59", "cpc-119", "cpc-121", "cpc-124", "cpc-130"]
  });

  add({
    id: "A12", numero: 12, tema: "Intervenção de terceiros", subtema: "Denunciação da lide", assunto: "Evicção, capacidade de ser parte e facultatividade",
    dificuldade: 2, natureza: "caso",
    origem: { pagina: "5/8" },
    enunciado: `“A”, sociedade sem personalidade jurídica, vendeu 50 cabeças de gado a “B”. “B”, meses depois, vê-se processado por “C”, que alega ser o verdadeiro proprietário dos animais. Diante disso, é <b><u>CORRETO</u></b> afirmar:`,
    alternativas: [
      { l: "a", t: `“B” possui o dever de realizar a denunciação da lide a “A”.`,
        x: `Não há dever. Se não denunciar, “B” poderá exercer o regresso em ação autônoma (art. 125, § 1º).`, c: "denunciacao-obrigatoriedade" },
      { l: "b", t: `Em tese, é possível a denunciação da lide, porque “A” não se desobrigou da responsabilidade pelos riscos da evicção. Todavia, como “A” não possui personalidade jurídica, é incabível esta forma de intervenção de terceiro.`,
        x: `A falta de personalidade jurídica não impede que a sociedade seja parte: ela tem capacidade de estar em juízo, representada por quem administra seus bens (art. 75, IX), e não pode opor a própria irregularidade quando demandada (§ 2º).`, c: "capacidades" },
      { l: "c", t: `É possível a denunciação da lide ao alienante.`,
        x: `Correta. “B” adquiriu os animais de “A” e corre o risco de perdê-los para “C”: é a hipótese do art. 125, I (denunciação ao alienante imediato para exercer os direitos da evicção).` },
      { l: "d", t: `“B” possui o ônus de realizar a denunciação da lide a “A”.`,
        x: `O gabarito rejeita também a ideia de ônus: como o direito de regresso se conserva por ação autônoma (art. 125, § 1º) e o art. 456 do CC foi revogado, a falta de denunciação não acarreta a perda do direito. Fala-se em <b>faculdade</b>.`, c: "denunciacao-obrigatoriedade" },
      { l: "e", t: `É possível chamar ao processo o alienante.`,
        x: `O alienante não é fiador, afiançado nem devedor solidário (art. 130). A via para exercer os direitos da evicção é a denunciação.`, c: "denunciacao-chamamento" }
    ],
    correta: "c",
    comentario: {
      exp: `Quem compra e é demandado por terceiro que se diz dono corre risco de <b>evicção</b>. O alienante responde por ela (CC, art. 447), e o adquirente pode trazê-lo ao processo por denunciação da lide (CPC, art. 125, I). O fato de o vendedor ser sociedade sem personalidade jurídica não atrapalha: o CPC lhe reconhece capacidade para estar em juízo (art. 75, IX). E a denunciação é apenas uma possibilidade: “é admissível”, diz o caput.`,
      peg: `As alternativas “a” e “d” testam se você ainda raciocina com a “denunciação obrigatória” do direito anterior.`,
      dif: `<b>Personalidade jurídica</b> não se confunde com <b>capacidade de ser parte</b>: espólio, massa falida, condomínio e sociedades irregulares não são pessoas, mas litigam.`,
      dica: `“É admissível” (art. 125) + § 1º = denunciação facultativa.`,
      rel: `Há divergência doutrinária sobre chamar a denunciação de “ônus”. A prova adotou a posição de que, preservado o regresso por ação autônoma, não há ônus nem dever. Ver também o Enunciado 120 do FPPC.`
    },
    refs: ["cpc-125", "cpc-75-ix", "cc-447", "cc-456", "cpc-1072-ii", "fppc-120", "cpc-130"]
  });

  add({
    id: "A13", numero: 13, tema: "Intervenção de terceiros", subtema: "Panorama das modalidades", assunto: "Características gerais das intervenções",
    dificuldade: 2, natureza: "conceitual",
    origem: { pagina: "5/8" },
    enunciado: `Quanto ao instituto da intervenção de terceiros, é <b><u>CORRETO</u></b> afirmar:`,
    alternativas: [
      { l: "a", t: `A doutrina, ao analisar a “assistência”, classifica-a em duas espécies e acrescenta que nosso ordenamento jurídico somente acolhe a assistência litisconsorcial.`,
        x: `O CPC acolhe as duas espécies: assistência simples (arts. 121 a 123) e litisconsorcial (art. 124).`, c: "ass-simples-litis" },
      { l: "b", t: `Tanto o autor quanto o réu têm legitimidade para requerer o chamamento ao processo do devedor principal ou dos demais codevedores solidários.`,
        x: `O chamamento é “requerido pelo réu” (art. 130, caput). O autor não chama ao processo — se quisesse os demais no polo passivo, bastaria demandá-los.`, c: "denunciacao-chamamento" },
      { l: "c", t: `O chamamento ao processo é modalidade de intervenção híbrida. Isso significa que pode ser espontânea ou provocada.`,
        x: `O chamamento é sempre <b>provocado</b> (pelo réu). O terceiro não se apresenta espontaneamente por essa via.`, c: "espontanea-provocada" },
      { l: "d", t: `O réu, quando desejar exercer o direito de reembolso contra terceiro, poderá optar livremente entre a denunciação da lide e o chamamento ao processo.`,
        x: `Não há livre escolha: cada instituto tem hipóteses próprias. Chamamento: coobrigados perante o autor (art. 130). Denunciação: garantia/regresso de quem não deve nada ao autor (art. 125).`, c: "denunciacao-chamamento" },
      { l: "e", t: `Existem outras modalidades de intervenção de terceiros, além daquelas reguladas pela Parte Geral do Código de Processo Civil.`,
        x: `Correta. O Título III da Parte Geral não esgota o tema: há, por exemplo, a oposição (art. 682), o recurso de terceiro prejudicado (art. 996) e a intervenção anômala das pessoas de direito público (Lei nº 9.469/1997, art. 5º, parágrafo único).` }
    ],
    correta: "e",
    comentario: {
      exp: `A Parte Geral do CPC regula cinco modalidades típicas (assistência, denunciação da lide, chamamento ao processo, incidente de desconsideração da personalidade jurídica e amicus curiae), mas o rol <b>não é taxativo</b>: o próprio código e leis especiais preveem outras formas de ingresso de terceiros. As demais alternativas trocam características básicas de cada instituto.`,
      peg: `Alternativa “d”: denunciação e chamamento servem ambos a algum “reembolso”, mas não são intercambiáveis.`,
      dif: `No <b>chamamento</b>, o chamado também é devedor do autor. Na <b>denunciação</b>, o denunciado só deve ao denunciante.`,
      dica: `Chamamento = “também deve ao autor”. Denunciação = “deve só a mim”.`
    },
    refs: ["cpc-130", "cpc-125", "cpc-121", "cpc-124", "cpc-682", "cpc-996", "l9469-5"]
  });

  add({
    id: "A14", numero: 14, tema: "Intervenção de terceiros", subtema: "Denunciação da lide", assunto: "Denunciação e execução per saltum",
    dificuldade: 2, natureza: "literal",
    origem: { pagina: "6/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0066.jpg"] },
    enunciado: `Quanto ao instituto da intervenção de terceiros, é <b><u>CORRETO</u></b> afirmar:`,
    alternativas: [
      { l: "a", t: `O ordenamento jurídico brasileiro não admite a denunciação <em>per saltum</em>, mas admite a execução <em>per saltum</em>.`,
        x: `Correta. A denunciação só cabe ao alienante <b>imediato</b> (art. 125, I), e o art. 456 do CC, que permitia alcançar “qualquer dos anteriores”, foi revogado (CPC, art. 1.072, II). Já o cumprimento da sentença diretamente contra o denunciado é autorizado pelo art. 128, parágrafo único.` },
      { l: "b", t: `O ordenamento jurídico brasileiro admite a denunciação <em>per saltum</em>, mas não admite a execução <em>per saltum</em>.`,
        x: `Está invertido: não se admite a denunciação “por salto”, e admite-se a execução direta contra o denunciado.`, c: "per-saltum" },
      { l: "c", t: `O ordenamento jurídico brasileiro não admite a denunciação <em>per saltum</em>, nem a execução <em>per saltum</em>.`,
        x: `A primeira parte está certa, mas a execução direta contra o denunciado é admitida (art. 128, parágrafo único).`, c: "per-saltum" },
      { l: "d", t: `O ordentamento jurídico brasileiro admite tanto a denunciação <em>per saltum</em>, quanto a execução <em>per saltum</em>.`,
        x: `A denunciação per saltum deixou de ser admitida com o CPC/2015 (art. 125, I, e revogação do art. 456 do CC).`, c: "per-saltum" },
      { l: "e", t: `N.R.A.`,
        x: `Há alternativa correta (a letra “a”).` }
    ],
    correta: "a",
    comentario: {
      exp: `<b>Denunciação per saltum</b> seria o adquirente denunciar diretamente um alienante remoto da cadeia, pulando quem lhe vendeu. O CPC/2015 fechou essa porta: só o alienante imediato pode ser denunciado, admitindo-se apenas <b>uma</b> denunciação sucessiva feita pelo próprio denunciado (art. 125, § 2º). <b>Execução per saltum</b> é o autor da ação principal executar diretamente o denunciado, “pulando” o réu-denunciante: isso o código permite expressamente, nos limites da condenação na ação regressiva.`,
      peg: `As quatro primeiras alternativas são as combinações possíveis de “admite/não admite”. É preciso saber os dois pontos separadamente.`,
      dif: `Per saltum na <b>denunciação</b> = pular elos da cadeia de alienações (vedado). Per saltum na <b>execução</b> = o autor cobrar direto do denunciado (permitido).`,
      dica: `Denunciar: só o vizinho imediato. Executar: pode ir direto no denunciado.`,
      rel: `Nota: a grafia “ordentamento” na alternativa “d” está assim no original da prova.`
    },
    refs: ["cpc-125", "cpc-128-pu", "cpc-1072-ii", "cc-456", "fppc-121"]
  });

  add({
    id: "A15", numero: 15, tema: "Intervenção de terceiros", subtema: "Amicus curiae", assunto: "Requisitos e representatividade adequada",
    dificuldade: 2, natureza: "conceitual",
    origem: { pagina: "6/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0066.jpg"] },
    enunciado: `Acerca do <em>amicus curiae</em> é <b><u>CORRETO</u></b> afirmar:`,
    alternativas: [
      { l: "a", t: `O Código de Processo Civil é o primeiro diploma a prever, no direito positivo brasileiro, a intervenção do <em>amicus curiae</em>.`,
        x: `Leis anteriores já previam a figura, como a Lei nº 9.868/1999 (art. 7º, § 2º), para as ações diretas no STF. O CPC/2015 apenas generalizou o instituto.`, c: "amicus-natureza" },
      { l: "b", t: `Consagrando a jurisprudência do STF, o Código de Processo Civil não admite a intervenção de pessoa natural como <em>amicus curiae</em>.`,
        x: `O art. 138 admite expressamente “pessoa natural ou jurídica, órgão ou entidade especializada”.`, c: "amicus-natureza" },
      { l: "c", t: `A representatividade adequada exigida do <em>amicus curiae</em> não pressupõe a concordância unânime daqueles a quem representa.`,
        x: `Correta. É a redação do Enunciado nº 127 do FPPC. Representatividade adequada é aptidão para contribuir com o debate, não mandato unânime dos representados.` },
      { l: "d", t: `No que respeita ao <em>amicus curiae</em>, a prática jurisdicional brasileira, que foi positivada pelo Código de Processo Civil, manteve-se fiel à origem anglo-saxã do instituto, somente admitindo a intervenção do <em>amicus curiae</em> se este não possuir qualquer espécie de interesse relacionado ao processo.`,
        x: `No Brasil, o amicus curiae não é um terceiro “neutro”: admite-se — e é comum — que tenha interesse <b>institucional</b> no resultado. O que não pode ter é interesse jurídico próprio (seria assistente).`, c: "amicus-natureza" },
      { l: "e", t: `N.R.A.`,
        x: `Há alternativa correta (a letra “c”).` }
    ],
    correta: "c",
    comentario: {
      exp: `O amicus curiae é o terceiro que ingressa para <b>qualificar o debate</b>, levando informações e pontos de vista que as partes talvez não tragam. Requisitos (art. 138): relevância da matéria, especificidade do tema ou repercussão social; e <b>representatividade adequada</b> do interveniente. Pode ser pessoa natural, jurídica, órgão ou entidade especializada. A figura é anterior ao CPC/2015 e, no Brasil, convive com o interesse institucional do interveniente.`,
      peg: `Alternativa “b”: o STF resistia à pessoa natural nas ações de controle concentrado (regidas pela Lei 9.868/99), mas o CPC seguiu caminho diferente.`,
      dif: `<b>Interesse jurídico</b> (assistente) × <b>interesse institucional</b> (amicus curiae).`,
      dica: `Art. 138 em uma linha: qualquer pessoa ou órgão, com representatividade, de ofício ou a pedido, por decisão irrecorrível.`
    },
    refs: ["cpc-138", "fppc-127", "l9868-7"]
  });

  add({
    id: "A16", numero: 16, tema: "Intervenção de terceiros", subtema: "Desconsideração da personalidade jurídica", assunto: "Necessidade do incidente e legitimados",
    dificuldade: 2, natureza: "caso",
    origem: { pagina: "6/8", duplicatas: ["PROVA 16-12/IMG-20261215-WA0066.jpg"] },
    enunciado: `Na fase de cumprimento de sentença, em um processo em que duas sociedades empresárias de responsabilidade limitada discutiram um contrato de distribuição de produtos, as tentativas de localização e penhora de bens da devedora foram todas infrutíferas. Diante disso, o juiz, de ofício, com base em uma certidão do oficial de justiça indicando que a devedora já teria paralisado suas atividades, embora sem encerramento formal da sociedade, determinou a penhora eletrônica de dinheiro dos sócios, a fim de satisfazer o direito do credor, medida que foi prontamente efetivada. Diante desse contexto, é <b><u>CORRETO</u></b> afirmar:`,
    alternativas: [
      { l: "a", t: `O juiz agiu corretamente.`,
        x: `O juiz desconsiderou a personalidade jurídica de ofício e sem ouvir os sócios. O CPC exige pedido da parte ou do Ministério Público (art. 133) e contraditório prévio (art. 135).`, c: "idpj-procedimento" },
      { l: "b", t: `O juiz agiu incorretamente. Somente poderia ter promovido a desconsideração da personalidade durante a fase cognitiva do processo sincrético.`,
        x: `O incidente é cabível em <b>todas</b> as fases do processo de conhecimento, no cumprimento de sentença e na execução de título extrajudicial (art. 134).`, c: "idpj-procedimento" },
      { l: "c", t: `O juiz agiu incorretamente. Somente poderia ter promovido a desconsideração da personalidade jurídica se houvesse requerimento do credor, único sujeito do processo que possui legitimidade para provocar o incidente de desconsideração.`,
        x: `O credor não é o único legitimado: o Ministério Público também pode requerer, quando lhe couber intervir (art. 133). Além disso, não basta o requerimento — é preciso instaurar o incidente e ouvir os sócios.`, c: "idpj-procedimento" },
      { l: "d", t: `O juiz agiu incorretamente. Somente poderia ter promovido a desconsideração depois de instaurar, mediante provocação de sujeito legitimado, o incidente processual adequado para verificar, mediante contraditório e ampla defesa, a presença dos requisitos materiais da desconsideração da personalidade jurídica.`,
        x: `Correta. Reúne todos os requisitos dos arts. 133 a 136: provocação de legitimado, instauração do incidente, citação dos sócios para defesa e prova, e verificação dos pressupostos materiais previstos em lei.` },
      { l: "e", t: `O juiz agiu incorretamente. A desconsideração somente pode ser deliberada na sentença que encerra a fase cognitiva do processo sincrético.`,
        x: `O incidente é resolvido por <b>decisão interlocutória</b> (art. 136) e pode ocorrer em qualquer fase (art. 134).`, c: "idpj-procedimento" }
    ],
    correta: "d",
    comentario: {
      exp: `Atingir o patrimônio dos sócios por dívida da sociedade é medida excepcional, que depende dos pressupostos materiais (no direito civil, abuso da personalidade por desvio de finalidade ou confusão patrimonial — CC, art. 50). O CPC/2015 criou um procedimento para garantir o <b>contraditório prévio</b>: o incidente de desconsideração (IDPJ). Ele não pode ser instaurado de ofício; cabe em qualquer fase; suspende o processo; os sócios são citados para se defender em 15 dias; e termina por decisão interlocutória. No caso, o juiz pulou tudo isso. Além disso, a mera paralisação das atividades, por si só, não demonstra os requisitos materiais.`,
      peg: `As alternativas “b”, “c” e “e” começam com a conclusão certa (“agiu incorretamente”) e erram na justificativa. Leia o motivo.`,
      dif: `Dispensa-se o incidente apenas quando a desconsideração é pedida já na petição inicial (art. 134, § 2º) — e mesmo assim o sócio é citado.`,
      dica: `IDPJ: pedido + incidente + citação do sócio + decisão interlocutória. Nunca de ofício.`
    },
    refs: ["cpc-133", "cpc-134", "cpc-135", "cpc-136"]
  });

  add({
    id: "A17", numero: 17, tema: "Intervenção de terceiros", subtema: "Panorama das modalidades", assunto: "Classificação: provocada/espontânea e ação/inserção",
    dificuldade: 3, natureza: "conceitual",
    origem: { pagina: "7/8" },
    similares: ["B10"],
    enunciado: `Considerando seus estudos sobre intervenção de terceiros, interprete e complete o quadro abaixo. Em seguida, marque a alternativa que indica a sequência que completa corretamente o quadro:
<table class="tq"><thead><tr><th></th><th>P/E</th><th>A/I</th></tr></thead><tbody>
<tr><th>A</th><td>(1)</td><td>I</td></tr>
<tr><th>DL</th><td>P</td><td>(2)</td></tr>
<tr><th>CP</th><td>(3)</td><td>A/I (a depender da corrente)</td></tr>
<tr><th>IDPJ</th><td>(4)</td><td>(5)</td></tr>
<tr><th><em>AC</em></th><td>(6)</td><td>I</td></tr>
</tbody></table>`,
    legenda: `Legenda (não consta do enunciado; deduzida das demais questões da prova): A = assistência; DL = denunciação da lide; CP = chamamento ao processo; IDPJ = incidente de desconsideração da personalidade jurídica; AC = amicus curiae. P/E = provocada ou espontânea; A/I = por ação ou por inserção.`,
    alternativas: [
      { l: "a", t: `(1) <u>P</u>; (2) <u>A</u>; (3) <u>P</u>; (4) <u>E</u>; (5) <u>I</u>; (6) <u>P</u>.`,
        x: `Erra em (1): a assistência é, em regra, espontânea. Erra em (4): o IDPJ é provocado. Erra em (6): o amicus curiae pode ser provocado ou espontâneo.`, c: "espontanea-provocada" },
      { l: "b", t: `(1) <u>E</u>; (2) <u>A</u>; (3) <u>P</u>; (4) <u>P</u>; (5) <u>A ou I</u>; (6) <u>P</u>.`,
        x: `Erra em (5), que o gabarito classifica apenas como inserção, e em (6): o amicus curiae também pode intervir espontaneamente (art. 138). Além disso, falta o “em regra” no item (1).`, c: "espontanea-provocada" },
      { l: "c", t: `(1) <u>P (em regra)</u>; (2) <u>A</u>; (3) <u>E</u>; (4) <u>I</u>; (5) <u>I</u>; (6) <u>E</u>.`,
        x: `Inverte quase tudo: a assistência é espontânea em regra, o chamamento é provocado e o amicus curiae não é só espontâneo.`, c: "espontanea-provocada" },
      { l: "d", t: `(1) <u>E (em regra)</u>; (2) <u>I</u>; (3) <u>P</u>; (4) <u>E</u>; (5) <u>I</u>; (6) <u>P ou E</u>.`,
        x: `Erra em (2): a denunciação é intervenção por <b>ação</b> (ação regressiva). Erra em (4): o IDPJ é provocado, não espontâneo.`, c: "acao-insercao" },
      { l: "e", t: `(1) <u>E (em regra)</u>; (2) <u>A</u>; (3) <u>P</u>; (4) <u>P</u>; (5) <u>I</u>; (6) <u>P ou E</u>.`,
        x: `Correta. (1) assistência: espontânea em regra; (2) denunciação: ação; (3) chamamento: provocado; (4) IDPJ: provocado; (5) IDPJ: inserção, segundo a classificação adotada na prova; (6) amicus curiae: provocado ou espontâneo.` },
      { l: "f", t: `(1) <u>E</u>; (2) <u>A</u>; (3) <u>P</u>; (4) <u>P</u>; (5) <u>I</u>; (6) <u>P ou E</u>.`,
        x: `Difere da correta só em (1): falta o “em regra”. Para a prova, a assistência é espontânea <b>em regra</b>, pois há hipóteses em que o terceiro é cientificado do processo para, querendo, assistir (por exemplo, os sublocatários — Lei 8.245/91, art. 59, § 2º).`, c: "generalizacao" },
      { l: "g", t: `(1) <u>E</u>; (2) <u>A (em regra)</u>; (3) <u>P</u>; (4) <u>P</u>; (5) <u>I</u>; (6) <u>P ou E</u>.`,
        x: `Coloca o “em regra” no lugar errado: a ressalva pertence ao item (1), não ao (2). A denunciação é sempre ação.`, c: "generalizacao" },
      { l: "h", t: `(1) <u>E (em regra)</u>; (2) <u>A</u>; (3) <u>P</u>; (4) <u>P</u>; (5) <u>I</u>; (6) <u>E</u>.`,
        x: `Difere da correta só em (6): o amicus curiae também pode ser <b>provocado</b> — o juiz pode solicitar sua participação de ofício ou a requerimento das partes (art. 138).`, c: "amicus-natureza" }
    ],
    correta: "e",
    comentario: {
      exp: `O quadro cruza dois critérios de classificação. <b>Iniciativa</b>: espontânea (o terceiro pede para entrar) ou provocada (alguém o traz). <b>Modo</b>: por ação (a intervenção veicula uma demanda nova) ou por inserção (o terceiro entra em relação processual já existente). Linha a linha: assistência — espontânea em regra, por inserção; denunciação — provocada, por ação (é a demanda regressiva); chamamento — provocado pelo réu, com divergência sobre ser ação ou inserção (por isso o quadro já vem preenchido); IDPJ — provocado pela parte ou pelo MP; amicus curiae — pode ser solicitado (provocado) ou pedir para ingressar (espontâneo), por inserção.`,
      peg: `As alternativas “e”, “f”, “g” e “h” diferem por um detalhe cada uma. Compare item a item, começando pelos que você tem certeza, e elimine.`,
      dif: `O item (5) depende da doutrina adotada: parte dos autores trata o IDPJ como demanda incidental contra o sócio (o que apontaria para “ação”). O gabarito da prova adota <b>inserção</b>. Siga a classificação do professor na prova e registre a divergência.`,
      dica: `Só a denunciação é “ação” sem discussão. Só a assistência é “espontânea em regra”. Só o amicus curiae é “P ou E”.`
    },
    refs: ["cpc-119", "cpc-125", "cpc-130", "cpc-133", "cpc-138", "l8245-59"]
  });

  add({
    id: "A18", numero: 18, tema: "Intervenção de terceiros", subtema: "Desconsideração da personalidade jurídica", assunto: "Alcance do incidente e panorama das intervenções",
    dificuldade: 3, natureza: "conceitual",
    origem: { pagina: "7/8" },
    enunciado: `Marque a <b><u>CORRETA</u></b>:`,
    alternativas: [
      { l: "a", t: `O direito positivo brasileiro somente admite as seguintes modalidades de intervenção de terceiros: assistência, denunciação da lide, chamamento ao processo, intervenção decorrente da desconsideração da personalidade jurídica e intervenção do <em>amicus curiae</em>.`,
        x: `O rol da Parte Geral não é exaustivo: há outras modalidades, como a oposição (art. 682) e o recurso de terceiro prejudicado (art. 996). O “somente” invalida a frase.`, c: "generalizacao" },
      { l: "b", t: `Em todas as modalidades de intervenção de terceiros admitidas pelo direito positivo brasileiro, é imprescindível que o terceiro demonstre o interesse jurídico justificador da intervenção.`,
        x: `O amicus curiae não precisa de interesse jurídico (basta representatividade adequada e interesse institucional), e a intervenção anômala da Lei 9.469/97 dispensa expressamente a demonstração de interesse jurídico.`, c: "amicus-natureza" },
      { l: "c", t: `A doutrina é pacífica ao afirmar que a intervenção do <em>amicus curiae</em> não configura intervenção de terceiro.`,
        x: `Não há consenso doutrinário, e o CPC tomou partido: disciplina o amicus curiae no Título III, “Da Intervenção de Terceiros” (art. 138).`, c: "amicus-natureza" },
      { l: "d", t: `O Código de Processo Civil não regulou a desconsideração inversa.`,
        x: `Regulou: “Aplica-se o disposto neste Capítulo à hipótese de desconsideração inversa da personalidade jurídica” (art. 133, § 2º).`, c: "idpj-procedimento" },
      { l: "e", t: `Apesar do silêncio do Código de Processo Civil de 2015, o incidente de desconsideração da personalidade jurídica aplica-se também à desconsideração indireta e à desconsideração expansiva.`,
        x: `Correta. É o teor do Enunciado nº 11 da I Jornada de Direito Processual Civil do CJF: os arts. 133 a 137 aplicam-se às hipóteses de desconsideração indireta e expansiva.` }
    ],
    correta: "e",
    comentario: {
      exp: `O CPC menciona expressamente a desconsideração <b>direta</b> (atingir o sócio por dívida da sociedade) e a <b>inversa</b> (atingir a sociedade por dívida do sócio — art. 133, § 2º). A doutrina identifica ainda a <b>indireta</b> (alcançar a sociedade controladora por atos praticados por meio da controlada, em grupos econômicos) e a <b>expansiva</b> (alcançar o sócio oculto, que se esconde atrás de “laranjas”). O código silencia sobre essas duas, mas a mesma garantia de contraditório se aplica: é necessário o incidente.`,
      peg: `Alternativa “d”: quem só lembra do caput do art. 133 esquece o § 2º.`,
      dif: `Direta: sociedade → sócio. Inversa: sócio → sociedade. Indireta: controlada → controladora. Expansiva: sócio aparente → sócio oculto.`,
      dica: `Qualquer que seja a modalidade de desconsideração, o caminho processual é o mesmo: arts. 133 a 137.`
    },
    refs: ["cpc-133", "cjf-11", "cpc-138", "cpc-682", "cpc-996", "l9469-5"]
  });

  add({
    id: "A19", numero: 19, tema: "Intervenção de terceiros", subtema: "Amicus curiae", assunto: "Quem pode ser amicus curiae e natureza do interesse",
    dificuldade: 2, natureza: "conceitual",
    origem: { pagina: "7/8" },
    enunciado: `Marque a <b><u>CORRETA</u></b>:`,
    alternativas: [
      { l: "a", t: `O órgão público pode intervir como <em>amicus curiae</em>, desde que seja dotado de representatividade adequada.`,
        x: `Correta. O art. 138 admite “pessoa natural ou jurídica, <b>órgão</b> ou entidade especializada, com representatividade adequada”.` },
      { l: "b", t: `Ajuizada ação direta de inconstitucionalidade, qualquer pessoa natural ou jurídica, desde que dotada de representatividade adequada, pode intervir como <em>amicus curiae</em>.`,
        x: `Na ADI aplica-se a lei especial: a Lei nº 9.868/1999 (art. 7º, § 2º) admite a manifestação de “outros órgãos ou entidades” — não de pessoa natural.`, c: "amicus-natureza" },
      { l: "c", t: `A doutrina dominante defende que o <em>amicus curiae</em> é um auxiliar da justiça. Segundo essa mesma doutrina, não é cabível, porém, a arguição de impedimento ou suspeição do <em>amicus curiae</em>.`,
        x: `O CPC trata o amicus curiae como <b>terceiro interveniente</b> (Título III), não entre os auxiliares da justiça (art. 149). A frase ainda é incoerente: se ele fosse auxiliar da justiça, estaria sujeito a impedimento e suspeição (art. 148, II).`, c: "amicus-natureza" },
      { l: "d", t: `O <em>amicus curiae</em> pode ser titular de interesse jurídico ou institucional.`,
        x: `O interesse do amicus curiae é <b>institucional</b>. Quem tem interesse jurídico próprio no resultado intervém como assistente (art. 119).`, c: "amicus-natureza" },
      { l: "e", t: `O juiz não pode provocar de ofício a intervenção do <em>amicus curiae</em>.`,
        x: `Pode: o art. 138 autoriza o juiz ou relator a solicitar a participação “de ofício ou a requerimento das partes ou de quem pretenda manifestar-se”.`, c: "amicus-natureza" }
    ],
    correta: "a",
    comentario: {
      exp: `Questão de leitura atenta do art. 138. <b>Quem pode ser</b>: pessoa natural ou jurídica, órgão ou entidade especializada. <b>Requisito subjetivo</b>: representatividade adequada. <b>Iniciativa</b>: de ofício, a pedido das partes ou do próprio interessado. <b>Interesse</b>: institucional. Para o controle concentrado no STF há regra especial e mais restrita (Lei 9.868/99).`,
      peg: `Alternativa “b”: generaliza a regra do CPC para a ADI, que tem lei própria. Lei especial prevalece.`,
      dif: `<b>Assistente</b>: interesse jurídico, ajuda uma parte. <b>Amicus curiae</b>: interesse institucional, ajuda o juízo a decidir melhor.`,
      dica: `“Órgão” está no texto do art. 138 — até entes sem personalidade jurídica podem ser amici.`
    },
    refs: ["cpc-138", "l9868-7", "cpc-148", "cpc-149", "cpc-119"]
  });

  add({
    id: "A20", numero: 20, tema: "Intervenção de terceiros", subtema: "Desconsideração da personalidade jurídica", assunto: "Momento, competência e comunicação dos atos",
    dificuldade: 3, natureza: "literal",
    origem: { pagina: "8/8" },
    obsTranscricao: `Na foto da página 8/8, o número da questão e as letras “a”, “b” e “c” estão parcialmente cortados na margem esquerda e a imagem está levemente desfocada; o texto das alternativas é legível.`,
    enunciado: `Marque a <b><u>CORRETA</u></b>:`,
    alternativas: [
      { l: "a", t: `Se a intervenção do <em>amicus curiae</em> for requerida por uma das partes, uma vez deferida pelo juiz, proceder-se-á à respectiva citação.`,
        x: `O amicus curiae é <b>intimado</b>, não citado: manifesta-se “no prazo de 15 (quinze) dias de sua intimação” (art. 138). Ele não é réu de demanda alguma.`, c: "citacao-intimacao" },
      { l: "b", t: `Se o juízo de admissibilidade do incidente de desconsideração da personalidade jurídica for positivo, o juiz ordenará a intimação do terceiro. Se a decisão final do incidente determinar a desconsideração, o juiz ordenará a citação do terceiro, que, a partir deste instante, passará a integrar definitivamente a relação processual.`,
        x: `A ordem está trocada. Instaurado o incidente, o sócio ou a pessoa jurídica é desde logo <b>citado</b> para se manifestar e requerer provas em 15 dias (art. 135). Não há “intimação primeiro, citação depois”.`, c: "citacao-intimacao" },
      { l: "c", t: `A desconsideração da personalidade jurídica pode ocorrer no módulo cognitivo ou no módulo executivo. Além disso, a desconsideração deve ser requerida perante o órgão competente para o processo, que pode ser, conforme as circunstâncias, um órgão de primeira instância ou um tribunal.`,
        x: `Correta. O incidente cabe em todas as fases do conhecimento, no cumprimento de sentença e na execução (art. 134) e pode ser instaurado originariamente no tribunal, caso em que o relator decide (art. 932, VI), cabendo agravo interno (art. 136, parágrafo único).` },
      { l: "d", t: `Em qualquer das hipóteses de chamamento ao processo, o chamado que paga a dívida sub-roga-se nos direitos do credor, podendo exigir do chamante, por meio de processo próprio, o reembolso total ou parcial.`,
        x: `Falsa por dois motivos. Não vale para “qualquer hipótese”: quando o fiador chama o afiançado (art. 130, I), o chamado é o devedor principal e nada pode cobrar do fiador. E o reembolso não exige processo próprio: a sentença vale como título executivo (art. 132).`, c: "denunciacao-chamamento" },
      { l: "e", t: `Em qualquer das hipóteses de chamamento ao processo, o chamado que paga a dívida sub-roga-se nos direitos do credor, podendo exigir do chamante, no mesmo processo, o reembolso total ou parcial.`,
        x: `Corrige o “no mesmo processo”, mas mantém o erro de “em qualquer das hipóteses”: o devedor principal chamado pelo fiador (art. 130, I) não tem reembolso a exigir do chamante.`, c: "generalizacao" }
    ],
    correta: "c",
    comentario: {
      exp: `A questão mistura três institutos. (1) <b>Amicus curiae</b>: é intimado. (2) <b>IDPJ</b>: cabe em qualquer fase e em qualquer grau; o sócio é citado logo após a instauração; se instaurado no tribunal, decide o relator. (3) <b>Chamamento ao processo</b>: a sentença de procedência serve de título executivo para quem pagar a dívida cobrar dos demais — por inteiro do devedor principal, ou a quota de cada codevedor (art. 132) —, no mesmo processo; mas isso só beneficia quem tem direito de reembolso.`,
      peg: `“d” e “e” são gêmeas e diferem apenas em “processo próprio” × “mesmo processo”. A banca quer que você escolha entre elas e não perceba que ambas falham por causa de “em qualquer das hipóteses”.`,
      dif: `<b>Citação</b>: chama alguém para integrar a relação processual como parte (sócio no IDPJ, denunciado, chamado). <b>Intimação</b>: dá ciência de atos (amicus curiae).`,
      dica: `Duas alternativas quase iguais? Verifique se o erro não está no trecho que elas têm em comum.`
    },
    refs: ["cpc-134", "cpc-135", "cpc-136", "cpc-932-vi", "cpc-138", "cpc-130", "cpc-132"]
  });
})();
