# Calculadora CSPA

Calculadora em português da idade do filho pelo *Child Status Protection Act* (CSPA), com previsões conforme o *Visa Bulletin*. As previsões são estimativas e não substituem a análise do caso.

O acesso é restrito: para usar, é preciso ter o login e a senha.

## O que o login protege

A calculadora está em `calculadora.cripto.json`, cifrada com AES-256-GCM. A chave é calculada a partir do login e da senha (PBKDF2, 1 milhão de repetições). Sem eles, o arquivo é ilegível, mesmo para quem copiar este repositório.

Limites deste modelo:

- O login é um só para todos. Para retirar alguém, é preciso trocar a senha e avisar os demais.
- Trocar a senha não apaga as versões antigas, que continuam no histórico do repositório e abrem com a senha antiga.
- Qualquer pessoa pode baixar o arquivo e tentar adivinhar a senha sem limite de tentativas. Por isso ela precisa ser longa e sorteada.
- Quem já entrou consegue guardar uma cópia da calculadora.

A senha é conferida no próprio navegador e não é enviada a lugar nenhum. As datas digitadas na calculadora também ficam só na aba de quem usa e somem ao fechá-la.

## Boletins

`bulletins.json` traz as datas do *Visa Bulletin*, que são públicas, e por isso não é cifrado. Para incluir um mês, basta acrescentar um item a esse arquivo. A senha não muda.

Cada item tem `m` (mês, como `2027-01`), `fad` (*Final Action Dates*), `dff` (*Dates for Filing*) e `url`. Cada categoria traz cinco valores, nesta ordem: demais países, China, Índia, México e Filipinas. Use a data, `C` para *Current* ou `U` para *Unavailable*.

## O que nunca entra aqui

Senhas, dados de clientes, a versão aberta da calculadora e a página usada para trancá-la.
