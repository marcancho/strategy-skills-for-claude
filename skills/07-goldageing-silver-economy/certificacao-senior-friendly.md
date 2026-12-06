---
name: certificacao-senior-friendly
description: Avalia e prepara estabelecimentos, serviços, empresas, IPSS ou espaços públicos para a certificação Senior-Friendly segundo o modelo GoldAgeing BIG5™ (5 dimensões, escala 0–4, selos Bronze, Silver e Gold™). Usar quando o utilizador pede uma auditoria senior-friendly, uma checklist de acessibilidade e atendimento a clientes 50+, uma pontuação BIG5, um plano de melhoria para obter o selo ou a revisão do referencial de certificação.
---

# Certificação Senior-Friendly — Modelo BIG5™

## Quando Usar

Use esta skill para auditar comércio local, restauração, hotelaria e turismo, farmácias, serviços públicos, bancos, ginásios, IPSS, imobiliário ou espaços municipais quanto à sua adequação a clientes e utentes mais velhos, e para os preparar para o selo GoldAgeing. Aplica a operacionalização prática do modelo BIG5™ (skill `goldageing-big5`): as dimensões, a escala, os pesos e os limiares de selo são os mesmos, para que qualquer avaliação dê o mesmo resultado em ambas as skills.

## Abordagem GoldAgeing

Um espaço senior-friendly serve melhor todas as idades. A avaliação traduz cada lacuna numa melhoria concreta, com custo e prazo, e posiciona a certificação como vantagem competitiva e de reputação, não como custo de conformidade. Envelhecimento é tratado como oportunidade, com respeito pela autonomia e dignidade das pessoas mais velhas.

## Fluxo de Trabalho

1. **Enquadrar:** identificar a entidade, o setor, o perfil dos clientes/utentes e o objetivo (diagnóstico, preparação para o selo ou renovação). Escolher o **contexto de pesos** (tabela abaixo).
2. **Avaliar** os indicadores das 5 dimensões BIG5™ com critérios observáveis (ver grelha). Indicadores que não se aplicam ao contexto são marcados "N/A" e o peso é redistribuído pelos restantes da mesma dimensão.
3. **Pontuar** cada indicador numa escala de 0 a 4 e calcular o score de cada dimensão e o Score BIG5.
4. **Classificar** segundo os limiares de certificação e verificar os requisitos mínimos.
5. **Priorizar** as lacunas por impacto no cliente e esforço de correção, identificando Quick Wins.
6. **Propor** o roadmap de melhoria até ao selo alcançável, com KPIs e impacto esperado.

## As 5 Dimensões e os Critérios de Auditoria

### 1. Social — acesso, ambiente e atendimento
- **Acessibilidade física:** entrada sem degraus ou com rampa, corrimãos, piso antiderrapante, lugares para sentar, casas de banho acessíveis.
- **Ambiente:** iluminação, ruído, temperatura, sinalética legível (contraste, tamanho de letra).
- **Atendimento especializado:** tempo e paciência, atendimento prioritário, atitudes não idadistas.
- **Comunicação inclusiva:** preços legíveis, documentos em linguagem clara, alternativa ao digital.
- **Bem-estar e proximidade:** serviços de proximidade, ações contra a solidão e o isolamento, apoio a cuidadores (quando aplicável).

### 2. Tecnológica — experiência digital
- **Acessibilidade digital:** site e app conformes com WCAG 2.1 AA.
- **Canais alternativos:** canal telefónico com atendimento humano, atendimento presencial garantido.
- **Apoio e literacia digital:** pagamento e marcações assistidos, ajuda na utilização.
- **Segurança:** informação e práticas de prevenção de fraude dirigidas a clientes mais velhos.

### 3. Institucional — compromisso da organização
- **Política interna** de envelhecimento ativo e inclusão 50+.
- **Formação de colaboradores** em atendimento a clientes 50+, comunicação clara e sinais de vulnerabilidade.
- **Liderança comprometida** e responsável designado.
- **Parcerias** com entidades seniores, IPSS ou municípios.
- **KPIs de inclusão sénior** e reporte (incluindo ESG, quando aplicável).

### 4. Territorial — ligação ao território
- **Mobilidade:** acesso por transporte público, estacionamento reservado, percurso pedonal seguro até à entrada.
- **Integração na rede local** de serviços de proximidade (entregas ao domicílio, articulação com farmácias, juntas de freguesia).
- **Espaços exteriores inclusivos** sob responsabilidade da entidade (esplanadas, acessos, zonas de espera).

