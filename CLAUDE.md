# GoldAgeing — Regras de Projeto

## GOLDAGEING ZERO COST PROTOCOL V1.0

**Orçamento máximo autorizado: 0 €.** Este protocolo prevalece sobre qualquer outra instrução de skill, ferramenta ou servidor MCP neste repositório.

### Âmbito

Aplica-se à LOLA, aos 22 trabalhadores virtuais, a todas as Skills da GoldAgeing (`skills/07-goldageing-silver-economy/`, `.claude/skills/`) e a qualquer agente ou subagente que trabalhe neste repositório.

### Regras

1. Utilizar exclusivamente os planos gratuitos do Composio e das restantes ferramentas.
2. **Composio — Instant Tools pagos desativados.** Não executar ferramentas cobradas na carteira Composio (`instant_account`, "billed to the user's Composio wallet"), mesmo que custem uma fração de cêntimo. Usar apenas contas ligadas pelo utilizador em plano gratuito, ou alternativas gratuitas.
3. Não adicionar cartões bancários, não comprar créditos, domínios ou planos, e não ativar subscrições, trials com renovação automática ou upgrades.
4. **Verificação prévia de custo.** Antes de qualquer pesquisa, geração ou chamada API, verificar se existe custo associado (descrição da ferramenta, cotação, `quoteOnly`, `estimate_*`, saldo de créditos).
5. **Custo detetado → parar.** Interromper a operação, não executar, e procurar uma alternativa gratuita (fontes oficiais abertas, ferramentas locais, Eurostat/INE/OMS, escrita direta pelo Claude).
6. **Limite gratuito atingido → suspender.** Suspender a utilização dessa ferramenta até ao novo ciclo gratuito; não fazer upgrade nem pagar excedentes.
7. **Custo desconhecido = custo existente.** Na dúvida, tratar a operação como paga.
8. **Exceções** só com autorização expressa e escrita da direção, específica para a operação, a ferramenta e o valor máximo. Uma autorização não se estende a outras operações.

### Classificação rápida de ferramentas

| Classe | Exemplos | Regra |
|---|---|---|
| Gratuita | Leitura de ficheiros locais, Git/GitHub, Gmail/Drive/Calendar/Notion em conta própria, PubMed, Microsoft Learn, fontes oficiais abertas | Pode usar |
| Gratuita com limite | Composio com conta própria em plano free, Canva/Gamma/Figma free | Verificar limite antes; suspender ao atingir |
| Paga por utilização | Composio Instant Tools, geração de vídeo/imagem/áudio (Higgsfield, vidIQ, Gamma, Vercel AI Gateway), GPU, anúncios | **Proibida** sem exceção autorizada |
| Compra / subscrição | Domínios, créditos, planos, checkout, campanhas pagas | **Proibida** sem exceção autorizada |

### Registo

Quando uma operação for interrompida por custo, reportar: ferramenta, custo estimado (se conhecido), alternativa gratuita usada ou limitação resultante.

A aplicação técnica está em `.claude/settings.json` (lista de ferramentas bloqueadas ou sujeitas a aprovação). Esta lista é uma rede de segurança; a regra 7 aplica-se a qualquer ferramenta não listada.
