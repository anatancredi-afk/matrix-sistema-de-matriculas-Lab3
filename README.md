
# 🎓 Matrix - Sistema de Matrículas

O Matrix é um sistema web de matrículas acadêmicas desenvolvido para facilitar o gerenciamento de alunos, professores, cursos, disciplinas e inscrições semestrais.

O sistema possui interfaces específicas para alunos, professores e secretaria, permitindo que cada usuário acesse as funcionalidades correspondentes ao seu perfil.

---

## 🚧 Status do Projeto

![Status](https://img.shields.io/badge/Status-Protótipo%20funcional-brightgreen)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white)

---

## 📚 Índice

- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Regras de Negócio](#-regras-de-negócio)
- [Histórias de Usuário](#-histórias-de-usuário)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Modelagem UML](#-modelagem-uml)
- [Instalação e Execução](#-instalação-e-execução)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Testes](#-testes)
- [Limitações e Melhorias Futuras](#-limitações-e-melhorias-futuras)
- [Documentações Utilizadas](#-documentações-utilizadas)
- [Uso de Inteligência Artificial](#-uso-de-inteligência-artificial)
- [Autores](#-autores)
- [Licença](#-licença)

---

## 🔗 Links Úteis

- [Diagrama de Casos de Uso](docs/casos-de-uso.pdf)
- [Diagrama de Classes](docs/diagrama-de-classes.pdf)
- [Supabase](https://supabase.com/)
- [Bootstrap](https://getbootstrap.com/)
- [Repositório da disciplina](https://github.com/joaopauloaramuni/desenvolvimento-de-interfaces-web)

---

## 📝 Sobre o Projeto

O Matrix foi desenvolvido como parte do Laboratório 03 da disciplina de Desenvolvimento de Interfaces Web, do curso de Ciência da Computação da Pontifícia Universidade Católica de Minas Gerais (PUC Minas).

O projeto tem como objetivo desenvolver um protótipo funcional de um sistema de matrículas acadêmicas, utilizando tecnologias web e conceitos de modelagem de software.

A aplicação busca organizar o processo de matrícula semestral, permitindo que a secretaria gerencie os dados acadêmicos, os alunos realizem suas inscrições nas disciplinas disponíveis e os professores consultem os alunos matriculados em suas respectivas turmas.

O desenvolvimento contempla a criação de interfaces web, persistência de dados, autenticação de usuários, controle de acesso, aplicação de regras de negócio e elaboração de diagramas UML.

---

## ✨ Funcionalidades Principais

### 🔐 Autenticação

- Login utilizando e-mail e senha.
- Identificação do perfil do usuário autenticado.
- Redirecionamento para a interface correspondente ao perfil.
- Controle de acesso às páginas do sistema.
- Logout.

### 🎓 Aluno

- Consultar disciplinas disponíveis para seu curso.
- Selecionar o semestre acadêmico.
- Consultar informações das disciplinas e vagas disponíveis.
- Realizar matrícula em disciplinas de primeira opção.
- Realizar matrícula em disciplinas alternativas.
- Consultar suas matrículas.
- Cancelar matrículas durante o período permitido.
- Confirmar a inscrição no semestre.
- Acompanhar o status das matrículas.

### 👨‍🏫 Professor

- Consultar as disciplinas sob sua responsabilidade.
- Consultar os alunos com matrículas confirmadas em suas disciplinas.
- Visualizar informações dos alunos matriculados.

### 🏫 Secretaria

- Cadastrar, consultar, editar e excluir alunos.
- Cadastrar, consultar, editar e excluir professores.
- Cadastrar, consultar, editar e excluir cursos.
- Cadastrar, consultar, editar e excluir disciplinas.
- Vincular alunos aos respectivos cursos.
- Vincular professores às disciplinas.
- Consultar o currículo por curso e semestre.
- Definir períodos de matrícula.
- Encerrar períodos de matrícula.
- Aplicar as regras de cancelamento de disciplinas com número insuficiente de alunos.

### 💰 Sistema de Cobranças

- Representação da integração com um sistema externo de cobranças.
- Simulação da notificação após a confirmação da inscrição do aluno.

A integração financeira é representada por uma mensagem de confirmação, sem processamento real de pagamentos.

---

## 📋 Regras de Negócio

| Código | Regra |
|--------|-------|
| RN01 | Todo usuário deve possuir uma conta para acessar o sistema. |
| RN02 | Cada usuário possui um dos três perfis: aluno, professor ou secretaria. |
| RN03 | Cada curso possui nome, quantidade de créditos e pode estar associado a várias disciplinas. |
| RN04 | O aluno pode realizar até quatro matrículas de primeira opção por semestre. |
| RN05 | O aluno pode realizar até duas matrículas alternativas por semestre. |
| RN06 | Cada disciplina permite no máximo 60 inscrições não canceladas. |
| RN07 | As matrículas, confirmações e cancelamentos devem ocorrer dentro do período de matrícula definido. |
| RN08 | Uma disciplina com menos de três matrículas confirmadas é desativada no encerramento do período. |
| RN09 | O aluno pode se matricular somente em disciplinas ativas vinculadas ao seu curso. |
| RN10 | O aluno não pode possuir duas matrículas na mesma disciplina. |
| RN11 | As matrículas podem apresentar os status pendente, confirmada ou cancelada. |
| RN12 | O professor pode consultar os alunos matriculados nas disciplinas sob sua responsabilidade. |
| RN13 | A secretaria é responsável pelo gerenciamento dos dados acadêmicos. |
| RN14 | A confirmação da inscrição apresenta uma simulação de notificação ao sistema de cobranças. |
| RN15 | Alunos e professores com vínculos acadêmicos não podem ser excluídos pela secretaria. |
| RN16 | Após o encerramento do período, matrículas pendentes e matrículas de disciplinas desativadas são canceladas. |

---

## 👥 Histórias de Usuário

### Autenticação

| ID | História de Usuário |
|----|---------------------|
| HU01 | Como usuário, quero realizar login para acessar as funcionalidades correspondentes ao meu perfil. |
| HU02 | Como usuário, quero realizar logout para encerrar minha sessão. |

### Aluno

| ID | História de Usuário |
|----|---------------------|
| HU03 | Como aluno, quero consultar as disciplinas disponíveis para identificar as opções de matrícula. |
| HU04 | Como aluno, quero realizar matrícula nas disciplinas de primeira opção para organizar meu semestre. |
| HU05 | Como aluno, quero selecionar disciplinas alternativas para possuir outras opções de matrícula. |
| HU06 | Como aluno, quero consultar minhas matrículas para acompanhar minhas inscrições. |
| HU07 | Como aluno, quero cancelar uma matrícula para alterar minha escolha durante o período permitido. |
| HU08 | Como aluno, quero confirmar minha inscrição para concluir o processo de matrícula no semestre. |

### Professor

| ID | História de Usuário |
|----|---------------------|
| HU09 | Como professor, quero consultar minhas disciplinas para conhecer as turmas sob minha responsabilidade. |
| HU10 | Como professor, quero consultar os alunos matriculados nas minhas disciplinas para acompanhar a composição das turmas. |

### Secretaria

| ID | História de Usuário |
|----|---------------------|
| HU11 | Como responsável pela secretaria, quero gerenciar os alunos para manter seus dados acadêmicos atualizados. |
| HU12 | Como responsável pela secretaria, quero gerenciar os professores para organizar o corpo docente. |
| HU13 | Como responsável pela secretaria, quero gerenciar os cursos para manter a estrutura acadêmica organizada. |
| HU14 | Como responsável pela secretaria, quero gerenciar as disciplinas para disponibilizá-las aos alunos. |
| HU15 | Como responsável pela secretaria, quero consultar o currículo do semestre para acompanhar as disciplinas oferecidas. |
| HU16 | Como responsável pela secretaria, quero definir o período de matrículas para controlar os prazos de inscrição. |
| HU17 | Como responsável pela secretaria, quero encerrar o período de matrículas para consolidar as inscrições e desativar disciplinas com número insuficiente de alunos. |

### Sistema de Cobranças

| ID | História de Usuário |
|----|---------------------|
| HU18 | Como responsável pelo setor financeiro, quero que o sistema de cobranças seja notificado após a confirmação da inscrição para possibilitar o processamento financeiro. |

A HU18 representa um requisito do sistema completo, cuja integração é simulada no protótipo.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end

- **HTML5:** estruturação das páginas.
- **CSS3:** estilização e identidade visual.
- **JavaScript:** implementação das funcionalidades e interações.
- **Bootstrap 5:** componentes visuais, formulários, tabelas e modais.

### 🖥️ Back-end

- **Supabase:** plataforma utilizada para disponibilizar os serviços de back-end.
- **PostgreSQL:** banco de dados relacional.
- **SQL e PL/pgSQL:** criação das tabelas, funções, políticas de acesso e regras de negócio.
- **Supabase Auth:** autenticação de usuários.
- **Supabase JavaScript SDK:** comunicação entre as interfaces e o banco de dados.
- **Supabase Edge Functions:** gerenciamento de contas de alunos e professores.
- **TypeScript:** implementação da Edge Function.

### ⚙️ Ferramentas de Desenvolvimento

- Visual Studio Code.
- Git.
- GitHub.
- Draw.io.
- Live Server.

---

## 🏗 Arquitetura

O Matrix possui uma arquitetura cliente-servidor, utilizando o Supabase como plataforma de serviços de back-end (Backend as a Service).

As interfaces foram desenvolvidas utilizando HTML, CSS, JavaScript e Bootstrap, enquanto o Supabase é responsável pela autenticação, persistência dos dados e execução das operações relacionadas ao banco de dados.

Não foi necessário desenvolver um servidor de back-end independente.

### Visão Geral da Arquitetura

```mermaid
flowchart TD
    U["Usuários do Matrix"] --> L["Interface de Login"]

    L --> A["Painel do Aluno"]
    L --> P["Painel do Professor"]
    L --> S["Painel da Secretaria"]

    A --> SDK["Supabase JavaScript SDK"]
    P --> SDK
    S --> SDK
    L --> SDK

    SDK --> AUTH["Supabase Auth"]
    SDK --> API["API e Funções SQL"]
    SDK --> EDGE["Edge Function"]

    AUTH --> DB[("PostgreSQL")]
    API --> DB
    EDGE --> AUTH
    EDGE --> DB
```

### Camada de Apresentação

Responsável pela interação com o usuário.

- `index.html`: página de login.
- `aluno.html`: painel do aluno.
- `professor.html`: painel do professor.
- `secretaria.html`: painel da secretaria.
- `css/style.css`: identidade visual do sistema.

### Camada de Aplicação

Responsável pelo comportamento das interfaces e comunicação com os serviços do Supabase.

- `login.js`: autenticação e redirecionamento.
- `aluno.js`: funcionalidades do aluno.
- `professor.js`: funcionalidades do professor.
- `secretaria.js`: gerenciamento acadêmico.
- `supabase.js`: configuração da conexão com o Supabase.

### Camada de Dados

Responsável pelo armazenamento das informações e aplicação das regras de negócio.

O PostgreSQL possui cinco tabelas principais:

| Tabela | Descrição |
|--------|-----------|
| usuarios | Armazena os dados e perfis dos usuários. |
| cursos | Armazena os cursos disponíveis. |
| disciplinas | Armazena as disciplinas, professores, cursos e semestres. |
| matriculas | Armazena as inscrições dos alunos nas disciplinas. |
| periodos_matricula | Armazena os períodos de matrícula de cada semestre. |

### Funções do Banco de Dados

| Função | Responsabilidade |
|--------|-----------------|
| perfil_atual() | Identificar o perfil do usuário autenticado. |
| validar_matricula() | Validar as regras de negócio antes de inserir uma matrícula. |
| consultar_disciplinas() | Consultar disciplinas e quantidade de inscritos. |
| realizar_matricula() | Registrar uma matrícula. |
| cancelar_matricula() | Cancelar uma matrícula durante o período permitido. |
| confirmar_matricula() | Confirmar as matrículas pendentes de um semestre. |
| encerrar_periodo() | Encerrar o período e aplicar as regras de cancelamento. |

### Edge Function

A função `gerenciar-usuarios` é responsável por realizar operações administrativas relacionadas às contas dos alunos e professores.

Por meio dessa função, a secretaria pode cadastrar, editar e excluir usuários sem precisar acessar diretamente o painel administrativo do Supabase.

A função utiliza permissões administrativas no ambiente do servidor, sem disponibilizar a chave privada no front-end.

### Segurança

O projeto utiliza os seguintes mecanismos de controle de acesso:

- Autenticação por e-mail e senha.
- Identificação dos perfis de usuário.
- Verificação de acesso às interfaces.
- Row Level Security (RLS) no PostgreSQL.
- Políticas de acesso às tabelas.
- Validação das operações por funções SQL.
- Execução de operações administrativas em uma Edge Function.

---

## 📐 Modelagem UML

A modelagem UML foi utilizada para representar a estrutura e o comportamento do sistema, auxiliando na organização das funcionalidades antes e durante a implementação.

### Diagrama de Casos de Uso

O diagrama representa as funcionalidades disponíveis e as interações entre os quatro atores:

- Aluno.
- Professor.
- Secretaria.
- Sistema de Cobranças.

O sistema de cobranças representa uma integração externa prevista nos requisitos, simulada no protótipo desenvolvido.

![Diagrama de Casos de Uso](assets/casos-de-uso.png)

### Diagrama de Classes

O diagrama de classes representa as principais entidades, seus atributos, operações e relacionamentos.

As classes identificadas são:

- Usuario
- Aluno
- Professor
- Secretaria
- Curso
- Disciplina
- Matricula
- PeriodoMatricula
- SistemaCobrancas

Aluno, Professor e Secretaria são especializações conceituais de Usuario. Na implementação do banco de dados, esses perfis são representados pelo atributo `perfil` da tabela `usuarios`.

Os métodos do diagrama representam operações do sistema, implementadas por meio de funções JavaScript, funções SQL e serviços do Supabase.

![Diagrama de Classes](assets/diagrama-de-classes.png)

### Evolução da Modelagem

Durante o desenvolvimento, os diagramas foram atualizados para representar as decisões tomadas na implementação do sistema.

As principais alterações foram:

- Adequação dos atributos das classes à estrutura do banco de dados.
- Representação dos perfis de usuário em uma única tabela.
- Inclusão dos atributos de semestre e disponibilidade das disciplinas.
- Representação do currículo pelas disciplinas vinculadas a um curso e semestre.
- Detalhamento do gerenciamento de alunos, professores, cursos e disciplinas.
- Inclusão da funcionalidade de logout.
- Identificação da integração com o sistema de cobranças como simulada.
- Atualização das operações relacionadas aos períodos de matrícula.

---

## 🔧 Instalação e Execução

### Pré-requisitos

- Navegador web atualizado.
- Visual Studio Code ou outro editor de código.
- Extensão Live Server ou outro servidor HTTP local.
- Conta e projeto configurado no Supabase.
- Conexão com a internet.

### 📦 Instalação de Dependências

O projeto não necessita da instalação de pacotes com npm.

As bibliotecas Bootstrap e Supabase JavaScript SDK são carregadas pelas páginas HTML por meio de CDN.

### 🔑 Configuração da Conexão

A conexão com o Supabase está localizada no arquivo `js/supabase.js`.

Para utilizar um projeto Supabase próprio, configure a URL e a chave pública:

```javascript
const supabaseUrl = "URL_DO_PROJETO";
const supabaseKey = "CHAVE_PUBLICA_DO_PROJETO";

const banco = supabase.createClient(
    supabaseUrl,
    supabaseKey
);
```

A chave utilizada no front-end deve ser a chave pública do projeto.

A chave `service_role`, utilizada para operações administrativas, deve permanecer exclusivamente no ambiente protegido do back-end.

### 💾 Inicialização do Banco de Dados

Para configurar um novo banco de dados:

1. Criar um projeto no Supabase.
2. Acessar a ferramenta SQL Editor.
3. Executar o arquivo `database/schema.sql`.
4. Executar o arquivo `database/02_api_functions.sql`.
5. Configurar as permissões administrativas necessárias para a Edge Function.
6. Criar a conta inicial da secretaria no Supabase Auth.
7. Inserir o perfil correspondente na tabela `usuarios`, utilizando o UUID da conta criada.
8. Implantar a Edge Function `gerenciar-usuarios`.
9. Configurar a conexão no arquivo `js/supabase.js`.

Após a configuração inicial, a secretaria poderá realizar o cadastro dos demais alunos e professores pela interface do sistema.

### ⚡ Como Executar a Aplicação

1. Clonar ou baixar o repositório do projeto.
2. Abrir a pasta do projeto no Visual Studio Code.
3. Conferir as configurações de conexão com o Supabase.
4. Abrir o arquivo `index.html`.
5. Selecionar a opção **Open with Live Server**.
6. Acessar o sistema pelo navegador.
7. Realizar login com uma conta cadastrada.

Não é necessário executar um servidor de back-end local, pois os serviços são disponibilizados pelo Supabase.

---

## 🚀 Deploy

O back-end do Matrix utiliza os serviços em nuvem do Supabase.

Como o front-end é composto por arquivos HTML, CSS e JavaScript, a aplicação pode ser publicada em serviços de hospedagem estática, como GitHub Pages, Vercel ou Netlify.

A execução do sistema depende da configuração correta da conexão com o Supabase e da disponibilidade de seus serviços.

---

## 📂 Estrutura de Pastas

```text
sistema-matricula/
│
├── css/
│   └── style.css
│
├── database/
│   ├── schema.sql
│   └── 02_api_functions.sql
│
├── assets/
│   ├── casos-de-uso.png
│   └── diagrama-de-classes.png
│
├── js/
│   ├── aluno.js
│   ├── login.js
│   ├── professor.js
│   ├── secretaria.js
│   └── supabase.js
│
├── aluno.html
├── index.html
├── professor.html
├── secretaria.html
└── README.md
```

### Organização dos Arquivos

| Pasta ou arquivo | Finalidade |
|------------------|-----------|
| css/ | Arquivos de estilização. |
| database/ | Scripts de criação do banco de dados e funções SQL. |
| docs/ | Documentação e diagramas UML. |
| js/ | Scripts responsáveis pelas funcionalidades do sistema. |
| index.html | Página inicial de autenticação. |
| aluno.html | Interface do aluno. |
| professor.html | Interface do professor. |
| secretaria.html | Interface administrativa da secretaria. |
| README.md | Documentação geral do projeto. |

---

## 🖼️ Demonstração

### Tela de Login

Permite que alunos, professores e secretaria acessem o sistema utilizando e-mail e senha.

### Painel do Aluno

Apresenta as disciplinas disponíveis, os limites de matrícula, as inscrições realizadas e as opções de confirmação e cancelamento.

### Painel do Professor

Apresenta as disciplinas vinculadas ao professor e permite visualizar os alunos com matrículas confirmadas.

### Painel da Secretaria

Permite gerenciar alunos, professores, cursos, disciplinas, currículos e períodos de matrícula.

---

## 🧪 Testes

A validação do sistema foi realizada por meio de testes manuais das interfaces e funcionalidades, utilizando contas com diferentes perfis.

### Cenários de Teste

| ID | Cenário | Resultado Esperado |
|----|---------|-------------------|
| CT01 | Login com credenciais válidas | Acesso ao painel correspondente ao perfil. |
| CT02 | Login com credenciais inválidas | Acesso negado. |
| CT03 | Cadastro de aluno | Usuário cadastrado no Supabase Auth e na tabela de usuários. |
| CT04 | Cadastro de professor | Professor disponível para vinculação às disciplinas. |
| CT05 | Cadastro de curso | Curso disponível no sistema. |
| CT06 | Cadastro de disciplina | Disciplina vinculada ao curso e semestre. |
| CT07 | Realização de matrícula | Matrícula registrada com status pendente. |
| CT08 | Quinta matrícula de primeira opção | Operação bloqueada. |
| CT09 | Terceira matrícula alternativa | Operação bloqueada. |
| CT10 | Matrícula em disciplina com 60 inscritos | Operação bloqueada. |
| CT11 | Matrícula fora do período permitido | Operação bloqueada. |
| CT12 | Cancelamento durante o período | Matrícula removida. |
| CT13 | Confirmação da inscrição | Matrículas pendentes passam para confirmadas. |
| CT14 | Consulta de alunos pelo professor | Exibição dos alunos com inscrições confirmadas. |
| CT15 | Encerramento com menos de três alunos confirmados | Disciplina desativada e matrículas canceladas. |
| CT16 | Encerramento com três ou mais alunos confirmados | Disciplina permanece ativa, caso esteja ativa anteriormente. |
| CT17 | Matrícula duplicada | Operação bloqueada. |
| CT18 | Exclusão de usuário com vínculos acadêmicos | Operação bloqueada. |
| CT19 | Logout | Sessão encerrada e retorno à página de login. |

Os cenários apresentados representam os comportamentos esperados conforme as funcionalidades e regras implementadas.

---

## 🔮 Limitações e Melhorias Futuras

O Matrix foi desenvolvido como um protótipo acadêmico funcional.

Algumas possibilidades de evolução são:

- Integração real com um sistema de cobranças.
- Recuperação de senha pela própria interface.
- Envio de notificações por e-mail.
- Geração de comprovantes de matrícula.
- Geração de relatórios acadêmicos.
- Implementação de testes automatizados.

---

## 📖 Documentações Utilizadas

- [MDN Web Docs - HTML](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
- [MDN Web Docs - CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
- [MDN Web Docs - JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [Bootstrap](https://getbootstrap.com/docs/5.3/)
- [Supabase](https://supabase.com/docs)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase JavaScript SDK](https://supabase.com/docs/reference/javascript/introduction)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [PostgreSQL](https://www.postgresql.org/docs/)
- [Draw.io](https://www.drawio.com/)

---

## 🤖 Uso de Inteligência Artificial

Durante o desenvolvimento do projeto, foram utilizadas ferramentas de Inteligência Artificial, como ChatGPT e Gemini, como apoio ao aprendizado, planejamento, implementação e documentação do sistema.

As sugestões fornecidas pelas ferramentas de Inteligência Artificial foram analisadas, testadas e adaptadas de acordo com os requisitos do trabalho e as necessidades do projeto, contribuindo para o aprendizado e a compreensão das tecnologias utilizadas.

---

## 👩‍💻 Autores

- Ana Luiza

### Informações Acadêmicas

| Informação | Descrição |
|------------|-----------|
| Instituição | Pontifícia Universidade Católica de Minas Gerais |
| Curso | Ciência da Computação |
| Período | 2º período |
| Disciplina | Desenvolvimento de Interfaces Web |
| Professor | Dr. João Paulo Aramuni |
| Trabalho | Laboratório 03 - Sistema de Matrículas |
| Ano | 2026 |

---

## 📄 Licença

Projeto desenvolvido para fins acadêmicos e educacionais.

Nenhuma licença de código aberto específica foi definida.

---

🎓 Matrix - Sistema de Matrículas

Ciência da Computação | PUC Minas | 2026