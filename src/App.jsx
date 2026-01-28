import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { v4 } from "uuid";
import Title from "./components/Title.jsx";
import SearchTask from "./components/Search.jsx";

function App() {
  //estado das tarefas, se não tiver nada no localStorage, começa com array vazio
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  useEffect(() => {
    //carregar as tarefas do localStorage
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  /*usando react para interagir com API externa para pegar tarefas iniciais
  useEffect(() => {
    const fetchTasks = async () => {
      chamar a API para buscar tarefas iniciais - limite de 5 tarefas
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5",
        {
          method: "GET",
        },
      );
      pegar dados que ela retorna
      const data = await response.json();
      armazenar os dados no states
      setTasks(data);
    };
    fetchTasks();
  }, []); */

  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) => {
      //preciso atualizar a tarefa com o id igual ao taskId
      if (task.id === taskId) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      //não preciso atualizar essa tarefa
      return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  const [search, setSearch] = useState("");

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  function onSearchChange(searchTerm) {
    setSearch(searchTerm);
  }

  return (
    <div className="w-screen h-screen bg-indigo-950 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de Tarefas</Title>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <SearchTask onSearchChange={onSearchChange} />
        <Tasks
          tasks={filteredTasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
