# Parallelizing Node.js Operations

A high-performance Node.js application that demonstrates efficient data migration between MongoDB and PostgreSQL using parallel processing with Node.js worker threads.

## 🇺🇸 English

### Overview

This project showcases a scalable approach to transferring large volumes of data between MongoDB and PostgreSQL databases using Node.js clustering capabilities. It leverages multiple CPU cores to process data in parallel, significantly improving performance for data-intensive operations.

### Features

- **Parallel Processing**: Utilizes Node.js child processes to distribute workload across multiple CPU cores
- **Database Migration**: Efficiently transfers data from MongoDB to PostgreSQL
- **Progress Tracking**: Real-time CLI progress bar to monitor data migration
- **TypeScript Support**: Full TypeScript implementation for better code quality and developer experience

### Prerequisites

- Node.js v20.x
- Docker and Docker Compose
- MongoDB
- PostgreSQL

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Alexssmusica/parallelizing-nodejs.git
cd parallelizing-nodejs
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file with the following variables:
```bash
# MongoDB Configuration
MONGO_USER=root
MONGO_PASSWORD=root
MONGO_HOST=host.docker.internal
MONGO_PORT=27017

# PostgreSQL Configuration
POSTGRES_USER=user
POSTGRES_HOST=host.docker.internal
POSTGRES_DB=school
POSTGRES_PASSWORD=user
POSTGRES_PORT=5432
```

4. Start the databases using Docker:
```bash
docker-compose up -d
```

### Usage

1. Seed the MongoDB database with sample data:
```bash
npm run seed
```
This will create 1,000,000 student records in MongoDB.

2. Run the data migration:
```bash
npm run dev
```
or for production:
```bash
npm run build
npm start
```

### How It Works

1. **Database Setup**: The application connects to both MongoDB and PostgreSQL databases.
2. **Worker Initialization**: Creates a cluster of worker processes based on available CPU cores (N-1).
3. **Data Pagination**: Retrieves data from MongoDB in batches (4000 items per page).
4. **Parallel Processing**: Distributes these batches across worker processes using a round-robin algorithm.
5. **Data Migration**: Each worker process inserts its assigned data into PostgreSQL.
6. **Progress Monitoring**: Tracks and displays migration progress in real-time.
7. **Completion Verification**: Confirms that all records were successfully transferred.

### Project Structure

- `src/index.ts`: Main application entry point
- `src/cluster.ts`: Manages the worker processes and distribution logic
- `src/db.ts`: Database connection and operation handlers
- `src/background-task.ts`: Worker process implementation
- `src/seed.ts`: Database seeding utility

### Performance

The application is optimized to utilize available system resources efficiently. By distributing the workload across multiple CPU cores, it achieves significantly faster data processing compared to single-threaded approaches.

---

## 🇧🇷 Português

### Visão Geral

Este projeto demonstra uma abordagem escalável para transferir grandes volumes de dados entre bancos de dados MongoDB e PostgreSQL usando os recursos de clustering do Node.js. Ele aproveita múltiplos núcleos de CPU para processar dados em paralelo, melhorando significativamente o desempenho para operações intensivas de dados.

### Funcionalidades

- **Processamento Paralelo**: Utiliza processos filhos do Node.js para distribuir a carga de trabalho em múltiplos núcleos de CPU
- **Migração de Banco de Dados**: Transfere dados eficientemente do MongoDB para o PostgreSQL
- **Acompanhamento de Progresso**: Barra de progresso CLI em tempo real para monitorar a migração de dados
- **Suporte a TypeScript**: Implementação completa em TypeScript para melhor qualidade de código e experiência do desenvolvedor

### Pré-requisitos

- Node.js v20.x
- Docker e Docker Compose
- MongoDB
- PostgreSQL

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/Alexssmusica/parallelizing-nodejs.git
cd parallelizing-nodejs
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo .env com as seguintes variáveis:
```bash
# Configuração do MongoDB
MONGO_USER=root
MONGO_PASSWORD=root
MONGO_HOST=host.docker.internal
MONGO_PORT=27017

# Configuração do PostgreSQL
POSTGRES_USER=user
POSTGRES_HOST=host.docker.internal
POSTGRES_DB=school
POSTGRES_PASSWORD=user
POSTGRES_PORT=5432
```

4. Inicie os bancos de dados usando Docker:
```bash
docker-compose up -d
```

### Uso

1. Popule o banco de dados MongoDB com dados de exemplo:
```bash
npm run seed
```
Isso criará 1.000.000 de registros de estudantes no MongoDB.

2. Execute a migração de dados:
```bash
npm run dev
```
ou para produção:
```bash
npm run build
npm start
```

### Como Funciona

1. **Configuração do Banco de Dados**: A aplicação se conecta aos bancos de dados MongoDB e PostgreSQL.
2. **Inicialização de Workers**: Cria um cluster de processos workers baseado nos núcleos de CPU disponíveis (N-1).
3. **Paginação de Dados**: Recupera dados do MongoDB em lotes (4000 itens por página).
4. **Processamento Paralelo**: Distribui esses lotes entre processos workers usando um algoritmo round-robin.
5. **Migração de Dados**: Cada processo worker insere seus dados atribuídos no PostgreSQL.
6. **Monitoramento de Progresso**: Acompanha e exibe o progresso da migração em tempo real.
7. **Verificação de Conclusão**: Confirma que todos os registros foram transferidos com sucesso.

### Estrutura do Projeto

- `src/index.ts`: Ponto de entrada principal da aplicação
- `src/cluster.ts`: Gerencia os processos workers e a lógica de distribuição
- `src/db.ts`: Conexões e manipuladores de operações de banco de dados
- `src/background-task.ts`: Implementação do processo worker
- `src/seed.ts`: Utilitário para popular o banco de dados

### Desempenho

A aplicação é otimizada para utilizar os recursos do sistema de forma eficiente. Ao distribuir a carga de trabalho em vários núcleos de CPU, ela alcança um processamento de dados significativamente mais rápido em comparação com abordagens de thread única.
