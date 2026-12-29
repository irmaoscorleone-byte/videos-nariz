# Relatório de conferência — 28/12/2026 (noite)

## Certo
- Nada confirmado no canal hoje: a leitura do YouTube não foi possível (ver abaixo).
- Pela fila.csv, os 4 slots de amanhã (29/12 09:00, 13:00, 18:00, 21:00) estão cobertos: impressora_amanha, aprendiz_so_fazia_chover, pizza_nao_pedi, urso_alugou_sofa. A fila não traz horário individual dessas linhas e nenhuma foi confirmada no canal.
- Os 4 de hoje (28/12) constam como agendados: gato_pediu_demissao, quarto_tripulante, cavaleiro-que-so-sabia-fugir, bilhete_na_geladeira. Também não confirmados.

## Corrigido
- Nada. Sem ler o canal não há como apontar erro claro, e `youtube_update_video_details` não deve ser usado às cegas.

## Falhou / atenção
1. `get_data` do Windsor (youtube, conta 237237) recusou: cota diária da API do YouTube esgotada, reseta à meia-noite do Pacífico (~05h BRT). Não deu para conferir existência, horário, título/descrição, duplicatas nem erro de publicação.
2. Segue sem confirmação desde 25/12 (quatro relatórios seguidos). Última leitura válida: relatorio_2026-12-25.md.
3. Continuam PENDENTES de upload no canal (arquivos em v/), incluindo os de 10/01 (Gaveta, Sorveteiro, Farol) marcados "subir via Chrome Studio ou após reset 29/12 05h BRT". Lista completa em fila.csv.
4. Possível duplicata em fila.csv: `mapa_desenhava_sozinho` aparece em 30/12 e 04/01 13:00.
5. fila.csv com datas em formatos mistos e linhas fora de ordem (ex.: 02/01 e 03/01 sem ano). Dificulta a conferência automática.
6. `add_repo` não foi usado: o repositório já estava clonado com push.

Próxima conferência: após 05h BRT, com a cota renovada.
