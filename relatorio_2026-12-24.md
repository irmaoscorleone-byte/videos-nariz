# Relatório de conferência — 2026-12-24 (noite)

Fonte: Windsor/YouTube conta 237237, leitura com force_refresh (dados de 24/12 22:42 BRT). Nada foi apagado e nada foi alterado nesta execução.

## Certo
- **24/12 (hoje), 4 slots publicados no horário certo, com título e descrição:** 09:00 Wi-Fi (kJuObakYp5k, 12:00Z), 13:00 Sinal (RMdirSCw6nw, 16:00Z), 18:00 Sombra (Mz1Navhmyv0, 21:00Z), 21:00 Carteiro (vZntE3c-9Ik, 00:00Z de 25/12). Nenhum erro de publicação.
- **23/12 13:00** Papagaio (sLMaosLmk1U) e **22/12 09:00** Árvore de Natal (P9yTC8jp6bc): públicos no horário certo.
- **Slots de amanhã (25/12) cobertos:** 09:00 Vizinho do Açúcar (WfLfTxXq0-w / 8gJRoZARM3I), 13:00 Apartamento sem Número (B7lmR73C16U), 18:00 Guarda-chuva (gj95Y57T3fs), 21:00 Ceia da Casa Vazia (aDv7lDBf33A). Todos existem, privados, com título (o Vizinho tem 2 cópias, ver abaixo).
- **26/12 também coberto:** Robô Aspirador, Lua no Lago, Fantasma, Astronauta (todos privados, com título e descrição).
- Máquina de Café (O_R3Q2YbjGE, 06/01 18:00) existe, em pt-BR. Sem duplicata nova hoje.

## Corrigido
- Nada. Não houve erro claro de título, descrição ou horário nos vídeos de 22–24/12.

## Falhou / atenção
1. **Nunca subiram ao canal (PENDENTE na fila, arquivos em v/):** 22/12 13:00 Despertador da Vovó, 22/12 18:00 Bolo, 22/12 21:00 Semáforo, 23/12 09:00 Casaco, 23/12 18:00 Porta no Fim do Corredor, 23/12 21:00 Lâmpada, e 06/01 21:00 Vizinho que Devolvia. Seguem sem upload (Windsor limita 1 upload/dia; hoje a cota foi usada pela Máquina de Café). Precisam ser subidos via Chrome Studio, em slots novos livres.
2. **Horário dos privados não verificável:** o Windsor não devolve publish_at de vídeos privados agendados; só existência, título e descrição foram conferidos para 25/12 em diante. Os de 24/12 confirmaram o horário pela publicação real.
3. **Duplicatas (não apaguei):** "The Sugar Neighbor" WfLfTxXq0-w (privado, sem descrição) e 8gJRoZARM3I (com descrição); sugiro apagar WfLfTxXq0-w no Studio. Além disso o roteiro "Mapa que se Desenhava Sozinho" está agendado duas vezes (30/12 gLSyBRI6Mtw e 04/01 ZcI25WNKU7k, títulos diferentes) e consta duas vezes na fila.csv.
4. **Idioma:** a grande maioria dos agendados (21/12 em diante) tem título/descrição em inglês, contra o runbook pt-BR. Não alterei em massa (decisão do dono; 50 unidades de cota por vídeo).
5. **Públicos sem descrição fora da fila:** c_JR6dKXK4s (23/12 11:00Z) e AI_bQoRbSiA (23/12 15:00Z) estão públicos sem descrição e não constam em fila.csv; não mexi.
6. fila.csv mistura formatos de data e várias linhas sem video_id (só slug); dificulta a conferência automática.
