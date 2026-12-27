# Relatório de conferência — 2026-12-26 (noite)

**Status: conferência NÃO realizada.** O Windsor/YouTube (conta 237237) recusou `get_data` duas vezes (com e sem force_refresh): "daily YouTube API quota of Windsor.ai is used up", com reset à meia-noite do Pacífico (~05h BRT de 27/12). Nada foi lido do canal, nada foi alterado, nada foi apagado.

## Certo
- Nada novo confirmado hoje. Última conferência válida: relatorio_2026-12-25.md (26/12 e 27/12 tinham os 4 slots cobertos, privados, com título e descrição).

## Corrigido
- Nada (sem leitura do canal, não há como afirmar erro claro; também não há cota para `youtube_update_video_details`).

## Falhou / atenção
1. Cota diária do Windsor esgotada: não foi possível verificar existência, horário, título/descrição, duplicatas ou erro de publicação dos vídeos de 25–26/12.
2. Slots de amanhã (27/12 09:00, 13:00, 18:00, 21:00): pela fila.csv estão cobertos (Pombo, Pipoca, Cachorro, Livro com Meu Nome), mas NÃO confirmados no canal.
3. Pendências da fila já conhecidas (sem upload no canal; arquivos em v/): Despertador da Vovó, Bolo, Semáforo, Casaco, Porta no Fim do Corredor, Lâmpada, Vizinho que Devolvia, Mala que Voltava, Banco da Praça, Parque na Chuva, Estátua, Caixa Eletrônico, Chaveiro. Precisam de Chrome Studio ou de dias com cota.
4. Itens do relatório de 25/12 seguem em aberto: duplicatas (WfLfTxXq0-w; "Mapa que se Desenhava Sozinho" em gLSyBRI6Mtw e ZcI25WNKU7k), títulos em inglês, públicos sem descrição, fila.csv com formatos de data mistos.
5. Nota: a ferramenta add_repo não estava disponível nesta sessão; o repositório já estava clonado com remote de push e foi usado assim.

Próxima conferência: rodar depois das 05h BRT, quando a cota reseta.
