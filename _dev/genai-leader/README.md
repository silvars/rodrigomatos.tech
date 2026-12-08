# Desenvolvimento do hub Generative AI Leader

Arquivos aqui não são publicados (pastas com `_` são ignoradas pelo GitHub Pages).

- `docs/PLANO.md` e `docs/PLANO_DE_TESTES.md`: plano aprovado e resultados.
- `tools/encode-bank.mjs`: gera `certification/ai/google-genai-leader/assets/bank.dat` a partir do banco legível.
- `tests/run-tests.mjs`: testes Playwright.

## Atualizar as questões
O banco legível (`bank_source.json`) fica **fora deste repositório público**. Depois de editar:

```bash
node _dev/genai-leader/tools/encode-bank.mjs /caminho/bank_source.json certification/ai/google-genai-leader/assets/bank.dat
BANK_SOURCE=/caminho/bank_source.json node _dev/genai-leader/tests/run-tests.mjs
```

Cada questão do conjunto principal (`tier: core_pool`) precisa de `explanation` (mostrada no acerto) e `feedback` com uma frase para cada alternativa errada (mostrada no erro, sem revelar a correta).
