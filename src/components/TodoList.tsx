import type { Todo } from "../types/Todo";
import TodoItem from "./TodoItem";

type Props = {
  todos: Todo[];
  editingId: number | null;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number) => void;
  onSave: (id: number, newText: string) => void;
};

function TodoList({
  todos,
  editingId,
  onToggle,
  onDelete,
  onEdit,
  onSave,
}: Props) {
  return (
    <>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          isEditing={editingId === todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onSave={onSave}
        />
      ))}
    </>
  );
}

export default TodoList;
