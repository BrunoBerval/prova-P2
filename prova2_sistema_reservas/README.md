# 🍽️ Paris 7 - Sistema de Reservas de Mesa

> Projeto de avaliação prática (Prova 2) desenvolvido para a disciplina de Desenvolvimento Web III da FATEC.

O **Paris 7** é um sistema completo de gerenciamento de reservas para um restaurante de alta gastronomia. A aplicação permite registrar, visualizar, atualizar e cancelar reservas, além de gerenciar a disposição e a capacidade das mesas do salão.

## 🚀 Tecnologias Utilizadas

O projeto adota uma arquitetura Full-Stack, separando as responsabilidades entre uma API robusta e uma interface de usuário responsiva.

**Backend:**
* [Node.js](https://nodejs.org/) & [TypeScript](https://www.typescriptlang.org/)
* [Express](https://expressjs.com/) para o roteamento da API REST.
* [MongoDB](https://www.mongodb.com/) como banco de dados NoSQL (banco de dados: `reserva`).
* [Mongoose](https://mongoosejs.com/) para modelagem dos dados e conexão.
* [Dotenv](https://github.com/motdotla/dotenv) para gerenciamento de variáveis de ambiente.

**Frontend:**
* HTML5, CSS3 e Vanilla JavaScript.
* Design responsivo com paleta de cores sofisticada (Dark theme com detalhes em dourado).
* Mapa Visual Interativo para gestão de disponibilidade das mesas em tempo real.

## 📋 Regras de Negócio e Funcionalidades

O sistema foi construído aplicando regras estritas de gerenciamento de espaço e horários:

1. **Gestão de Conflitos:** O sistema bloqueia a criação de duas reservas para a mesma mesa no mesmo horário.
2. **Duração e Antecedência:** Toda reserva possui uma duração padrão de 1h30m e deve ser feita com, no mínimo, 1 hora de antecedência do horário atual.
3. **Validação de Capacidade:** A mesa selecionada precisa comportar obrigatoriamente a quantidade de pessoas solicitada.
4. **Ciclo de Vida da Reserva (Status):**
   * `agendada` (reservado)
   * `ocupado` (no horário atual)
   * `finalizado` (horário encerrado)
   * `cancelado` (removida pelo usuário)
5. **Mapa Visual das Mesas:** Interface gráfica indicando o status das mesas por cores:
   * 🟢 **Verde:** Disponível
   * 🟡 **Amarelo:** Reservado
   * 🔴 **Vermelho:** Ocupado

## 🛣️ Rotas da API

A API expõe os seguintes endpoints principais:

**Mesas (`/mesas`)**
* `POST /mesas` - Cadastra uma nova mesa.
* `GET /mesas` - Lista todas as mesas cadastradas.
* `GET /mesas/:id` - Busca os detalhes de uma mesa específica.
* `GET /mesas/capacidade/:capacidade` - Filtra mesas pela capacidade mínima de pessoas.
* `PUT /mesas/:id` - Atualiza as informações de uma mesa.
* `DELETE /mesas/:id` - Remove uma mesa do sistema.

**Reservas (`/reservas`)**
* `POST /reservas` - Cria uma nova reserva validando as regras de negócio.
* `PATCH /reservas/:id/cancelar` - Altera o status da reserva para cancelada.

## ⚙️ Como Executar o Projeto Localmente

**Pré-requisitos:**
* Node.js instalado.
* Instância do MongoDB rodando (localmente via Docker/WSL 2 ou através do MongoDB Atlas).

**Passo a passo:**

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/paris7-reservas.git](https://github.com/seu-usuario/paris7-reservas.git)
   cd paris7-reservas
