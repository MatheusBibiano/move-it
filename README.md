# ⚡ Move.it

O **Move.it** é uma aplicação web que une a técnica de produtividade **Pomodoro** com gamificação para incentivar a prática de exercícios físicos e pausas ativas ao longo do dia de trabalho ou estudos. À medida que você completa ciclos de foco, novos desafios físicos são propostos e, ao realizá-los, você acumula pontos de experiência (XP) para subir de nível.

---

## 📸 Demonstração da Interface

![Move.it Screenshot](./public/screenshot.png)

---

## 🚀 Funcionalidades Principais

*   **⏱️ Cronômetro Pomodoro Personalizado:** Ciclos de foco ajustáveis (configuração padrão de 25 minutos) para gerenciar seu tempo produtivamente.
*   **👤 Configuração de Perfil:** Tela de boas-vindas para primeiro acesso onde o usuário define seu nome e carrega seu avatar (via upload de arquivo ou importação automática do perfil do GitHub).
*   **🎮 Sistema de Gamificação (XP & Level):** 
    *   Ganho de XP ao completar desafios de alongamento, postura e fadiga visual.
    *   Sistema dinâmico de level-up com cálculo de XP necessário para subir de nível.
    *   Modais de conquistas e animações de evolução.
*   **🔔 Notificações Visuais e Sonoras:** Avisos integrados com som de notificação para alertar sobre o término do ciclo e a chegada de novos desafios.
*   **🌓 Tema Escuro e Claro (Dark/Light Mode):** Suporte completo a temas com detecção automática da preferência do sistema operacional e alternância manual instantânea.
*   **📱 Design Responsivo:** Interface otimizada e responsiva construída com classes utilitárias modernas do Tailwind CSS v4 para desktops, tablets e dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

Este projeto foi construído utilizando as seguintes tecnologias e bibliotecas:

*   **[React](https://react.dev/):** Biblioteca principal para construção da interface de usuário em SPA.
*   **[TypeScript](https://www.typescriptlang.org/):** Tipagem estática para maior previsibilidade e segurança de código.
*   **[Vite](https://vite.dev/):** Ferramenta de build extremamente rápida e servidor de desenvolvimento otimizado.
*   **[Tailwind CSS v4](https://tailwindcss.com/):** Framework utilitário de CSS para estilização rápida, responsiva e suporte nativo ao dark mode.
*   **[Lucide React](https://lucide.dev/):** Pacote de ícones vetoriais modernos e limpos.
*   **[js-cookie](https://github.com/js-cookie/js-cookie):** Gerenciamento e persistência de cookies no lado do cliente para armazenar progresso de nível, XP e desafios resolvidos.

---

## 📂 Estrutura do Projeto

A organização de diretórios do projeto é simples e modular:

```text
├── public/                 # Recursos estáticos (imagens, ícones e áudios)
│   ├── icons/              # Ícones específicos
│   ├── logo-full.svg       # Logotipo principal
│   └── notification.mp3    # Som de aviso de fim de ciclo
├── src/
│   ├── components/         # Componentes React reutilizáveis
│   │   ├── ChallengeBox    # Caixa de exibição do desafio atual ou estado vazio
│   │   ├── CompletedChallenges # Contador de desafios concluídos
│   │   ├── Countdown       # Cronômetro e botões de controle
│   │   ├── ExperienceBar   # Barra de progresso de XP
│   │   ├── Profile         # Informações do usuário, nível e botão de configurações
│   │   └── ProfileSetup    # Tela de boas-vindas e onboarding do usuário
│   ├── contexts/           # Provedores de contexto para estado global
│   │   ├── ChallengesContext # Estado de conquistas, nível, desafios e cookies
│   │   └── CountdownContext  # Estado do timer e controle do tempo
│   ├── styles/             # Estilização global do Tailwind CSS
│   ├── utils/              # Funções utilitárias auxiliares
│   ├── App.tsx             # Componente raiz do aplicativo
│   └── main.tsx            # Ponto de entrada do React
├── tsconfig.json           # Configurações do compilador TypeScript
└── vite.config.ts          # Configurações de build do Vite
```

---

## 📦 Como Instalar e Rodar Localmente

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina. O projeto possui um arquivo `yarn.lock`, indicando o uso preferencial do gerenciador de pacotes **Yarn**, mas você também pode usar o **npm**.

### 1. Clonar o repositório
```bash
git clone https://github.com/MatheusBibiano/MoveIt.git
cd MoveIt
```

### 2. Instalar as dependências
Usando Yarn:
```bash
yarn install
```
Ou usando npm:
```bash
npm install
```

### 3. Rodar em ambiente de desenvolvimento
Usando Yarn:
```bash
yarn dev
```
Ou usando npm:
```bash
npm run dev
```
Após rodar o comando, acesse a URL local fornecida no terminal (geralmente `http://localhost:5173`) para visualizar a aplicação em seu navegador.

### 4. Compilar para produção
Para gerar o build de produção otimizado:
Usando Yarn:
```bash
yarn build
```
Ou usando npm:
```bash
npm run build
```
Os arquivos de produção serão gerados na pasta `/dist`.

---

## 📄 Licença

Este projeto está licenciado sob a licença MIT - consulte o arquivo [LICENSE](./LICENSE) para obter detalhes.
