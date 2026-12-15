# Como atualizar o banco de questões

A plataforma é um site estático (HTML + CSS + JavaScript, sem servidor e sem dependências).
As questões ficam em arquivos de dados dentro da pasta `dados/`.

| Arquivo | Conteúdo |
|---|---|
| `dados/banco.js` | Estrutura-base: lista de provas (`fontes`), lista de arquivos do repositório (`arquivos`) e padrões de confusão (`confusoes`) |
| `dados/referencias.js` | Dispositivos legais citados nos comentários (texto, link oficial, se foi conferido) |
| `dados/prova-a.js` | Questões da Prova A (DIR 341, 12.12.2022) |
| `dados/prova-b-c.js` | Questões das Provas B e C (fotos parciais, sem gabarito) |

## Incluir uma nova prova

1. Coloque o PDF ou as fotos em uma pasta do repositório (ex.: `PROVA 2027-03/`).
2. Em `dados/banco.js`, acrescente a prova em `fontes` (uma letra nova, ex.: `D`) e cada arquivo em `arquivos`.
3. Crie `dados/prova-d.js` copiando o formato de `dados/prova-a.js`. Cada questão é um bloco `add({ ... })`.
4. Em `index.html`, acrescente a linha `<script src="dados/prova-d.js?v=1"></script>` antes de `assets/app.js`.
5. Atualize `versao` em `dados/banco.js` e troque `?v=1` por `?v=2` nas tags `<script>` e `<link>` do `index.html`
   (isso força o navegador do estudante a baixar a versão nova).
6. Faça o commit e envie para o ramo publicado (`main`). O site atualiza em 1 a 2 minutos.

O histórico do estudante **não é afetado**: ele fica no navegador e é ligado às questões pelo `id`.
Por isso, **nunca reutilize nem renomeie um `id` já publicado** (ex.: `A07`). Para retirar uma questão, mude o `status` em vez de apagar.

## Campos de uma questão

```js
add({
  id: "D01",                 // único e definitivo
  numero: 1,                 // número na prova original
  tema: "...", subtema: "...", assunto: "...",
  dificuldade: 2,            // 1 fácil, 2 média, 3 difícil (estimativa)
  natureza: "caso",          // "caso" | "conceitual" | "literal" (usado nas hipóteses de causa do erro)
  origem: { pagina: "2/8", duplicatas: ["outro-arquivo.jpg"] },
  enunciado: `Texto integral, sem alterações.`,
  alternativas: [
    { l: "a", t: `Texto integral da alternativa.`, x: `Por que está certa/errada.`, c: "ass-simples-litis" },
    // "c" (opcional) aponta para um padrão de confusão definido em banco.js
  ],
  correta: "c",
  comentario: { exp: `Explicação`, peg: `Pegadinha`, dif: `Conceitos a diferenciar`, dica: `Dica`, ex: `Exemplo`, rel: `Normas relacionadas` },
  refs: ["cpc-125", "cpc-129"]   // chaves de dados/referencias.js
});
```

### Situação da questão (`status`)

| status | Quando usar | Efeito |
|---|---|---|
| `validado` | Há gabarito no material e ele foi conferido | Pontua |
| `fundamentado` | Não há gabarito, mas a resposta decorre de lei/doutrina conferida | Pontua, com aviso visível |
| `pendente` | Não há segurança sobre a resposta | Só consulta; use `hipotese: "c"` em vez de `correta` e explique em `motivo` |
| `incompleta` | A foto não traz a questão inteira | Só consulta; explique em `motivo` |

Regras adotadas neste banco:

- **Não inventar gabarito.** Sem gabarito no material e sem fundamento seguro, a questão fica `pendente`.
- **Preservar a redação original**, inclusive erros de digitação da prova. Trechos reconstruídos de fotos ruins vão entre colchetes e são descritos em `obsTranscricao`.
- **Duplicatas não são descartadas**: registre em `origem.duplicatas` (mesma questão em outro arquivo) ou `similares` (questão parecida em outra prova).
- Se o gabarito divergir da lei vigente, mantenha o gabarito original e explique a divergência no comentário.

## Incluir uma referência legal

Em `dados/referencias.js`, acrescente uma entrada com `norma`, `disp` (artigo, parágrafo, inciso), `texto` (trecho literal),
`url` (Planalto ou outro portal oficial) e `conferido: true` somente depois de comparar o texto com a fonte oficial.
Referências com `conferido: false` aparecem no relatório de cobertura como pendentes.

## Conferir antes de publicar

Abra o site, vá em **Dados › Relatório de cobertura** e verifique: total de questões, questões sem comentário,
sem referência, pendentes e incompletas. Para testar localmente:

```bash
python3 -m http.server 8000
```

e abra `http://localhost:8000`.
