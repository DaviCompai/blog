# TODO
- [x] fazer pagina dos artigos
- [x] fazer pagina da criação de artigos
- [x] adicionar artigos a home do blog dinamicamente
- [x] adicionar tela de escrever e mandar artigos (com autentificação)
- [x] adicionar script inicial para BD caso o mesmo não exista ainda (essencial para o servidor)


# MELHORIAS

- [x] adicionar filtragem por lingua + forma de identificar cada lingua

- [ ] investigate possible broken layout that escapes main somehow and breaks footer

- [ ] fazer objetos no lugar das tuplas longas atuais, padronizar uso do lang

- [ ] fazer o site mudar de lingua de acordo com a opção do usúario

- [ ] adicionar "escrito em:"
- [ ] adicionar em "editado em:"
- [ ] fazer com que o "editado em" tenha a linguagem definida pela linguagem da página, fazer isso puxar da db para ser mais expansivo

- [ ] adicionar pesquisa de artigos
- [ ] usar virtual table fts5 para o texto e o titulo na pesquisa
- [ ] adicionar tags a artigos
- [ ] considerar tentar diminuir o tamanho do easy mde ou substituilo (usa 320~ kbs)
- [ ] tentar mover o easy mde para o servidor local
- [ ] adicionar suporte a receber imagens
- [ ] compressão brotli e gzip nos elementos estaticos (script para processamento + configuração do nginx)
- [ ] fontes que não trancam a pagina
- [ ] preload nas fontes colocando direto no head (muito interessante)
