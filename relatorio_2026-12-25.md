# Relatório de conferência — 2026-12-25 (noite)

Fonte: Windsor/YouTube conta 237237, leitura com force_refresh em 25/12 ~22:40 BRT. Nada foi apagado e nada foi alterado nesta execução.

## Certo
- **24/12, 4 slots publicados no horário certo, com título e descrição:** Wi-Fi (kJuObakYp5k, 09:00), Sinal (RMdirSCw6nw, 13:00), Sombra (Mz1Navhmyv0, 18:00), Carteiro (vZntE3c-9Ik, 21:00).
- **25/12 (hoje), 4 slots publicados no horário certo (12:00Z, 16:00Z, 21:00Z, 00:00Z), com título e descrição:** Vizinho do Açúcar (8gJRoZARM3I, 09:00), Apartamento sem Número (B7lmR73C16U, 13:00), Guarda-chuva (gj95Y57T3fs, 18:00), Ceia da Casa Vazia (aDv7lDBf33A, 21:00). Nenhum erro de publicação.
- **Slots de amanhã (26/12) cobertos:** 09:00 Robô Aspirador (B-u_qFcYf28), 13:00 Lua no Lago (9SYFsijjMlM), 18:00 Fantasma (KN4AKh5rBmM), 21:00 Astronauta (bkSKAoA1V68). Todos existem, privados, com título e descrição, sem duplicata.
- 27/12 também coberto (Pombo, Pipoca, Cachorro, Livro com Meu Nome).
- Nova desde ontem: Vizinha que Regava a Minha Sombra (jeA8Aqu74Ek, 07/01 09:00), privada, com título em pt-BR e descrição.

## Corrigido
- Nada. Não houve erro claro de título, descrição ou horário nos vídeos de 24–25/12.

## Falhou / atenção
1. **Sem upload no canal (PENDENTE na fila, arquivos em v/):** Despertador da Vovó (22/12 13h), Bolo (22/12 18h), Semáforo (22/12 21h), Casaco (23/12 09h), Porta no Fim do Corredor (23/12 18h), Lâmpada (23/12 21h), Vizinho que Devolvia (06/01 21h), Mala que Voltava (07/01 13h), Banco da Praça (07/01 18h), Parque na Chuva (07/01 21h). Windsor limita 1 upload/dia; precisam de Chrome Studio, em slots novos livres.
2. **Prontos sem agendar na fila:** Caixinha de Música (05/01 21h) e Controle Remoto (06/01 09h) não aparecem no canal. O Balão (pLm3xuxmKCk) e o Livro que Escrevia o Dia (GrP2kEOt-5s) existem privados, mas a fila.csv ainda diz "falta agendar".
3. **Horário dos privados não verificável:** o Windsor não devolve publish_at de vídeo privado; para 26/12 em diante só confirmei existência, título e descrição.
4. **Duplicatas (não apaguei):** "The Sugar Neighbor" WfLfTxXq0-w (privado, sem descrição, cópia de 8gJRoZARM3I já público); "The Map That Drew Itself" aparece em gLSyBRI6Mtw (30/12) e ZcI25WNKU7k (04/01).
5. **Idioma:** quase todos os agendados e publicados desde 21/12 têm título/descrição em inglês, contra o runbook pt-BR. Não alterei em massa (50 unidades de cota por vídeo; decisão do dono).
6. **Públicos fora da fila, sem descrição:** c_JR6dKXK4s, AI_bQoRbSiA e outros de 21–23/12 (ex.: ep6G7Y9-bVY, 3tvz26KoBo0). Não mexi.
7. fila.csv mistura formatos de data e tem linhas sem video_id, o que dificulta a conferência automática.
