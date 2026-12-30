# Relatório de conferência — 2026-12-29 (noite)

Fonte: Windsor/YouTube conta 237237 (dados sem cache). O Windsor não devolve `publish_at` dos vídeos privados; para eles só deu para conferir existência, título e descrição. Nada apagado.

## Certo
- **28/12:** Gato (09h), Quarto/Tripulante (13h), Cavaleiro (18h) e Bilhete na Geladeira (21h) estão públicos nos horários certos (12:00Z, 16:00Z, 21:00Z, 00:00Z), com título e descrição.
- **29/12:** Urso (09h), Pizza (13h), Aprendiz (18h) e Impressora (21h) estão públicos nos horários certos, sem erro, com título e descrição. O fila.csv não indica o slot de cada um em 29/12; a ordem acima é a do canal.
- **Slots de amanhã 30/12 (09h, 13h, 18h, 21h): cobertos.** Existem 4 vídeos privados com título e descrição: Coelho Síndico (rabbit, EPj3tUsTnNQ), Mapa (gLSyBRI6Mtw), Gigante (jbxWGUcE6wc), Ladrão de Meias (E22rtwrB7so). Os horários não foram confirmados, porque o Windsor não mostra `publish_at`.
- Nenhum vídeo da fila saiu público por engano nem sem título. Não há duplicata nova na janela.

## Corrigido
- Nada: não houve erro claro de título, descrição ou horário.

## Falhou / atenção
1. **Horário de 30/12 não confere via API.** Vale uma olhada no Studio para ver se os 4 privados estão agendados para 09h, 13h, 18h e 21h.
2. **PENDENTE na fila (nunca subiram):** 22/12 Despertador, Bolo e Semáforo; 23/12 Casaco, Porta e Lâmpada; e vários de janeiro/2027 (Vizinho 06/01, Mala, Banco e Parque 07/01, Estátua, Caixa e Chaveiro 08/01, Porteiro, Espantalho e Ponto de Ônibus 09/01, Estufa 11/01). Os arquivos estão em v/. Faltam subir pelo Chrome Studio ou pelo Windsor após o reset diário (05h BRT).
3. **Duplicados, não apagados:** "The Sugar Neighbor" WfLfTxXq0-w (privado, sem descrição; o público é 8gJRoZARM3I). O "Mapa que se Desenhava Sozinho" aparece duas vezes na fila (30/12 e 04/01; vídeos gLSyBRI6Mtw e ZcI25WNKU7k) e "O Livro" duas vezes (livro_com_meu_nome e livro_escrevia_dia).
4. **Idioma:** quase todos os títulos e descrições de 21/12 em diante estão em inglês, contra a regra pt-BR do runbook. Só os vídeos mais recentes (Carrossel, Fotógrafo, Vizinha, Barbearia, Vinil, Máquina de Café) estão em português. Não mexi, porque editar em massa vídeos já públicos precisa de decisão do dono (50 unidades de cota por vídeo).
5. fila.csv mistura formatos de data (DD/MM e AAAA-MM-DD) e linhas sem slot definido; isso dificulta a conferência automática.
