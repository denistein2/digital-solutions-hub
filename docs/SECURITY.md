# Segurança e privacidade

O endpoint exige origem esperada e JSON, limita o corpo a 8 KiB, valida os campos no servidor e usa honeypot. Há limitação por instância de 30 tentativas por minuto quando habilitado. Antes de receber tráfego real, aplicar limitação no perímetro ou proteção equivalente aprovada, pois este limite não é compartilhado entre instâncias.

Env vars privadas ficam no runtime Node.js. O webhook usa HTTPS sem redirecionamentos e o servidor grava somente o código de falha. A renderização React escapa conteúdo e os cabeçalhos mitigam framing e restringem formulários. A CSP inicial cobre framing, base URI e objetos, com revisão adicional de CSP prevista na publicação.

A finalidade de coleta é qualificação e retorno comercial. Confirmar responsável, canal de direitos, retenção, base legal e operadores com a revisão jurídica. A minuta de privacidade serve para revisão.
