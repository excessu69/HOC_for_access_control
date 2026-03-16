/**
 * Корневой компонент приложения.
 * Управляет текущим пользователем и демонстрирует работу HOC.
 */

import { useState } from "react";
import "./App.css";
import AdminPanel from "./components/AdminPanel";
import { withAuthorization } from "./hoc/withAuthorization";
import type { CurrentUser } from "./types";

const AdminPanelWithAuth = withAuthorization(AdminPanel, ["admin"]);

function App() {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>({
    roles: ["user"],
  });

  return (
    <div className="app">
      <div className="app__card">
        <h1 className="app__title">HOC for access control</h1>

        <div className="app__controls">
          <button
            type="button"
            className="app__button"
            onClick={() => setCurrentUser({ roles: ["user"] })}
          >
            Войти как user
          </button>

          <button
            type="button"
            className="app__button"
            onClick={() => setCurrentUser({ roles: ["admin"] })}
          >
            Войти как admin
          </button>
        </div>

        <AdminPanelWithAuth
          currentUser={currentUser}
          title="Админский раздел"
        />
      </div>
    </div>
  );
}

export default App;
