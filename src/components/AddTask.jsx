import { useState } from "react";
import Input from "./Input.jsx";
import Button from "./Button.jsx";
import { CircleCheckBig } from "lucide-react";

function AddTask({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <h2 className="text-xl text-indigo-950 font-bold text-left flex items-center gap-2">
        <CircleCheckBig />
        Adicionar Nova Tarefa
      </h2>
      <Input
        type="text"
        placeholder="Título da tarefa"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      ></Input>
      <Input
        type="text"
        placeholder="Descrição da tarefa"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      ></Input>
      <Button
        onClick={() => {
          //verificar se o título e a descrição não estão vazios
          if (!title.trim() || !description.trim()) {
            return alert(
              "Por favor, preencha o título e a descrição da tarefa.",
            );
          }
          onAddTaskSubmit(title, description);
          setTitle("");
          setDescription("");
        }}
      >
        Adicionar Tarefa
      </Button>
    </div>
  );
}
export default AddTask;
