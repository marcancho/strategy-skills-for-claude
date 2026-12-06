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
| 2 | `certificacao-senior-friendly.zip` | Auditar e preparar negócios, serviços ou espaços públicos para o selo Senior-Friendly (modelo BIG5™) | Score BIG5 (0–4, 5 dimensões), selo Bronze/Silver/Gold™, roadmap de melhoria | "Prepara uma auditoria Senior-Friendly para uma farmácia de bairro." |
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

---

## H. Skills GoldAgeing já instaladas na conta (não estão neste repositório)

Estas 6 skills já estão ativas na sua conta Claude: não é preciso carregá-las.

| Skill | Para que serve | Usar quando |
|---|---|---|
| `goldageingconsultor` | Consultor sénior generalista (envelhecimento, Silver Economy, AgeTech, turismo sénior, políticas públicas) | Base de conhecimento técnico para qualquer pedido GoldAgeing |
| `goldageing-big5` | Sistema BIG5™: 5 dimensões (Social, Tecnológica, Institucional, Territorial, Económica), scoring 0–4, selos Bronze / Silver / Gold™, decks (7, 10 e 12 slides), business case, ROI, risco, Gantt 12 meses | Diagnóstico com pontuação, certificação, decks para câmaras/investidores |
| `goldageing-fundos-europeus` | Pesquisa de financiamento (Portugal 2030, COMPETE, PRR, Horizonte Europa, Interreg, Erasmus+, EEA Grants, etc.), elegibilidade, orçamento, cronograma | "Que apoios existem para X?", triagem de avisos |
| `goldageing-marketing` | Posts LinkedIn/Instagram, newsletter, blog SEO, press release, plano editorial, calendário de datas-chave | Conteúdos e comunicação institucional |
| `goldageing-vendas` | Qualificação de leads (BANT+), scripts de prospeção, propostas, pacotes e preços, objeções, pipeline | Prospeção e propostas comerciais |
| `goldageing-formacao` | Fichas de curso, planos de sessão, e-learning, avaliação Kirkpatrick, financiamento de formação (FSE+, IEFP) | Workshops, formações, capacitação |

### Sobreposições entre as skills da conta e as do repositório

| Tema | Skill da conta | Skill do repositório | Como usar em conjunto |
|---|---|---|---|
| Fundos europeus | `goldageing-fundos-europeus` (encontrar e avaliar o aviso) | `candidatura-fundos-europeus` (redigir a candidatura: lógica de intervenção, memória descritiva, indicadores) | Complementares: primeiro a da conta, depois a do repositório. Ambas proíbem inventar avisos, prazos ou montantes. |
| Certificação Senior-Friendly | `goldageing-big5` (modelo completo: decks, business case, ROI) | `certificacao-senior-friendly` (auditoria prática no terreno) | **Alinhadas.** A skill do repositório usa o mesmo modelo BIG5™ (5 dimensões, escala 0–4, pesos por contexto, selos Bronze ≥60 / Silver ≥80 / Gold™ ≥90) e dá a grelha de auditoria detalhada. |
| Business case, ROI e risco | `goldageing-big5` | `business-case-builder`, `risk-and-mitigation` | O BIG5 dá o formato GoldAgeing; as skills do repositório aprofundam a análise. |
| Propostas comerciais | `goldageing-vendas`, `goldageing-marketing` | — (e `proposal-builder` do Small Business) | Usar `goldageing-vendas`: tem os pacotes e preços GoldAgeing. |

---

## I. Plugin Small Business (Anthropic) — já instalado

O plugin **Small Business** (v1.35.3) está instalado e ativo, com 41 skills. Funciona sobretudo **ligado às suas ferramentas** (Gmail, Google Calendar, HubSpot, Canva, QuickBooks/Xero, Stripe, etc.): sem esses conectores, muitas skills ficam limitadas. Para começar, peça *"ajuda-me a configurar o Small Business"* (skill `smb-onboard`), ou descreva a necessidade e a `smb-router` indica a skill certa.

### Mais úteis para a GoldAgeing

| Skill | O que faz | Aplicação GoldAgeing |
|---|---|---|
| `grant-rfp-writer` | Encontra concursos/subvenções, decisão go/no-go, redige a candidatura | Concursos públicos e RFP de municípios (complementa as skills de fundos) |
| `proposal-builder` | Transforma notas, transcrições ou um caderno de encargos numa proposta orçamentada | Propostas a câmaras e empresas após reunião |
| `lead-finder` / `grow-pipeline` | Lista de prospects com perfil de cliente ideal e contactos | Identificar municípios, IPSS, hotéis, farmácias-alvo |
| `outreach-composer` / `speed-to-lead` | Sequências de contacto no seu estilo; resposta rápida a pedidos recebidos | Prospeção e follow-up |
| `crm-autopilot` / `lead-triage` / `call-list` | CRM sempre atualizado (HubSpot), priorização de leads, lista de chamadas do dia | Gestão do pipeline comercial |
| `social-content-engine` / `canva-creator` / `content-strategy` | Calendário editorial, grafismos Canva, legendas | LinkedIn e campanhas (em conjunto com `goldageing-marketing`) |
| `seo-ai-visibility` | Auditoria SEO e visibilidade em respostas de IA | Site goldageing |
| `review-reputation` | Agrega avaliações e comentários de clientes | Acompanhar reputação |
| `contract-review` | Revisão ligeira de NDA, contratos de prestação de serviços e de fornecedores | Contratos com clientes e parceiros |
| `inbox-manager` / `monday-brief` / `business-pulse` | Triagem do email, briefing semanal, retrato do negócio | Gestão diária da consultoria |
| `cash-flow-snapshot` / `invoice-chase` | Previsão de tesouraria a 30/60/90 dias, lembretes de faturas em atraso | Gestão financeira |
| `job-post-builder` / `hiring-screener` | Anúncio de vaga, guião de entrevista, triagem de candidaturas | Recrutar formadores e consultores |
| `build-agent` | Transforma uma tarefa repetida numa skill própria | Criar novas skills GoldAgeing |

### Pouco relevantes ou a usar com cautela

- **`tax-prep`, `tax-season-organizer`, `payroll-prep`, `plan-payroll`:** pensadas para impostos e salários dos EUA. Para Portugal, servem no máximo para organizar a informação para o contabilista.
- **`inventory-planner`, `restock`, `ticket-deflector`:** destinadas a comércio com stock e lojas online. Pouco aplicáveis a uma consultoria.
- **`ad-manager`:** só lê anúncios do TikTok de forma nativa; outras plataformas exigem uma ligação via Zapier.
