# Skills Prontas a Usar — Catálogo GoldAgeing

27 skills empacotadas e prontas a carregar no Claude. Cada uma tem a sua pasta em `prontas-a-usar/<nome>/SKILL.md` e um ficheiro `prontas-a-usar/<nome>.zip` para carregar diretamente.

## Como instalar (2 minutos)

1. Abrir a pasta `prontas-a-usar/` e escolher o `.zip` da skill.
2. No Claude: **Definições → Capacidades → Skills → Carregar skill** e selecionar o `.zip`.
3. Testar com um dos prompts de exemplo abaixo.

Para regenerar os pacotes depois de editar uma skill: `./scripts/empacotar-skills.sh`

---

## A. GoldAgeing — Silver Economy (português) · prioridade

| # | Skill (pacote) | Para que serve | Resultado | Prompt de teste |
|---|---|---|---|---|
| 1 | `diagnostico-territorial-envelhecimento.zip` | Retrato demográfico, social, económico e territorial do envelhecimento num município ou região | Indicadores, leitura pelos 8 domínios da OMS, atores, oportunidades | "Faz o diagnóstico territorial do envelhecimento no concelho de Santarém." |
| 2 | `certificacao-senior-friendly.zip` | Auditar e preparar negócios, serviços ou espaços públicos para o selo Senior-Friendly | Grelha de avaliação, checklist 50+, plano de melhoria | "Prepara uma auditoria Senior-Friendly para uma farmácia de bairro." |
| 3 | `plano-municipal-envelhecimento-ativo.zip` | Plano municipal/intermunicipal de envelhecimento ativo e saudável | Eixos, medidas, cronograma, orçamento indicativo, governação, KPIs | "Desenha um plano municipal de envelhecimento ativo para 2027–2030." |
| 4 | `modelo-negocio-silver-economy.zip` | Proposta de valor e modelo de negócio para o mercado 50+ | Segmentos 50+, proposta de valor, plano de validação, pitch | "Valida esta ideia de turismo sénior no Ribatejo." |
| 5 | `candidatura-fundos-europeus.zip` | Estruturar e redigir candidaturas a fundos nacionais e europeus | Enquadramento no aviso, lógica de intervenção, memória descritiva, indicadores | "Estrutura uma candidatura para um projeto intergeracional de inclusão digital." |
| 6 | `programa-combate-solidao.zip` | Programas de prevenção e combate à solidão e isolamento | Modelo de sinalização, respostas comunitárias, parcerias, avaliação de impacto | "Desenha um programa de combate à solidão para três freguesias rurais." |

## B. Diagnóstico e Enquadramento

| # | Skill (pacote) | Para que serve | Resultado |
|---|---|---|---|
| 7 | `situation-assessment.zip` | Base factual sobre um negócio, mercado ou função | Fact base, leitura de momentum, lista de questões |
| 8 | `growth-barriers.zip` | Identificar a verdadeira restrição ao crescimento | Diagnóstico de causas-raiz e plano de evidência |
| 9 | `assumption-audit.zip` | Testar os pressupostos de uma estratégia | Registo de pressupostos e plano de testes |

## C. Mercado e Inteligência Competitiva

| # | Skill (pacote) | Para que serve | Resultado |
|---|---|---|---|
| 10 | `market-mapping.zip` | Dimensionar e segmentar mercados (TAM/SAM/SOM) | Mapa de mercado e opções *where-to-play* |
| 11 | `competitive-intel.zip` | Antecipar movimentos da concorrência | Mapa de movimentos e plano de resposta |
| 12 | `customer-segmentation.zip` | Segmentos de clientes MECE | Segmentos e prioridades |
| 13 | `profit-pool-analysis.zip` | Onde se cria e captura valor | Mapa de *profit pools* e implicações |

## D. Escolha Estratégica e Economia

| # | Skill (pacote) | Para que serve | Resultado |
|---|---|---|---|
| 14 | `strategic-options.zip` | Gerar e comparar opções estratégicas | Opções, critérios, recomendação |
| 15 | `pricing-strategy.zip` | Preço, descontos e monetização | Diagnóstico de pricing e plano de ação |
| 16 | `business-case-builder.zip` | Business case com ROI, payback, VAL | Business case e lógica de decisão |
| 17 | `portfolio-review.zip` | Alocar recursos entre apostas | Diagnóstico de portfólio e escolhas |

## E. Modelo Operacional e Execução

| # | Skill (pacote) | Para que serve | Resultado |
|---|---|---|---|
| 18 | `operating-model-design.zip` | Traduzir estratégia em capacidades, papéis e governação | Capacidades, direitos de decisão, governação |
| 19 | `initiative-prioritizer.zip` | Priorizar iniciativas | Roadmap priorizado e *kill list* |
| 20 | `transformation-roadmap.zip` | Plano de implementação faseado | Fases, marcos, responsáveis, riscos |

## F. Risco, Desempenho e Valor

| # | Skill (pacote) | Para que serve | Resultado |
|---|---|---|---|
| 21 | `war-gaming.zip` | Testar a estratégia contra cenários adversos | Stress test e movimentos de resposta |
| 22 | `risk-and-mitigation.zip` | Registo de riscos estratégicos | Riscos, mitigação, contingências |
| 23 | `kpi-architect.zip` | Sistema de KPIs (leading/lagging) | KPIs ligados a decisões |
| 24 | `value-realization.zip` | Acompanhar benefícios após o lançamento | Registo de valor e modelo de governação |

## G. Alinhamento e Comunicação Executiva

| # | Skill (pacote) | Para que serve | Resultado |
|---|---|---|---|
| 25 | `stakeholder-alignment.zip` | Mapear stakeholders e preparar aprovação | Mapa de stakeholders e plano de envolvimento |
| 26 | `narrative-builder.zip` | Narrativa executiva (Pirâmide, SCQA) | Storyline e preparação de perguntas difíceis |
| 27 | `decision-memo.zip` | Memorando de decisão para a liderança | Memo com recomendação, opções e próximos passos |

> As skills B–G estão escritas em inglês, mas respondem em português se o pedido for feito em português.

---

## Kits recomendados por tipo de trabalho GoldAgeing

| Trabalho | Skills a combinar (por ordem) |
|---|---|
| **Proposta a um município** | 1 Diagnóstico territorial → 3 Plano municipal → 23 KPIs → 25 Alinhamento de stakeholders |
| **Candidatura a fundos europeus** | 1 Diagnóstico territorial → 6 Combate à solidão (ou outro projeto) → 5 Candidatura → 22 Riscos |
| **Certificação de comércio/serviços** | 2 Certificação Senior-Friendly → 19 Priorização de melhorias → 24 Realização de valor |
| **Novo negócio Silver Economy** | 10 Market mapping → 12 Segmentação → 4 Modelo de negócio → 16 Business case → 27 Decision memo |
| **Apresentação a decisores/investidores** | 26 Narrative builder → 27 Decision memo |
