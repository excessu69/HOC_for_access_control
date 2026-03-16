import type { ComponentType } from "react";
import AccessDenied from "../components/AccessDenied";
import type { WithAuthorizationProps } from "../types";

/**
 * HOC для контроля доступа.
 * Оборачивает компонент и проверяет, имеет ли пользователь необходимые роли.
 */

export function withAuthorization<P extends object>(
  WrappedComponent: ComponentType<P & WithAuthorizationProps>,
  allowedRoles: string[],
) {
  function ComponentWithAuthorization(props: P & WithAuthorizationProps) {
    const { currentUser } = props;

    const hasAccess =
      currentUser?.roles.some((role) => allowedRoles.includes(role)) ?? false;

    if (!hasAccess) {
      return <AccessDenied />;
    }

    return <WrappedComponent {...props} />;
  }

  const wrappedName =
    WrappedComponent.displayName || WrappedComponent.name || "Component";

  ComponentWithAuthorization.displayName = `withAuthorization(${wrappedName})`;

  return ComponentWithAuthorization;
}
