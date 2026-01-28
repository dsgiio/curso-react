# 📝 Gerenciador de Tarefas (Task Manager)

Este projeto é uma aplicação de gerenciamento de tarefas, desenvolvida para consolidar e aplicar conceitos fundamentais do ecossistema **React**. 
O objetivo principal foi colocar em prática a arquitetura baseada em componentes, o gerenciamento de estados e a navegação dinâmica entre páginas.

## 🚀 Tecnologias Utilizadas

* **React** (Vite)
* **Tailwind CSS** (Estilização responsiva e moderna)
* **React Router DOM** (Navegação entre rotas)
* **Lucide React** (Biblioteca de ícones)
* **UUID** (Geração de IDs únicos para as tarefas)

## 💡 Conceitos de React Aplicados

Durante o desenvolvimento, foram implementados padrões essenciais que demonstram o domínio da biblioteca:

* **Componentização:** Divisão da interface em componentes reutilizáveis e independentes como `Button`, `Input`, `Title` e `SearchTask`.
* **Hooks (`useState` & `useEffect`):** * Uso de `useState` para gerenciar a lista de tarefas e o termo de pesquisa em tempo real.
    * Uso de `useEffect` para persistência de dados no `localStorage`, garantindo que as informações não sejam perdidas ao recarregar a página.
* **Props & State Lifting:** Aplicação da técnica de "elevação de estado" para permitir que o componente de busca (`SearchTask`) filtre a lista exibida no componente de tarefas (`Tasks`) através do componente pai (`App`).
* **Navegação SPA:** Implementação de rotas para transição suave entre a visualização geral e a página de detalhes da tarefa.
* **Query Params:** Passagem de dados complexos entre telas utilizando parâmetros de busca na URL (`URLSearchParams`).
* **Imutabilidade:** Manipulação de estados utilizando métodos como `.map()` para atualizações e `.filter()` para remoção, respeitando o ciclo de vida do React.

## 🛠️ Funcionalidades

* **Criação:** Adição de tarefas com título e descrição detalhada.
* **Status:** Possibilidade de marcar tarefas como concluídas com feedback visual (tachado).
* **Exclusão:** Remoção de itens da lista de forma simples.
* **Pesquisa Dinâmica:** Barra de busca que filtra as tarefas por título enquanto o usuário digita.
* *Persistência Local:** Sincronização automática com o navegador através do LocalStorage.
* **Detalhes:** Página exclusiva para visualizar a descrição completa de cada atividade.