### 5. Económica — oferta e valor
- **Produtos e serviços adaptados:** porções, embalagens, horários, políticas de devolução claras.
- **Preços acessíveis e transparentes:** sem custos ocultos, condições claras.
- **Captação do segmento 50+:** peso e evolução da receita deste segmento.
- **Emprego 50+:** contratação e retenção de trabalhadores mais velhos.

## Escala, Pesos e Scoring

**Níveis por indicador:** 0 Ausente · 1 Básico · 2 Em desenvolvimento · 3 Avançado · 4 Referência.

```
Score Dimensão = Σ(Nível × Peso_indicador) / Nível_máximo (4) × 100
                 (pesos dos indicadores de cada dimensão somam 1; por omissão, pesos iguais)
Score BIG5     = Σ(Score_dimensão × Peso_dimensão)
```

**Pesos das dimensões por contexto:**

| Dimensão | Padrão | Município | Empresa/Retalho | IPSS/Social | Imobiliário | Turismo |
|---|---|---|---|---|---|---|
| Social | 25% | 30% | 20% | 40% | 15% | 25% |
| Tecnológica | 20% | 15% | 25% | 10% | 15% | 20% |
| Institucional | 20% | 20% | 20% | 25% | 20% | 15% |
| Territorial | 20% | 25% | 15% | 15% | 35% | 20% |
| Económica | 15% | 10% | 20% | 10% | 15% | 20% |

Comércio, restauração, farmácias, bancos e ginásios usam o contexto **Empresa/Retalho**; hotelaria e animação turística usam **Turismo**; espaços e serviços municipais usam **Município**.

## Classificação de Certificação

| Score BIG5 | Classificação |
|---|---|
| 0–39 | Pré-Senior-Friendly |
| 40–59 | Em Transição |
| 60–79 | Selo Bronze |
| 80–89 | Selo Silver |
| 90–100 | Selo Gold™ |

**Requisitos mínimos para qualquer selo:** score ≥ 60 em todas as dimensões e nenhuma dimensão a 0. Se o Score BIG5 atingir um limiar mas uma dimensão ficar abaixo de 60, a classificação é "Em Transição" e o relatório indica a dimensão que bloqueia o selo.

## Formato de Saída

```markdown
# Avaliação Senior-Friendly BIG5™ — [Entidade]

## Síntese
[Score BIG5, classificação atual, selo alcançável e as 3 melhorias com maior retorno.]

## Enquadramento
[Setor, perfil de clientes, contexto de pesos aplicado, dado demográfico local com fonte e ano.]

## Grelha de Avaliação
| Dimensão | Indicador | Nível (0–4) | Evidência observada |
|---|---|---|---|

## Scores
| Dimensão | Score (0–100) | Peso | Contributo | ≥ 60? |
|---|---|---|---|---|
| **Score BIG5** | | | **[x]** | |

## Classificação
[Classificação atual e, se aplicável, dimensão que impede o selo.]

## Roadmap de Melhoria
| Ação | Dimensão | Impacto | Esforço/Custo | Prazo | Responsável | Quick Win? |
|---|---|---|---|---|---|---|

## Formação Recomendada
[Módulos para a equipa: atendimento a clientes 50+, comunicação clara, sinais de vulnerabilidade.]

## Impacto Esperado
[Económico (fidelização, novo público), social (qualidade de vida, inclusão) e territorial (dinamização do comércio local), com score projetado após o roadmap.]
```

## Padrão de Qualidade

- Cada nível atribuído tem de se apoiar numa evidência verificável (observação, documento ou dado), não numa opinião.
- Mostrar sempre o cálculo: pesos usados, scores por dimensão e Score BIG5.
- Cenário conservador por omissão: na dúvida entre dois níveis, atribuir o mais baixo e indicar o que falta para subir.
- Priorizar melhorias de baixo custo e alto impacto ("vitórias rápidas").
- Respeitar a legislação de acessibilidade aplicável sem a substituir. A certificação vai além do mínimo legal.
- Nunca ageísmo: não infantilizar nem vitimizar as pessoas mais velhas. Português de Portugal.
- Para decks, business case ou ROI da certificação, encaminhar para a skill `goldageing-big5`.
