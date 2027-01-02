# Relatório de conferência — 2027-01-01 (noite)

**Conferência via Windsor NÃO realizada:** `get_data` (youtube, conta 237237) falhou com "daily YouTube API quota of Windsor.ai is used up" (reset à meia-noite Pacific). Sem leitura, não dá para confirmar existência, horário, título/descrição, duplicatas ou erro de publicação. Também não corrigi nada (`youtube_update_video_details` gasta a mesma cota). Nada apagado. Repetir a conferência após o reset.

## Certo (só pelo fila.csv, não verificado no canal)
- Slots de amanhã (02/01: 08h, 12h, 18h, 21h — formato antigo, com horários do TikTok) constam como "TikTok e YouTube agendados": janela_em_frente, satelite_meu_nome, galinha_ranking, lanterna_saudades. **Não confirmado no YouTube**; checar se o YouTube está em 09h/13h/18h/21h.
- Hoje (01/01): troll_segredos, resolucoes_ganharam_vida, eco_do_porao, rua_que_se_repetia constam agendados.

## Corrigido
- Nada.

## Falhou / atenção
1. **Windsor sem cota** (acima): conferência de 01/01–02/01 ficou pendente.
2. **01/01 18:00 (A Xícara que Nunca Esfriava) e 21:00 (O Martelo que Consertava Saudades)** estão PENDENTES no fila.csv (nunca subiram). Às 22:38 BRT os dois slots já passaram e ficaram sem vídeo; reaproveitar no próximo slot livre.
3. **Cobertura de 02/01:** os 4 slots têm linha na fila, mas sem confirmação no canal.
4. Muitas linhas "PENDENTE" (06/01 a 14/01 e 22–23/12) e linhas "falta agendar" (05/01 18h/21h, 06/01 09h/13h) dependem de upload via Chrome Studio; cota diária do Windsor (1 upload/dia) é o gargalo.
5. Possível duplicata de título: `mapa_desenhava_sozinho` aparece em 30/12 e 04/01 ("O Mapa que se Desenhava Sozinho"); já apontado no relatório de 31/12 (privado ZcI25WNKU7k duplicando o público de 30/12).
6. fila.csv mistura DD/MM e AAAA-MM-DD, com colunas faltando; vale normalizar.
7. Pendências de 31/12 seguem abertas: títulos em inglês de 21–31/12 (regra pt-BR) — decisão do dono.
