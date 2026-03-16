import type { CurrentUser } from "../types";

interface AdminPanelProps {
  currentUser?: CurrentUser | null;
  title: string;
}

/**
 * Пример защищённого компонента.
 */

function AdminPanel({ title, currentUser }: AdminPanelProps) {
  return (
    <div>
      <h2>{title}</h2>
      <p>Админская панель</p>
      <p>Роли пользователя: {currentUser?.roles.join(", ")}</p>
    </div>
  );
}

export default AdminPanel;
