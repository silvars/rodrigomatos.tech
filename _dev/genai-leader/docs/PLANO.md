# Plano: hub de estudo Generative AI Leader

**Objetivo:** publicar em `https://rodrigomatos.tech/certification/ai/google-genai-leader/` um hub de estudo independente para a certificação Google Cloud Generative AI Leader, com guia resumido, links para o learning path oficial e um simulado de 20 questões com feedback e classificação.

**Aceite:** Rodrigo Matos, 08/12/2026 ("aprovado" no chat).

**Decisões combinadas**
- Site estático, sem backend, sem cadastro, sem rastreamento. Progresso salvo só no navegador (localStorage).
- Simulado em inglês. Hub e guia em português.
- PDFs oficiais do Google não são hospedados: o site linka o learning path oficial.
- As 24 questões oficiais de exemplo ficam fora do simulado; o "Teste final" leva à página oficial do Google e é liberado depois de 3 simulados com média de 70% (com link discreto para pular).
- Banco de questões publicado só em forma codificada, com a resposta certa em hash. O JSON legível fica fora do repositório público.
- Feedback no erro explica por que a alternativa escolhida não serve, sem revelar a correta.
- Material independente, sem afiliação com o Google e sem logo do Google.
- Arquivos de desenvolvimento ficam em `_dev/` (pastas com `_` não são publicadas pelo Jekyll do GitHub Pages).

## Passos

| # | Passo | Arquivos | Como validar | Status | Commit |
|---|---|---|---|---|---|
| 1 | Plano e plano de testes | `_dev/genai-leader/docs/PLANO.md`, `PLANO_DE_TESTES.md` | Revisão do Rodrigo | Feito | ver log |
| 2 | Feedback por alternativa nas 126 questões do conjunto principal | fonte fora do repo (`bank_source.json`) | Toda questão tem 3 feedbacks e nenhum cita a resposta certa | Feito | fora do repo |
| 3 | Script que codifica o banco | `_dev/genai-leader/tools/encode-bank.mjs`, `certification/.../assets/bank.dat` | Arquivo gerado não contém texto legível nem letra da resposta | Feito | ver log |
| 4 | Hub (início e trilha) | `certification/ai/google-genai-leader/index.html`, `assets/hub.css`, `assets/progress.js` | Abre no desktop e no celular sem rolagem lateral | Feito | ver log |
| 5 | Guia em HTML + PDF | `guia/index.html`, `guia/*.pdf` | 4 domínios navegáveis, PDF baixa | Feito | ver log |
| 6 | Simulado | `simulado/index.html`, `assets/quiz.js` | 20 questões 6/7/4/3, feedback, resultado, desbloqueio | Feito | ver log |
| 7 | Atalho curto | `genai-leader/index.html` | `/genai-leader/` redireciona | Feito | ver log |
| 8 | Testes automatizados | `_dev/genai-leader/tests/*` | Todos passam; resultados no plano de testes | Feito | ver log |
| 9 | Entrega | branch `dev` | Rodrigo revisa e faz o merge para `main` | Push na dev feito; PR e merge com o Rodrigo | ver log |

## Fora do escopo
- Backend para validar respostas (proteção total do banco).
- Versão em inglês do hub e do guia.
