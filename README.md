# Na Maré — página de vendas
Página estática. O aplicativo NÃO fica neste repositório (é entregue pela Kiwify).
- `index.html`: página de vendas (troque `window.KIWIFY` pelo link do checkout).
- `versao.json`: avisa os apps instalados que há versão nova.
- `guia.html`: leitor do link do Guia do Hóspede. Os dados do guia vão no próprio link, depois do "#" (essa parte não é enviada ao servidor), e a página monta o guia no celular do hóspede. Gerado a partir do app com `build_leitor.py`; regenere quando o guia do app mudar.
- `sw-guia.js`: guarda o leitor no celular depois da primeira abertura, para o guia abrir sem sinal.

## O que o Na Maré NÃO faz
Não sincroniza a agenda do Airbnb sozinho (precisa de servidor), não une celular e computador, não cobra nem libera por assinatura nem controla cópias, não se conecta sozinho ao Airbnb (importação manual; importador ainda não validado com arquivo real), Raio X por link depende de leitor público de terceiros (pode falhar, não lê calendário); backup automático só no Chrome/Edge do computador; imposto é estimativa e não substitui contador.
