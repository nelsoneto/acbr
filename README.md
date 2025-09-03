# API de Consulta de CEP com ACBrLib e Fastify

Este é um projeto de exemplo que demonstra a criação de uma simples API  para consulta de Códigos de Endereçamento Postal (CEP) utilizando Node.js, Fastify e a biblioteca `@projetoacbr/acbrlib-cep-node`.

O objetivo é mostrar como integrar uma biblioteca nativa do ACBr (uma `.dll` no Windows ou `.so` no Linux) em uma aplicação web moderna com TypeScript.

## Tecnologias Utilizadas

- **Node.js**: Ambiente de execução JavaScript no servidor.
- **TypeScript**: Superset do JavaScript que adiciona tipagem estática.
- **Fastify**: Framework web de alta performance para Node.js.
- **@projetoacbr/acbrlib-cep-node**: Wrapper Node.js para a biblioteca nativa ACBrLibCEP.

## Pré-requisitos

Antes de começar, você precisará ter o seguinte instalado:

- Node.js (versão 18 ou superior recomendada)
- npm (geralmente vem com o Node.js)

Além disso, você precisa da biblioteca nativa do ACBrCEP:

- **Para Windows**: `ACBrCEP64.dll`
- **Para Linux**: `libacbrcep64.so`

**Importante:** A biblioteca nativa correspondente ao seu sistema operacional deve ser colocada dentro da pasta `dist/` após a compilação (ou na pasta `src/` para rodar em modo de desenvolvimento com `ts-node`).

## Instalação e Execução

1.  **Clone o repositório** (se aplicável) ou certifique-se de que está na pasta raiz do projeto.

2.  **Instale as dependências** do projeto com o npm:
    ```bash
    npm install
    ```

3.  **Adicione a biblioteca nativa**: Coloque o arquivo `ACBrCEP64.dll` ou `libacbrcep64.so` na pasta `src/`.

4.  **Inicie o servidor** em modo de desenvolvimento:
    ```bash
    npm run dev
    ```

5.  O servidor estará rodando e escutando na porta 3000. Você verá uma mensagem no console:
    `Servidor rodando em http://127.0.0.1:3000`

## Uso da API

A API expõe um único endpoint para a consulta de CEP.

### Buscar por CEP

- **Endpoint**: `GET /cep/:codigo`
- **Parâmetro**: `:codigo` - O CEP a ser consultado (apenas números).

- **Exemplo de Requisição:**
  ```bash
  curl http://localhost:3000/cep/01001000
  ```

- **Resposta de Sucesso (Status 200 OK):**
  A API retornará uma string no formato INI com os dados do endereço.
  ```ini
  [CEP]
  UF=SP
  Cidade=São Paulo
  Bairro=Sé
  TipoLogradouro=Praça
  Logradouro=da Sé
  Complemento=lado ímpar
  IBGE=3550308
  ```

- **Resposta de CEP Não Encontrado:**
  Se o CEP não for encontrado, a biblioteca retorna uma string indicando zero resultados. O código atual foi ajustado para tratar isso e retornar um erro 404.

- **Resposta de Erro do Servidor (Status 500 Internal Server Error):**
  Se ocorrer um erro inesperado (ex: o serviço de CEP está offline), a API retornará um objeto JSON com a mensagem de erro.