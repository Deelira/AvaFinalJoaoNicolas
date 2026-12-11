import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// Envolve rotas que exigem login E tipo "admin".
// Sem login, volta para /login; logado mas sem ser admin, volta para /.
export default function AdminRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="loading">Carregando...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.tipo !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}
