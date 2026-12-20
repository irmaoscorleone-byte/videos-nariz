# RUNBOOK — Canal "Nariz de Diamante" (YouTube Shorts) — 1 vídeo por execução

Objetivo: produzir 1 vídeo animado vertical (720x1280, 30 fps, ~60-90 s) de história curta e publicá-lo agendado no YouTube (conta Windsor 237237, canal Nariz de Diamante). TikTok (Neto do Francisco) é manual: só entregar legenda pronta.

## Regras fixas do dono (valem sempre)
- Português do Brasil. Roteiro novo e DIFERENTE dos anteriores (ver `roteiros_usados.txt`), gancho no início, virada no fim, termina com: "Comenta aí o que você faria no meu lugar," + "e segue, porque na parte dois eu conto ...".
- Vídeo com MUITAS cenas (cortes a cada ~1,3 s), fundos que mudam por cena e combinam com o que é dito, bastante animação, personagens e cenários detalhados, TODOS os personagens com pernas visíveis, nada de tela única/celular/relógio digital em tela cheia, legendas minúsculas com palavra atual destacada, efeitos sonoros e trilha.
- Silêncios do áudio removidos (trim.py). Conferir quadros de prévia procurando personagem sem perna, texto cortado/sobreposto, elemento cobrindo rosto; corrigir antes de entregar.
- Não pedir permissão ao dono: ele já autorizou postar. Nunca postar nada que não seja o vídeo da execução.
- Canal é de público geral, mas o conteúdo é terror/mistério/emoção leve: nada gráfico, nada sexual, sem violência explícita.

## Passo a passo
1. Clone este repo (add_repo irmaoscorleone-byte/videos-nariz com access=push; `git clone`). Copie `kit/` para `/home/claude/pNN/` (NN = próximo número livre). Remova qualquer `sNN.js` montado antigo.
2. Escreva o roteiro (15-17 frases) e acrescente seu título em `roteiros_usados.txt`.
3. Voz: Speko `audio_synthesize` com body {text, intent:{language:"pt-BR",optimizeFor:"accuracy"}, voice:"Charon", constraints:{allowedProviders:{tts:["google-tts"]}}, instructions:"Narre em português do Brasil, contador de histórias, voz grave, ritmo ágil, pausas curtas."}. Salvar o wav como `orig.wav`. Custo ≈ US$0,02/vídeo (saldo Speko inicial US$5; conferir com credits_balance_get).
4. Alinhamento (sem ASR): em `align2.py` trocar a linha `PH=` pela lista de frases do roteiro e `DUR=` por (duração do áudio − 0,2). Rodar `python3 align2.py; python3 align3.py; python3 trim.py` (trim reescreve align.json/align.js/voz.wav/voice.js). Ler `align.json` (`dur`, `phr[i].t0`). As duas últimas frases são a do comentário e a do "segue".
5. Cenas: veja `EXEMPLO_head.js` e `EXEMPLO_body.js` (+ `lj_help.js` como exemplo de helpers próprios). Crie helpers com prefixo único, cenas S={...}, lista PL por frase, laço ST. Montar: `cat head.js s51_help.js bubl_help.js td_help.js ck_help.js sl_help.js tb_help.js pd_help.js SEUSHELP.js body.js > sNN.js`; checar sintaxe com `node -e "new Function(require('fs').readFileSync('sNN.js','utf8'))"`; rodar o grep de colisão de nomes globais.
   Ajustar: `sed -i 's#/home/claude/p59#/home/claude/pNN#g; s/73\.60/TOTAL/g' preview.js render2.js test.js audio31.py; sed -i 's/T<73\.2/T<(TOTAL-0.4)/' main3.js; sed -i 's#s75.js#sNN.js#' index.html` (valores antigos: veja o que está nos arquivos). TX esconde texto se sw≥9 e size≥44: use sw:8. Personagens: use FIXY para manter pernas visíveis.
