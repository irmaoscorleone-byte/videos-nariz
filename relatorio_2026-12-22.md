# Relatório de conferência — 2026-12-22 (noite)

## Certo
- 22/12 09:00 "A Árvore de Natal que Crescia à Noite" (P9yTC8jp6bc): público às 09:00 BRT, título e descrição ok.
- 21/12 21:00 "A Cabine de Fotos que Mostrava o Futuro" (UhjwCQyy6WY): público às 21:00 BRT, ok.
- 02/01 (08h/12h/18h/21h): Galinha, Satélite, Lanterna e Janela existem no canal (privados, com descrição), sem duplicata.
- 03/01: Babá, Caixa de Correio da Lua e Bússola existem no canal (privados, com descrição).
- Nenhum vídeo nosso ficou público por engano; sem duplicatas novas.

## Corrigido
- Descrição de "A Bússola que Apontava pra Trás" (MndN98LrxpI): estava sem acentos ("bussola", "sotao", "avo", "voce", "ai"); reescrita com acentuação correta. Título e privacidade intactos.

## Falhou / atenção
1. **Slots de 22/12 perdidos:** 13:00 (Despertador da Vovó), 18:00 (Bolo que Chegava Antes da Festa) e 21:00 (Semáforo que Só Abria pra Mim) NÃO foram ao ar; os 3 estão "PENDENTE" em fila.csv (limite de 1 upload/dia do Windsor) e não há upload no canal. Os vídeos às 15:00Z/21:00Z que aparecem públicos são do dono, não da fila.
2. **Slots de 23/12 (09:00, 13:00, 18:00, 21:00) sem cobertura:** nenhuma linha na fila.csv e nenhum vídeo agendado. Sugestão: subir despertador_vovo, bolo_antes_da_festa e semaforo_so_abria_pra_mim (arquivos já em v/) via Chrome Studio ou após o reset da cota, reatribuindo-os a 23/12.
3. **03/01 08:00 "A Geladeira que Julgava Meu Lanche":** consta "falta agendar" e não existe no canal.
4. **Duplicado (pendente desde 21/12):** "The Sugar Neighbor" privado em WfLfTxXq0-w (sem descrição) e 8gJRoZARM3I. Não apaguei; sugiro apagar WfLfTxXq0-w no Studio.
5. **Idioma:** ~50 vídeos agendados têm título/descrição em inglês (runbook pede pt-BR). Não alterei: falta decisão do dono.
6. **Horário não verificável:** o Windsor só devolve a data de upload dos privados, não o publish_at; só conferi existência, título e descrição.
7. fila.csv tem linhas fora de ordem/formato (datas "DD/MM" e "AAAA-MM-DD" misturadas, 02/01 e 03/01 com formato diferente).
