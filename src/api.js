// src/api.js
// Camada de acesso à API do ConectaServ (Flask).
// Base: http://localhost:5000/api
// Autenticação por sessão (cookie): todo fetch usa credentials: "include",
// por isso o backend precisa liberar o CORS com supports_credentials=True
// para a origem http://localhost:5173 (ver API_CONTRACT.md).

const API_BASE = "http://localhost:5000/api";

async function request(path, { method = "GET", body } = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error(
      "Não foi possível conectar ao servidor. Verifique se o backend está rodando em http://localhost:5000."
    );
  }

  const contentType = response.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await response.json().catch(() => null)
    : null;

  if (!response.ok) {
    const erro = (data && data.erro) || `Erro ${response.status}`;
    const error = new Error(erro);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const authApi = {
  register: (dados) =>
    request("/auth/register", { method: "POST", body: dados }),
  login: (dados) => request("/auth/login", { method: "POST", body: dados }),
  logout: () => request("/auth/logout", { method: "POST" }),
  me: () => request("/auth/me"),
  tornarPrestador: () =>
    request("/auth/tornar-prestador", { method: "POST" }),
};

export const servicosApi = {
  catalogo: () => request("/servicos/catalogo"),
  meus: () => request("/servicos/meus"),
  porId: (id) => request(`/servicos/${id}`),
  criar: (dados) => request("/servicos", { method: "POST", body: dados }),
};

export const contratacoesApi = {
  criar: (dados) => request("/contratacoes", { method: "POST", body: dados }),
  minhas: () => request("/contratacoes/minhas"),
  recebidas: () => request("/contratacoes/recebidas"),
  atualizarStatus: (id, status) =>
    request(`/contratacoes/${id}`, { method: "PATCH", body: { status } }),
};

// Administração (só usuários com tipo "admin").
// Atenção: as contagens ficam em GET /api/admin (não /api/admin/contagens).
export const adminApi = {
  contagens: () => request("/admin"),
  usuarios: () => request("/admin/usuarios"),
  alterarTipo: (id, tipo) =>
    request(`/admin/usuarios/${id}/tipo`, {
      method: "PATCH",
      body: { tipo },
    }),
  excluirUsuario: (id) =>
    request(`/admin/usuarios/${id}`, { method: "DELETE" }),
  servicos: () => request("/admin/servicos"),
  excluirServico: (id) =>
    request(`/admin/servicos/${id}`, { method: "DELETE" }),
  contratacoes: () => request("/admin/contratacoes"),
  alterarStatus: (id, status) =>
    request(`/admin/contratacoes/${id}/status`, {
      method: "PATCH",
      body: { status },
    }),
};

export default request;
