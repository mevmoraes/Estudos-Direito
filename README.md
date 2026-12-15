# Estudos-Direito

Plataforma de estudos com banco de questões, gabarito comentado, diagnóstico de aprendizagem e revisão inteligente,
construída a partir das provas guardadas neste repositório.

- **Acesso:** `https://mevmoraes.github.io/Estudos-Direito/` (depois de ativar o GitHub Pages — ver abaixo)
- **Tecnologia:** site estático (HTML, CSS e JavaScript puros, sem dependências, sem servidor), no mesmo modelo do projeto `Monitoria`.
- **Histórico do estudante:** salvo apenas no navegador dele (IndexedDB, com cópia em localStorage). Nada é gravado no GitHub. Há exportação e importação em JSON/CSV na tela **Dados**.

## Estrutura

| Caminho | O que é |
|---|---|
| `index.html` | Página única da plataforma |
| `assets/app.js`, `assets/estilo.css` | Aplicação e identidade visual |
| `dados/` | Banco de questões, comentários e referências legais |
| `PROVA 16-12/` | Arquivos originais (PDF e fotos das provas) |
| `ATUALIZAR-BANCO.md` | Como incluir novas questões e provas |

## Publicação (GitHub Pages)

1. Fazer o merge deste trabalho no ramo `main`.
2. No GitHub: **Settings › Pages › Build and deployment › Source: Deploy from a branch › Branch: `main` / `(root)` › Save**.
3. Aguardar 1 a 2 minutos. O endereço será `https://mevmoraes.github.io/Estudos-Direito/`.

Observação: em contas gratuitas, o GitHub Pages só funciona em repositórios **públicos**.
Tornar o repositório público expõe também os arquivos originais das provas.

## Conteúdo atual do banco (versão 2026-12-15)

- 13 arquivos analisados; 34 questões identificadas em 3 provas.
- 25 questões disponíveis para resolver (20 com gabarito validado + 5 sem gabarito oficial, com resposta fundamentada e sinalizada).
- 5 pendentes de validação e 4 incompletas nas fotos, disponíveis apenas para consulta.

O relatório completo fica na própria plataforma, em **Dados › Relatório de cobertura do banco**.
