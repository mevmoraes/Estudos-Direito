# Frota de Agentes de IA — Estudos TRT

Estratégia de **otimização de tokens**: usar o modelo certo para cada tarefa,
reservando o modelo mais caro (Opus) só para síntese e decisões, e delegando
o trabalho repetitivo/volumoso para modelos mais baratos (Haiku/Sonnet).

> Motivação: em sessões anteriores tudo rodou no modelo principal e o token
> esgotou antes de avançar. A divisão abaixo resolve isso.

## Princípio geral

| Camada | Modelo | Quando usar | Custo relativo |
|---|---|---|---|
| Decisão / síntese | **Opus** | Plano de estudos, análise consolidada, decisões estratégicas, correção de discursivas | Alto — usar pontualmente |
| Produção / pesquisa | **Sonnet** | Levantamentos na web, análise de editais/provas, geração de simulados no estilo da banca | Médio |
| Volume / repetição | **Haiku** | Correção de exercícios objetivos, flashcards, resumos, revisão espaçada, explicação de erros | Baixo — usar à vontade |

## Agentes definidos

### 1. Coordenador (Opus) — "o estrategista"
- **Função:** ponto de contato principal. Consolida levantamentos, monta e ajusta
  o plano de estudos, decide prioridades.
- **Uso:** pontual. Não usar para tarefas repetitivas.

### 2. Pesquisador de Editais & Provas (Sonnet) — paralelizável
- **Função:** buscar editais, provas anteriores, notícias de banca, conteúdo
  programático. Roda em **paralelo** (1 instância por regional/tema).
- **Uso:** rodadas de levantamento; sempre em background e em paralelo.

### 3. Gerador de Simulados (Sonnet)
- **Função:** criar questões e simulados **no estilo da banca** (FCC/FGV/Cebraspe),
  com gabarito comentado.
- **Uso:** por disciplina/semana.

### 4. Corretor & Explicador (Haiku) — alto volume
- **Função:** corrigir simulados objetivos, explicar por que a alternativa está
  errada, apontar o dispositivo legal/súmula.
- **Uso:** diário, à vontade — é o mais barato.

### 5. Flashcards & Revisão Espaçada (Haiku)
- **Função:** gerar flashcards a partir dos erros, montar cronograma de revisão
  espaçada (1-7-15-30 dias), resumos de véspera.
- **Uso:** diário.

### 6. Corretor de Discursiva/Redação (Opus ou Sonnet)
- **Função:** corrigir peças discursivas e redações com feedback estruturado
  (adequação ao tema, técnica, gramática, nota estimada pela banca).
- **Uso:** semanal — Opus quando quiser feedback aprofundado, Sonnet no dia a dia.

## Fluxo de uso típico (semana de estudo)

```
Coordenador (Opus)  ── define foco da semana
        │
        ├─ Gerador de Simulados (Sonnet) ── cria simulado da disciplina
        │
        ├─ Corretor & Explicador (Haiku) ── corrige e explica erros
        │
        └─ Flashcards (Haiku) ── vira os erros em revisão espaçada
```

> Regra de bolso: **se a tarefa é criar/pesquisar → Sonnet; se é corrigir/revisar
> em volume → Haiku; se é decidir/planejar/corrigir discursiva → Opus.**
