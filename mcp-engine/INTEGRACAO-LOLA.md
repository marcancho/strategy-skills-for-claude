# Integração com a LOLA e os 22 trabalhadores virtuais

Estado: **preparada, não ativada**. A lista nominal dos 22 trabalhadores virtuais e a definição técnica
da LOLA não estão neste repositório; a matriz abaixo usa perfis funcionais e deve ser completada com os
nomes reais.

## Arquitetura

```
Pedido do utilizador
   └─> LOLA (orquestradora: classifica o pedido e encaminha)
         ├─> Trabalhador virtual (perfil X) ──> ferramentas MCP permitidas ao perfil
         └─> Fila de aprovação humana  <── qualquer ação de escrita, envio, submissão ou despesa
```

- A LOLA não executa ações externas diretamente: encaminha e consolida.
- Cada trabalhador recebe só as ferramentas do seu perfil (princípio do menor privilégio).
- Composio: um `userId` por trabalhador (ex.: `goldageing-<perfil>`) para isolar as ligações OAuth.

## Perfis de permissão

| Perfil | Playwright | Firecrawl | Perplexity | Composio | Escrita externa |
|---|---|---|---|---|---|
| P1 Pesquisa (fundos, mercado, Silver Economy) | leitura | scrape, search, map | só com orçamento aprovado | — | não |
| P2 Prospeção (AgeTech, imobiliário) | leitura | scrape, search, map, crawl | só com orçamento aprovado | — | não |
| P3 Comercial / Selo Sénior Friendly | leitura | search | — | Gmail (rascunhos), HubSpot (leitura) | com aprovação |
| P4 Administrativo | — | — | — | Gmail, Sheets, Calendar | com aprovação |
| P5 Qualidade web / Private Office | completo (ambiente de teste) | — | — | — | não |
| P6 Comunicação / Marketing | leitura | search | — | redes sociais (rascunhos) | com aprovação |

## Matriz a completar (22 trabalhadores)

| # | Trabalhador virtual | Função | Perfil | Responsável humano pela aprovação |
|---|---|---|---|---|
| 1 | LOLA | Orquestração | — (encaminha) | Direção |
| 2–23 | *a indicar* | | P1–P6 | |

## Passos para ativar
1. Fornecer a lista dos 22 trabalhadores e respetivas funções.
2. Atribuir perfil e responsável de aprovação a cada um.
3. Criar as chaves (planos gratuitos) e guardá-las como segredos do ambiente.
4. Criar os `userId` Composio e ligar só as aplicações do perfil.
5. Executar `npm test` com as chaves e confirmar os testes reais.
6. Piloto de 2 semanas com 3 trabalhadores (P1, P3, P5) antes de alargar.

## KPIs do piloto
- Horas poupadas por semana em pesquisa e tarefas administrativas.
- Nº de avisos de financiamento identificados dentro do prazo.
- Nº de leads qualificados para o Selo Sénior Friendly.
- 0 ações externas executadas sem aprovação (indicador de conformidade).
- Custo mensal de APIs face ao orçamento aprovado.
