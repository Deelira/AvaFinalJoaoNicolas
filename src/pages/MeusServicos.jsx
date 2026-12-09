import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { servicosApi } from "../api.js";
import { formatarPreco } from "../utils/format.js";

export default function MeusServicos() {
  const [servicos, setServicos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    servicosApi
      .meus()
      .then(setServicos)
      .catch((err) => setErro(err.message))
      .finally(() => setCarregando(false));
  }, []);

  if (carregando) {
    return <p className="loading">Carregando seus serviços...</p>;
  }

  return (
    <section>
      <h1>Meus serviços</h1>
      <p className="muted">Os serviços que você oferece no ConectaServ.</p>

      {erro && <p className="alert alert-error">{erro}</p>}

      {servicos.length === 0 ? (
        <p className="empty">
          Você ainda não cadastrou nenhum serviço.{" "}
          <Link to="/servicos/novo">Cadastre o primeiro</Link>.
        </p>
      ) : (
        <div className="grid">
          {servicos.map((servico) => (
            <article className="card" key={servico.id}>
              <h2>{servico.titulo}</h2>
              <p>{servico.descricao}</p>
              <p className="price">{formatarPreco(servico.preco)}</p>
            </article>
          ))}
        </div>
      )}

      <p>
        <Link to="/servicos/novo" className="btn btn-primary">
          Cadastrar novo serviço
        </Link>
      </p>
    </section>
  );
}
