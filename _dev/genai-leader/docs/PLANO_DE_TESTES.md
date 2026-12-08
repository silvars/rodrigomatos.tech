# Plano de testes: hub de estudo Generative AI Leader

Testes automatizados em `_dev/genai-leader/tests/` com Playwright, contra um servidor local (`python3 -m http.server`) servindo a raiz do repositório.

## 1. Funcionais

| ID | Requisito | Caso | Resultado esperado |
|---|---|---|---|
| F1 | Simulado tem 20 questões nos pesos oficiais | Iniciar simulado | 20 questões: 6 do domínio 1, 7 do 2, 4 do 3, 3 do 4; sem repetição |
| F2 | Perguntas e alternativas embaralhadas | Iniciar dois simulados com sementes diferentes | Ordem diferente; a alternativa correta continua sendo aceita como correta |
| F3 | Feedback no acerto | Escolher a alternativa correta | Mostra "Correct" e a explicação |
| F4 | Feedback no erro sem revelar a correta | Escolher uma alternativa errada | Mostra "Not quite", o porquê da alternativa escolhida e a seção do guia; não destaca nenhuma outra alternativa |
| F5 | Nota e classificação | Responder 20 questões com acertos conhecidos | Nota = acertos/20; faixa: Ready ≥ 80%, Almost there 65–79%, Keep studying < 65%; acerto por domínio correto |
| F6 | Não repetir entre simulados | Fazer 3 simulados seguidos | Nenhuma questão repetida enquanto houver questões novas no domínio |
| F7 | Desbloqueio do teste final | 3 simulados com média ≥ 70% | Cartão do teste final muda de bloqueado para liberado no início |
| F8 | Atalho | Abrir `/genai-leader/` | Redireciona para `/certification/ai/google-genai-leader/` |
| F9 | Guia | Abrir o guia | 4 domínios navegáveis; link do PDF responde 200 |

## 2. Integridade do banco (golden set)

| ID | Caso | Resultado esperado |
|---|---|---|
| G1 | Decodificar `bank.dat` | 126 questões, mesma distribuição da fonte (36/40/29/21) |
| G2 | Para cada questão, a alternativa marcada como correta na fonte | Validação por hash aceita; as outras 3 recusam |
| G3 | `bank.dat` em texto puro | Não contém trechos legíveis das perguntas nem o campo `correct` |

## 3. Exceções e bordas

| ID | Caso | Resultado esperado |
|---|---|---|
| E1 | localStorage indisponível (modo privado, bloqueado) | Site funciona; só não guarda progresso |
| E2 | Banco não carrega | Mensagem de erro com botão de tentar de novo |
| E3 | Banco esgotado num domínio | Volta a sortear questões já vistas daquele domínio |
| E4 | Recarregar no meio do simulado | Simulado recomeça sem quebrar |

## 4. Layout

| ID | Caso | Resultado esperado |
|---|---|---|
| L1 | Celular 390 px: início, guia e simulado | Sem rolagem lateral |
| L2 | Desktop 1280 px | Layout em colunas, sem sobreposição |

## 5. Carga e estresse

Não se aplica: site estático servido pelo GitHub Pages, sem backend nem API própria. Não há ponto de quebra sob controle do projeto.

## 6. Segurança básica

| ID | Caso | Resultado esperado |
|---|---|---|
| S1 | Busca por credenciais no diff | Nenhuma chave, token ou senha |
| S2 | Fonte legível do banco | Não está no repositório público |

## Resultados

Execução em 08/12/2026, `node _dev/genai-leader/tests/run-tests.mjs`, Chromium (Playwright), servidor local.

| ID | Resultado | Observação |
|---|---|---|
| G1 | Passou | 126 questões, domínios 36/40/29/21 |
| G2 | Passou | Hash aceita só a alternativa correta nas 126 |
| G3 | Passou | `bank.dat` sem texto legível |
| F1 | Passou | 6/7/4/3, 20 questões distintas |
| F2 | Passou | Sementes diferentes mudam a ordem |
| F3 | Passou | Acerto mostra "Correct" e a explicação |
| F4 | Passou | Erro mostra "Not quite" e nenhuma alternativa é marcada como certa |
| F5 | Passou | 16/20 → 80% → "Ready for the exam" |
| F6 | Passou | 3 simulados → 60 questões distintas |
| F7 | Passou | Teste final liberado com média ≥ 70%; continua bloqueado com média 50% |
| F8 | Passou | `/genai-leader/` redireciona |
| F9 | Passou | Seções d1–d4; PDF responde 200 |
| E1 | Passou | Funciona com localStorage bloqueado |
| E2 | Passou | Erro de carga mostra mensagem e "Try again" |
| E3 | Passou | 8 simulados seguidos, sem repetir dentro do simulado |
| E4 | Não testado | Sem teste automatizado; o simulado fica só em memória, então recarregar volta ao início. Conferir manualmente antes do merge |
| L1 | Passou | 390 px sem rolagem lateral (início, guia, simulado, resultado) |
| L2 | Passou | 1280 px sem rolagem lateral |
| S1 | Passou | Nenhuma credencial no diff |
| S2 | Passou | Fonte legível fora do repositório |

Total automatizado: 18/18.
