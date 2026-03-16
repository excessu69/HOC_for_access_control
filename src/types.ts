/**
 * Описывает текущего пользователя.
 */

export interface CurrentUser {
  roles: string[];
}

/**
 * Пропсы, необходимые для проверки доступа.
 */

export interface WithAuthorizationProps {
  currentUser?: CurrentUser | null;
}
