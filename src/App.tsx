import { useState } from "react";
import AdminPanel from "./components/AdminPanel";
import { withAuthorization } from "./hoc/withAuthorization";
import type { CurrentUser } from "./types";

/**
 * Корневой компонент приложения.
 * Управляет текущим пользователем и демонстрирует работу HOC.
 */

const AdminPanelWithAuthorization = withAuthorization(AdminPanel, ["admin"]);

function App() {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>({
    roles: ["user"],
  });

  const loginAsUser = (): void => {
    setCurrentUser({ roles: ["user"] });
  };

  const loginAsAdmin = (): void => {
    setCurrentUser({ roles: ["admin"] });
  };

  const logout = (): void => {
    setCurrentUser(null);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>HOC withAuthorization</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button type="button" onClick={loginAsUser}>
          Войти как user
        </button>

        <button type="button" onClick={loginAsAdmin}>
          Войти как admin
        </button>

        <button type="button" onClick={logout}>
          Выйти
        </button>
      </div>

      <AdminPanelWithAuthorization
        currentUser={currentUser}
        title="Раздел администратора"
      />
    </div>
  );
}

export default App;
