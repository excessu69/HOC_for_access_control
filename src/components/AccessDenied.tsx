/**
 * Заглушка, отображаемая при отсутствии доступа.
 */

function AccessDenied() {
  return (
    <div className="denied">У вас нет прав для просмотра этого раздела.</div>
  );
}

export default AccessDenied;
