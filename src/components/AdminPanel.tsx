/**
 * Пример защищённого компонента.
 */

import type { CurrentUser } from "../types";

interface AdminPanelProps {
  title: string;
  currentUser?: CurrentUser | null;
}

function AdminPanel({ title, currentUser }: AdminPanelProps) {
  return (
    <div className="panel">
      <h2 className="panel__title">{title}</h2>
      <p className="panel__text">Добро пожаловать в админскую панель.</p>
      <p className="panel__text">
        Роли пользователя: {currentUser?.roles.join(", ")}
      </p>
    </div>
  );
}

export default AdminPanel;
