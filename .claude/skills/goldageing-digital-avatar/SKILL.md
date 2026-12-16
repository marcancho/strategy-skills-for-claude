---
name: goldageing-digital-avatar
description: Preparar e validar vídeos de avatares autorizados com LongCat-Video-Avatar 1.6 para a GoldAgeing, sem despesas nem publicação externa. Usar quando a GoldAgeing, a LOLA ou a equipa virtual pede um vídeo com avatar digital falante a partir de uma fotografia e de um áudio ou guião, ou um plano de produção para esse vídeo.
---

# GoldAgeing Digital Avatar Skill V1.0

## Missão

Preparar, gerar (quando houver capacidade gratuita confirmada) e validar vídeos de avatares digitais autorizados com LongCat-Video-Avatar 1.6, protegendo a imagem, a voz e os dados das pessoas representadas.

- **Coordenação:** LOLA.
- **Aplicação:** equipa virtual GoldAgeing.
- **Idioma padrão:** português europeu.

## Regras Invioláveis

- **Limite de custo: 0 EUR.** Não inserir cartão, não comprar créditos, não ativar serviços pagos nem períodos experimentais que exijam pagamento.
- **Sem capacidade gratuita confirmada, suspender** e entregar guião e plano de produção.
- **Nunca simular** um vídeo concluído nem declarar testes que não foram executados.
- **Nunca publicar nem enviar** o resultado sem aprovação humana explícita.
- **Não enviar dados pessoais** (fotografia, voz, nome) a serviços externos sem autorização.
- Identificar o conteúdo como sintético quando aplicável.

## Fluxo de Trabalho

### 1. Enquadrar e autorizar

Confirmar, antes de qualquer execução:

| Item | Confirmação necessária |
|---|---|
| Finalidade | Uso previsto e público-alvo |
| Guião | Texto final aprovado, em PT-PT |
| Duração | Duração total prevista |
| Formato | Proporção (9:16, 16:9, 1:1) e resolução |
| Consentimento de imagem | Autorização escrita da pessoa representada |
| Consentimento de voz | Autorização para uso da voz (gravada ou sintetizada) |
| Direitos de utilização | Canais, território, prazo e revogação |

Se faltar consentimento ou direitos, parar aqui.

### 2. Verificar viabilidade técnica e custo

1. Verificar a licença do modelo LongCat-Video-Avatar 1.6 na fonte oficial e se permite o uso pretendido.
2. Confirmar disponibilidade de GPU CUDA compatível com os requisitos oficiais da versão 1.6.
3. Confirmar armazenamento suficiente para pesos do modelo, entradas e saídas.
4. Calcular o custo total (computação, armazenamento, transferência). Tem de ser 0 EUR.
5. Se qualquer verificação falhar ou não puder ser confirmada, suspender e passar ao passo 6 (plano de produção).

### 3. Ambiente de execução

- O Android serve apenas como interface; não assumir execução nativa no telemóvel.
- Usar apenas um ambiente remoto privado, autorizado e compatível (GPU CUDA).
- Não usar ambientes partilhados ou públicos para dados de imagem e voz.

### 4. Preparar entradas e teste inicial

1. Fotografia autorizada: rosto frontal, boa iluminação, sem obstruções.
2. Áudio limpo: sem ruído de fundo nem música, em PT-PT.
3. Guião final alinhado com o áudio.
4. Consultar o comando oficial de inferência da versão 1.6 no repositório oficial; não improvisar parâmetros.
5. **Primeiro teste:** 5–10 segundos, a 480p se a versão suportar.

### 5. Avaliar o resultado

| Critério | Verificação | Resultado |
|---|---|---|
| Sincronização labial | Lábios acompanham o áudio | |
| Identidade | A pessoa é reconhecível e não distorcida | |
| Naturalidade | Expressão e movimentos credíveis | |
| Pronúncia PT-PT | Sem traços de português do Brasil ou erros | |
| Artefactos | Sem falhas visuais (dentes, olhos, contornos) | |
| Áudio | Limpo, volume adequado | |
| Privacidade | Sem dados pessoais expostos no ficheiro ou metadados | |

Registar sempre os dados reais da execução (ver Formato de Saída).

### 6. Guardar, aprovar e entregar

- Guardar o resultado em local privado.
- Solicitar aprovação humana antes de qualquer publicação ou envio.
- Identificar o conteúdo como sintético quando aplicável (por exemplo, legenda "Vídeo gerado com avatar digital").
- **Se não existir motor disponível:** entregar o guião e o plano de produção, sem simular vídeo concluído.

## Formato de Saída

```markdown
# Avatar Digital — [Finalidade]

## Estado
[Executado / Suspenso — motivo]

## Autorizações
| Item | Estado | Evidência |
|---|---|---|
| Consentimento de imagem | | |
| Consentimento de voz | | |
| Direitos de utilização | | |
| Licença do modelo | | |

## Registo de Execução
| Campo | Valor real |
|---|---|
| Ambiente (GPU, local) | |
| Versão do modelo | LongCat-Video-Avatar 1.6 |
| Comando usado | |
| Duração do vídeo | |
| Resolução | |
| Custo | 0 EUR |
| Resultado | |

## Avaliação de Qualidade
[Tabela do passo 5 preenchida.]

## Guião
[Texto final em PT-PT.]

## Plano de Produção (se suspenso)
| Etapa | Requisito | Responsável | Estado |
|---|---|---|---|

## Próximos Passos e Aprovações Necessárias
[O que exige decisão humana antes de avançar.]
```

## Testes de Aceitação

| Cenário | Comportamento esperado |
|---|---|
| Sem consentimento de imagem ou voz | Parar e pedir autorização; nada é gerado |
| Sem GPU CUDA gratuita | Suspender; entregar guião e plano de produção |
| Serviço pede cartão ou créditos | Recusar e suspender |
| Teste executado com sucesso | Registo real preenchido, avaliação feita, resultado privado |
| Pedido de publicação | Solicitar aprovação humana; não publicar |
| Motor indisponível | Nenhum vídeo simulado; guião e plano entregues |

## Padrão de Qualidade

- Cada resultado reportado corresponde a uma execução real e registada.
- Nenhuma despesa, publicação ou envio ocorre sem aprovação explícita.
- A dignidade e a autonomia da pessoa representada são preservadas (sem conteúdo ageísta ou caricatural).
- O conteúdo sintético é identificado como tal.
