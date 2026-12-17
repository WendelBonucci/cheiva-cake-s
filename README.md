# Cheiva Cake’s 2.0

Next.js, TypeScript, Tailwind CSS, Firebase Auth e Firestore. Use Node 24, npm ci, npm run dev. Valide com npm run lint e npm run build.

## Ativação

- As variáveis NEXT_PUBLIC_FIREBASE_API_KEY, NEXT_PUBLIC_FIREBASE_PROJECT_ID, NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID e NEXT_PUBLIC_FIREBASE_APP_ID vêm da configuração web do Firebase. Verifique os ambientes Preview e Production da Vercel. Nunca coloque credenciais administrativas no cliente.
- Habilite Google em Authentication e autorize apenas os domínios de acesso necessários.
- Antes de publicar firestore.rules, compare com as regras existentes e preserve os acessos das demais coleções. A proposta permite leitura pública de TODOS os campos de produtos, inclusive itens ocultos. Mantenha ali somente informações públicas. Pedidos são restritos a administradores. Teste em homologação com usuário anônimo, cliente e administrador. Não aplique o arquivo isoladamente num banco compartilhado.
- Atribua a custom claim booleana admin ao UID autorizado usando o Admin SDK em ambiente confiável, preservando outras claims. Renove a sessão. Acesse /admin para cadastrar, editar e ocultar produtos e registrar pedidos confirmados. A autorização no banco depende das regras publicadas.
- O catálogo usa a coleção produtos com nome, preco numérico, descricao, categoria, imagem (nome de arquivo sem extensão em public/doces) e ativo. O site mantém a associação das imagens antigas por ID. Após alterações, recarregue a loja para ver o catálogo atualizado.
- Em caso de erro de leitura, a vitrine usa a cópia local dos 10 itens em src/lib/catalog.ts. Revise essa cópia ao mudar o catálogo. Ela pode incluir itens retirados de venda. Os valores são estimativas, sujeitos a confirmação.
- O WhatsApp é o da antiga página de detalhes. Confira o destinatário em src/lib/catalog.ts antes de divulgar. O envio é feito pelo cliente. A equipe registra os pedidos manualmente em /admin. Nenhum pagamento é processado pelo site.
- Favoritos e sacola são locais ao dispositivo e não são sincronizados com a conta. Revise o texto de privacidade e as informações comerciais antes da publicação.

## Verificação

Em celular e desktop, filtre por sobremesas, busque KitKat em Todos, abra o produto, selecione duas unidades e confira o texto do link de WhatsApp. Recarregue, remova os itens e confira o estado vazio. Verifique /user, /contato, /privacidade e /sitemap.xml. Teste o acesso administrativo apenas em ambiente autorizado.
