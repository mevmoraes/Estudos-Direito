# Plano de Estudos TRT — v2

> Definições confirmadas: **cargo-alvo = Analista Judiciária E Técnico
> Administrativa em paralelo**; **10–20h/semana** (ciclo calibrado em ~15h);
> **escopo ampliado**: além de ES/MG/DF (2027), monitorar TRTs com edital em
> 2026 para treinar em prova real e, se surgir boa oportunidade, antecipar a
> aprovação. Mapa de 2026 em `../levantamento/04-editais-2026.md`.

## Lógica geral

Dois horizontes ao mesmo tempo:
- **Curto prazo (2026):** um edital de outro TRT como *prova real de treino* — e
  chance de aprovação antecipada. Mesmo núcleo comum, sem custo extra de estudo.
- **Alvo (2027):** ES/MG/DF, quando seus editais saírem (validade até 2027).

Como o núcleo é ~85% comum a todos os TRTs e aos dois cargos, o foco é
**construir base profunda no núcleo comum** agora e só ajustar o *formato da
banca* e o conteúdo específico quando cada edital estiver definido.

### Dois cargos em paralelo — o que compartilham e onde divergem
- **Compartilham (~80%):** Português, Direito Constitucional, Administrativo,
  Direito do Trabalho, Processo do Trabalho, Informática, Raciocínio Lógico,
  Ética. Estudar uma vez serve para os dois.
- **Extra do Analista:** aprofundamento em Processo do Trabalho, Processo Civil,
  Direito Civil e a **discursiva** (peça/dissertação).
- **Extra do Técnico:** Noções de Administração Pública, Arquivologia e
  legislação institucional; menos profundidade em Direito material.
- **Estratégia:** estudar o núcleo mirando a profundidade do Analista (o teto);
  o Técnico vira "subconjunto" já coberto. Decidir o alvo final quando sair edital.

Prioridade = (peso na prova) × (recorrência entre as 3 bancas). Direito do
Trabalho e Processo do Trabalho são o coração do TRT; Português é o maior peso
isolado nos conhecimentos básicos.

## Matriz de prioridade

| Disciplina | Prioridade | Por quê |
|---|---|---|
| Língua Portuguesa | 🔴 Máxima | Maior peso básico em todas as bancas |
| Direito do Trabalho | 🔴 Máxima | Núcleo do TRT, peso alto nos específicos |
| Direito Processual do Trabalho | 🔴 Máxima | Núcleo do TRT |
| Direito Constitucional | 🟠 Alta | Recorrente, base para as demais |
| Direito Administrativo | 🟠 Alta | Recorrente em todos |
| Direito Processual Civil | 🟡 Média | Subsidiário ao processual do trabalho |
| Direito Civil | 🟡 Média | Base para relações de trabalho |
| Ética / Direitos Humanos / Governança | 🟢 Apoio | Varia por regional; alto custo-benefício (pouco conteúdo) |
| Informática / Raciocínio Lógico | 🟢 Apoio | Básicos, pontos "fáceis" |
| Redação / Discursiva | 🟠 Alta | Elimina; treino contínuo |

## Fases

### Fase 0 — Diagnóstico e base (semanas 1–2)
- Definir cargo-alvo e horas reais.
- Montar ambiente de estudo + a frota de agentes (ver `/agentes`).
- Nivelamento: simulado diagnóstico de Português e Constitucional para achar lacunas.

### Fase 1 — Núcleo comum (semanas 3–16)
Rodízio semanal cobrindo Português + Constitucional + Administrativo + início de
Direito do Trabalho. Teoria → questões → revisão espaçada.

### Fase 2 — Aprofundamento trabalhista (semanas 17–28)
Direito do Trabalho e Processo do Trabalho a fundo (CLT, súmulas/OJs do TST,
jurisprudência da reforma trabalhista) + Processo Civil subsidiário.

### Fase 3 — Consolidação e simulados (semana 29+ / contínuo)
Simulados semanais completos, revisão espaçada de tudo, treino de discursiva.
**Quando um edital for publicado:** trocar para o formato exato da banca
(certo/errado se Cebraspe/DF; letra de lei se FCC/ES) e o conteúdo específico do
edital.

## Ciclo semanal padrão (~15h)

| Dia | Foco | Ferramenta (agente) |
|---|---|---|
| Seg | Teoria disciplina A (2h) | — |
| Ter | Questões disciplina A + correção (2h) | Corretor & Explicador (Haiku) |
| Qua | Teoria disciplina B (2h) | — |
| Qui | Questões disciplina B + correção (2h) | Corretor & Explicador (Haiku) |
| Sex | Simulado misto (1,5h) | Gerador de Simulados (Sonnet) |
| Sáb | Revisão espaçada + flashcards dos erros (2h) | Flashcards (Haiku) |
| Dom | Discursiva/redação OU descanso (1,5h) | Corretor de Discursiva (Opus/Sonnet) |

> Revisão espaçada: revisar cada erro em 1, 7, 15 e 30 dias.

## Métricas de acompanhamento
- % de acerto por disciplina (meta: subir para ≥75% antes do edital).
- Nº de flashcards em revisão / dominados.
- Simulados completos feitos e nota.

## Decisões confirmadas (v2)
1. **Cargo-alvo**: Analista Judiciária + Técnico Administrativa em paralelo (estudar mirando o teto do Analista). ✅
2. **Horas/semana**: 10–20h (ciclo em ~15h). ✅
3. **Escopo**: ES/MG/DF (2027) + monitorar TRTs de 2026 para treino/antecipação. ✅

## Próximos passos
- Mapear editais de TRT abertos/previstos em 2026 (agente rodando → `../levantamento/04-editais-2026.md`).
- Extrair conteúdo programático oficial via Qconcursos (não bloqueia) para pesos exatos por disciplina.
- Escolher a disciplina de partida e gerar o 1º simulado diagnóstico (agente Sonnet).
