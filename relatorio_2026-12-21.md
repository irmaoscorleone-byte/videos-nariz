# Relatório de conferência — 2026-12-21 (noite)

## Certo
- 21/12 18:00 "O Elevador com Um Andar a Mais" (EMtGCMTXOZo): público às 18:00 BRT, título e descrição ok.
- 21/12 21:00 "A Cabine de Fotos que Mostrava o Futuro" (UhjwCQyy6WY): público às 21:00 BRT (00:00Z), título e descrição ok.
- 20/12 21:00 "A Loja de Segundas Chances" (4pdwob2TT5I): público no horário, ok.
- Os 40 vídeos privados de 24/12 a 01/01 (4 por dia) existem no canal, com título e descrição, e batem com a fila.csv (conferido por título). Nenhum ficou público por engano.

## Corrigido
- Nada. Nenhum erro claro de título, descrição ou horário que eu pudesse corrigir com segurança.

## Falhou / atenção
1. **Slots de 22/12 (09:00, 13:00, 18:00, 21:00) sem vídeo.** Não há linha na fila.csv nem vídeo no canal. Nada foi produzido, como pedido.
2. **Slots de 23/12 também vazios** (fila.csv pula de 21/12 direto para 24/12).
3. **Duplicado:** "The Sugar Neighbor" existe duas vezes, privado: WfLfTxXq0-w (sem descrição) e 8gJRoZARM3I (com descrição). Sugiro apagar WfLfTxXq0-w no Studio. Não apaguei.
4. **Idioma:** os vídeos agendados via Chrome Studio têm título e descrição em inglês (ex.: "The Robot Vacuum That Snitched On Me"). Só "Loja" e "Elevador" estão em português. O runbook pede português do Brasil, mas os vídeos públicos do dono também estão em inglês. Não alterei; falta decisão.
5. **Horário agendado não verificável:** o Windsor só devolve a data de upload dos vídeos privados, não o publish_at. Os horários de 24/12 a 01/01 não foram confirmados, só a existência dos vídeos.
6. **02/01 (4 vídeos)** estão produzidos, mas "falta agendar". Não há upload no YouTube.
7. Vídeos públicos em inglês sem descrição (08:00/12:00/18:00 BRT diários) não estão na fila.csv. Parecem ser do dono e não foram tocados.
