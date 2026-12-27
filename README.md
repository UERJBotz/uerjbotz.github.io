# UERJBOTZ — Equipe de Robótica da UERJ

Este repositório guarda o que a equipe publica na internet.

| O quê                    | Onde                               | Quem usa                     |
| ------------------------ | ---------------------------------- | ---------------------------- |
| Site da equipe           | https://uerjbotz.github.io/        | Qualquer pessoa              |
| Portal da equipe         | https://uerjbotz.github.io/portal/ | Quem está na lista de acesso |
| Portal pela sua IA (MCP) | https://uerjbotz.github.io/mcp/    | Quem está na lista de acesso |

## Usar o portal pela sua IA

Você pede em uma conversa, por exemplo "cria uma tarefa para revisar o chassi até sexta", e a IA faz no
[portal](https://uerjbotz.github.io/portal/). Ela entra com a sua conta Google e só faz o que você já pode fazer lá.

**Antes de começar:** é preciso ter acesso ao portal (hoje, Capitão Geral, Vice e Capitania). Este programa é um _MCP_,
a peça que liga a IA ao portal.

### 1. Se você tem um app de IA instalado no computador

Vale para Claude, Claude Code, Codex e outros programas que aceitem MCP.

**Atalho:** no [portal](https://uerjbotz.github.io/portal/), o botão **Editar com IA**, acima do seu nome, já copia o
pedido do passo 1. Depois que você entra pela IA, o botão some naquele navegador.

**Passo 1.** Copie o pedido abaixo e cole na sua IA, em uma parte dela que rode comandos no computador: no app do
Claude é a aba **Code**; o Claude Code e o Codex também servem. A conversa comum não consegue instalar.

```
Instale o MCP do portal da UERJBOTZ seguindo as instruções de https://uerjbotz.github.io/mcp/ (parte "Para a IA que vai instalar").
```

**Passo 2.** Autorize o que ela pedir para instalar. Depois, feche o programa por completo (no Windows, clique com o
botão direito no ícone perto do relógio e escolha **Sair**) e abra de novo.

**Passo 3.** Peça "entre no portal". O Google abre no navegador: entre com a sua conta cadastrada na equipe. Isso é
feito uma vez só.

<details>
<summary><strong>Se a sua IA disser que não consegue instalar</strong></summary>

1. Instale o Node.js (versão 22 ou mais nova) pelo site [nodejs.org](https://nodejs.org).
2. No app do Claude, abra Configurações > Desenvolvedor > Editar configuração.
3. Cole o trecho do seu sistema, salve e siga o passo 2.

Windows, com o arquivo vazio ou só com `{}`:

```json
{
  "mcpServers": {
    "portal-uerjbotz": {
      "command": "cmd",
      "args": ["/c", "npx", "-y", "https://uerjbotz.github.io/mcp/portal-mcp.tgz?v=0.3.0"]
    }
  }
}
```

macOS:

```json
{
  "mcpServers": {
    "portal-uerjbotz": {
      "command": "npx",
      "args": ["-y", "https://uerjbotz.github.io/mcp/portal-mcp.tgz?v=0.3.0"]
    }
  }
}
```

**Se o arquivo já tiver conteúdo**, não cole um segundo bloco `{ }`: o arquivo deixa de funcionar. Coloque só a parte
`"mcpServers": { ... }` dentro das chaves que já existem, separada por vírgula. Se já houver `mcpServers`, acrescente
apenas o item `"portal-uerjbotz"` dentro dele. Na dúvida, peça para alguém de computação.

</details>

#### O que dá para pedir

- Criar, editar, mover, comentar e excluir tarefas.
- Criar páginas e escrever nelas, no seu Início e nas áreas que você pode editar.
- Guardar links favoritos no seu Início.
- Ver e mudar eventos, nas agendas em que o portal grava.
- Consultar membros, áreas, projetos e disponibilidade.

Mudar membros, áreas e projetos não dá: eles vêm da planilha da equipe.

### 2. Se você usa a IA pelo navegador ou pelo celular

**Ainda não dá.** O Claude e o ChatGPT abertos no navegador não conseguem rodar um programa no seu computador, e este
MCP precisa disso. Enquanto isso, há duas saídas:

- instalar no computador o app de uma IA que aceite MCP e seguir a parte 1; ou
- usar o [portal](https://uerjbotz.github.io/portal/) direto, que funciona no navegador e no celular.

Uma versão que funcione pela internet está anotada como ideia para o futuro, ainda sem data.

### Se algo não der certo

| O que acontece                                | O que fazer                                                                                            |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| A IA diz que não tem as ferramentas do portal | Feche o programa por completo e abra de novo. Na primeira vez o download pode demorar: tente mais uma. |
| "Ninguém entrou ainda"                        | Peça "entre no portal".                                                                                |
| "Não está na lista de acesso"                 | Fale com a capitania e confira se entrou com o e-mail certo.                                           |
| "A porta 5173 está ocupada"                   | Feche o portal que estiver rodando no computador e tente de novo.                                      |
| A mudança não aparece                         | Atualize o portal (tecla F5).                                                                          |
| A IA avisa que há versão nova                 | Peça "atualize o MCP do portal" e reabra o programa.                                                   |

### Cuidados

- Confira antes de aprovar uma exclusão. Tarefa e comentário apagados não voltam.
- O que a IA lê, inclusive nomes de membros, passa pela empresa dona dela.
- O login fica na pasta `.portal-uerjbotz` do seu usuário. Não envie esse arquivo a ninguém.
- Em computador compartilhado, peça "saia do portal" ao terminar.

### Atualizar ou remover

**Atualizar:** na configuração, troque o número depois de `?v=` pelo de
[versao.txt](https://uerjbotz.github.io/mcp/versao.txt) e reabra o programa. **Remover:** apague o item
`portal-uerjbotz` da configuração.

Versão atual: `0.3.0`.

## Sobre este repositório

Tudo aqui é gerado automaticamente a partir do repositório de desenvolvimento da equipe. **Não edite aqui**: a próxima
publicação apaga a mudança.
