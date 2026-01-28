import { useSearchParams, useNavigate } from "react-router-dom";
import { ChevronLeftIcon } from "lucide-react";
import Title from "../components/Title.jsx";
import Button from "../components/Button.jsx";

function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    // Adicionado 'flex' e 'justify-center' para centralizar o conteúdo horizontalmente
    <div className="h-screen w-screen bg-indigo-950 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        {/* Cabeçalho com botão na esquerda e título centralizado */}
        <div className="flex items-center relative mb-6 gap-2">
          <Button onClick={() => navigate(-1)}>
            <ChevronLeftIcon />
          </Button>

          <Title>Detalhes da Tarefa</Title>
        </div>

        {/* Card de detalhes */}
        <div className="bg-slate-300 p-4 rounded-md shadow-lg">
          <h2 className="text-xl font-bold text-slate-800 mb-2">{title}</h2>
          <p className="text-slate-800 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}

export default TaskPage;
