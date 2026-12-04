# Integrações

O checkout de LeadGen contém um webhook para Typebot com nicho e telefone. Sua interface não corresponde ao formulário institucional e a relação desse repositório com Funnel Maker segue sem confirmação. A V1 não faz chamadas ao LeadGen.

O adaptador desacoplado espera um POST HTTPS autenticado em `LEAD_INTAKE_URL` com JSON tipado conforme `Lead`. O receptor precisa implementar atomicamente `Idempotency-Key`, inclusive para reenvios concorrentes, e devolver HTTP 200 ou 201 com `{"received":true,"receiptId":"..."}` após persistir ou reconhecer a solicitação já persistida. A chave HMAC agrupa e-mail normalizado e produto. Antes de habilitar, alinhar janela de deduplicação no receptor, política de nova solicitação e rotação do segredo.

A configuração padrão retorna 503. Recibo ausente, resposta de aceitação assíncrona, falha de rede ou timeout não confirmam recebimento. O formulário permite tentar novamente e o adaptador mantém a chave para o mesmo e-mail/produto. O ambiente de testes injeta transporte em memória para verificar contrato e falhas, sem contatar CRM real.
