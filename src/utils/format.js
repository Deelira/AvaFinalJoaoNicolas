// Formatação de valores exibidos na tela (pt-BR).

export function formatarPreco(valor) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(Number(valor) || 0);
}

// Recebe "YYYY-MM-DD" e devolve "DD/MM/YYYY" sem problema de fuso horário.
export function formatarData(iso) {
  if (!iso) return "";
  const [ano, mes, dia] = String(iso).slice(0, 10).split("-");
  return `${dia}/${mes}/${ano}`;
}

export const STATUS_LABEL = {
  pendente: "Pendente",
  aceito: "Aceito",
  recusado: "Recusado",
  concluido: "Concluído",
  cancelado: "Cancelado",
};