6. Prévia: `timeout 550 node preview.js` → out/p_NNN.jpg; montar contact sheets (PIL, `python3 -I`) e olhar; corrigir.
7. Áudio: `a.py` = `head -137 audio31.py` + eventos (ver EXEMPLO_audio_a.py) + `sed -n '/^env=np.convolve/,$p' audio31.py` ajustado para audio_pNN. `python3 a.py` → out/audio_pNN.wav.
8. Render: `rm -f out/seg_*.mp4; (node render2.js 0 2 > r0.log 2>&1 &); (node render2.js 1 2 > r1.log 2>&1 &)`; esperar todos os seg (ceil(dur*30/361)) e nenhum `node render2`. Concat: `ls seg_*.mp4 | sort | sed "s/^/file '/;s/$/'/" > l.txt; ffmpeg -f concat -safe 0 -i l.txt -c copy v.mp4`; mux: `ffmpeg -i v.mp4 -i audio_pNN.wav -map 0:v -map 1:a -af loudnorm=I=-14:TP=-1.5 -c:v copy -c:a aac -b:a 192k -shortest final.mp4`. Conferir 3 quadros.
9. Publicar: copiar final.mp4 para `v/<slug>.mp4` neste repo, commit e `git -c push.negotiate=true push origin main`. URL pública: https://raw.githubusercontent.com/irmaoscorleone-byte/videos-nariz/main/v/<slug>.mp4 (confirmar HTTP 200). Arquivo <100 MB.
10. YouTube: ferramenta Windsor `youtube_upload_video` com account "237237", video_url acima, title (≤100, com "#shorts"), description (gancho + pergunta + hashtags), made_for_kids=false, privacy_status="private", publish_at = horário do slot (ISO com -03:00), tags. Anotar video_id e horário em `fila.csv` (data,slot,titulo,video_id,url).
11. Gerar `tiktok/<slug>.txt` com legenda curta + hashtags para colar no TikTok (Neto do Francisco). Commit/push de fila.csv, roteiros_usados.txt e tiktok/.
12. Nunca reutilize um slot que já esteja em fila.csv.

## Slots diários (fuso America/Sao_Paulo)
09:00, 13:00, 18:00, 21:00. Cada tarefa agendada gera um vídeo para o slot do DIA SEGUINTE indicado no seu prompt (ou o próximo slot livre em fila.csv).

## Conferência (CEO/QA)
Lê fila.csv, confere via Windsor (get_data de youtube, após get_fields) se os vídeos agendados existem e estão com o horário certo, se algum ficou público com erro ou sem título, e se faltam slots dos próximos 2 dias. Corrige com `youtube_update_video_details` quando for erro claro (título/descrição/horário). Escreve resumo curto em `relatorio_YYYY-MM-DD.md`.

## TikTok (Neto do Francisco)
- A API do Windsor NÃO funciona: o TikTok só baixa de domínios verificados (GitHub raw é recusado).
- Só dá para postar pelo TikTok Studio no Chrome do dono (extensão Claude in Chrome), e só quando uma sessão com o Chrome conectado estiver ativa (tarefas agendadas na nuvem não alcançam o Chrome).
- Método testado (20/12): gerar cópia pequena (`ffmpeg -vf scale=540:960 -c:v libx264 -b:v 330k -c:a aac -b:a 64k`, < 3,8 MB), abrir https://www.tiktok.com/tiktokstudio/upload numa aba NOVA, `file_upload` no input type=file, digitar a legenda do `tiktok/<slug>.txt` na Descrição, "Programar" ou "Agora", Publicar. Depois cai em "Conteúdo sob análise" por alguns minutos.
- O dono já agenda os próprios vídeos no TikTok às 08:00, 12:00 e 18:00.
- DECISÃO DO DONO (20/12): os agendamentos de TikTok feitos por nós começam DEPOIS de 23/12 (a fila dele vai até 23/12 12:00). Usar "Programar" no TikTok Studio a partir de 24/12, nos horários 08:00, 12:00, 18:00 e 21:00 (fuso America/Sao_Paulo), um vídeo da fila.csv por horário, sem repetir horário já ocupado na lista de Publicações.

## YouTube via Chrome (sem limite do Windsor)
Studio > Criar > Enviar videos; file_upload da copia pequena (/home/claude/tiktok_pNN.mp4, ate ~3.8MB); preencher titulo/descricao (campos mudam de posicao quando aparecem hashtags sugeridas — conferir com screenshot); Avancar x3; Programar; data (calendario) + hora digitada; Programar; Ok. Abrir o Studio numa aba nova (tab antiga dorme).
