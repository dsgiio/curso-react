import Input from "./Input";
import { Search } from "lucide-react";

function SearchTask({ onSearchChange }) {
  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <h2 className="text-xl text-indigo-950 font-bold text-left flex items-center gap-2">
        <Search />
        Pesquisar Tarefas
      </h2>
      <Input
        type="text"
        placeholder="Pesquisar tarefas..."
        onChange={(event) => onSearchChange(event.target.value)}
      ></Input>
    </div>
  );
}

export default SearchTask;
