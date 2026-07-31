# Banco de questões

Questões no estilo das bancas de TRT (FCC múltipla escolha · Cebraspe
certo/errado), com gabarito e comentário fundamentado em lei/súmula.

- `banco-questoes.json` — fonte das questões usadas no painel (`../painel/`).
- Temas cobertos (8 questões cada): Língua Portuguesa, Direito Constitucional,
  Direito Administrativo, Direito do Trabalho, Processo do Trabalho.

## Como ampliar
Novas questões seguem o mesmo schema:

```json
{
  "id": "tema-09",
  "tema": "Direito do Trabalho",
  "banca": "FCC",              // ou "Cebraspe"
  "tipo": "multipla",          // ou "certo_errado"
  "enunciado": "...",
  "alternativas": ["A) ...", "B) ...", "C) ...", "D) ...", "E) ..."],
  "gabarito": 2,                // índice 0-based da correta
  "comentario": "... (fundamento legal)"
}
```

Basta acrescentar os objetos ao array `QUESTIONS` em `painel/index.html` (e
espelhar aqui). Geração feita por agente Sonnet; **conferir sempre o gabarito**
com a lei/súmula citada, pois a legislação pode mudar.
