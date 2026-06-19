import type { Todo } from "../types/Todo";
import EditForm from "./EditForm";

type Props = {
  todo: Todo;
  isEditing: boolean;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
  onSave: (id: number, newText: string) => void;
};

function TodoItem({
  todo,
  isEditing,
  onToggle,
  onDelete,
  onEdit,
  onSave,
}: Props) {
  return (
    <div>
      <input
        type="checkbox"
        checked={todo.done}
        onChange={() => onToggle(todo.id)}
      />
      {isEditing ? (
        <EditForm todo={todo} onSave={onSave} />
      ) : (
        <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>
          {todo.text}
        </span>
      )}

      <button onClick={() => onEdit(todo.id)}>編集</button>
      {todo.done && <button onClick={() => onDelete(todo.id)}>削除</button>}
    </div>
  );
}

export default TodoItem;
