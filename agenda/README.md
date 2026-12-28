# Santorini Agenda

Em /agenda/ o titular cria sua conta, personaliza e salva. O botão de copiar link gera /agenda/?s=UID. Cada conta pode administrar um único estabelecimento. Na página pública o cliente consulta a disponibilidade, entra ou cria uma conta e confirma. As duas partes podem cancelar. A demo /barbearia/ permanece independente.

Sem configuração, a prévia é local e usa dados fictícios no navegador. Para testar a integração, use Node 22.18+ e Java 21. Execute npm ci na raiz e, em terminais separados, use os comandos abaixo.

    npx firebase-tools@14 emulators:start --project demo-agenda --only auth,firestore
    VITE_EMULATOR=true npm run dev
    node agenda/test.mjs

No PowerShell use $env:VITE_EMULATOR="true" antes de npm run dev. O teste usa somente o emulador e espera erros de permissão nas operações proibidas.

## Ativação

Em um projeto Firebase dedicado, registre o app Web, habilite e-mail/senha e crie Firestore em modo produção. Publique firestore.rules somente nesse projeto. Configure VITE_AGENDA_FIREBASE no ambiente de build com o JSON do app Web (apiKey, projectId, appId, authDomain). Nunca use chave de conta de serviço. Autorize o domínio no Authentication. Faça novo build e teste com duas contas antes de divulgar.

## Limites do piloto

Horário de Brasília UTC−3, próximos 31 dias, serviços de 30 a 120 minutos, expediente comum sem pausas. Cada profissional atende todos os serviços. Logo e capa comprimidas no documento. Evite remover profissionais com reservas futuras. Nenhuma cobrança, mensagem automática ou integração de calendário. A agenda usa o preço salvo no momento da reserva. Cancelamento exclui a reserva e seus bloqueios. Antes de abrir ao público, definir retenção do histórico, política de privacidade, proteção contra reservas abusivas e limites de cadastro. A configuração atual permite cadastro livre. O ID do titular aparece no link público. Não há verificação de telefone.
