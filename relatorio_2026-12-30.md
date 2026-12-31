# Relatório de conferência — 2026-12-30 (noite)

Fonte: Windsor/YouTube conta 237237 (leitura às 22h40 BRT; o plano não atualiza sob demanda, mas os dados batem com os slots já publicados). O Windsor não devolve o `publish_at` dos vídeos privados (só a data de upload), então para eles só se confere existência, título e descrição. Nada apagado.

## Certo
- **29/12:** Urso (09h), Pizza (13h), Aprendiz (18h) e Impressora (21h) públicos nos horários certos (12:00Z, 16:00Z, 21:00Z, 00:00Z), com título e descrição, sem erro e sem duplicata.
- **30/12:** Coelho Síndico (09h), Mapa (13h), Gigante (18h) e Ladrão de Meias (21h, 00:00Z de 31/12) públicos nos horários certos, com título e descrição. Todas as linhas de 29 e 30/12 do fila.csv existem no canal.
- Nenhum vídeo ficou público sem título ou com descrição vazia nas últimas 48 h.

## Corrigido
- Nada: não houve erro claro de título, descrição ou horário.

## Falhou / atenção
1. **Slot de amanhã (31/12) NÃO coberto por completo.** O fila.csv diz que `ano_velho_reveillon` está agendado, mas **não existe nenhum vídeo dele no canal** (nem privado). O arquivo `v/ano_velho_reveillon.mp4` está no repo, nunca foi enviado. Estão no canal (privados, com título/descrição) só: Estrela que Sumiu (pmU62Ysle9E), Pinguim do Freezer (xUDZ5DfLLAM) e Gênio Aposentado (0HKeT8kPyGs). O horário de cada um não dá para confirmar via API. Falta subir o Ano Velho (09h, 13h, 18h ou 21h, o que sobrar) pelo Chrome Studio ou pelo Windsor.
2. **Também sem vídeo no canal (01/01):** `troll_segredos`, `resolucoes_ganharam_vida` e `rua_que_se_repetia`. Só `eco_do_porao` (Basement Echo, dBMiyuHQ9gk) existe. Em 05/01, a Caixinha de Música ainda consta "pronto; falta agendar".
3. **Duplicados (não apagados):** "The Map That Drew Itself" aparece como público (gLSyBRI6Mtw, 30/12) e privado (ZcI25WNKU7k, fila 04/01 13:00). "The Sugar Neighbor" privado WfLfTxXq0-w (sem descrição) repete o público 8gJRoZARM3I.
4. **Idioma:** a maioria dos títulos/descrições entre 21/12 e 30/12 está em inglês, contra a regra pt-BR do RUNBOOK. Não mexi: editar em massa vídeos já públicos precisa de decisão do dono.
5. **fila.csv desorganizado:** mistura DD/MM e AAAA-MM-DD, linhas sem slot ou id, e várias linhas "PENDENTE" antigas que já foram resolvidas via Chrome (ex.: Pescador, Carrossel, Fotógrafo existem no canal).
