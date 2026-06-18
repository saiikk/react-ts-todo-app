import type { Todo } from "../types/TodoItemType";
import EditForm from "./EditForm";
import { useTodos } from "../hooks/useTodos";

type Props = {
    todo: Todo
    isEditing: boolean
    onToggle: (id: number) => void
    onEdit: (id: number) => void
    onDelete: (id: number) => void
    onSave: (id: number, newText: string) => void
}

function TodoItem({ todo, onToggle, isEditing, onEdit, onDelete, onSave }: Props) {
    const { filteredTodos, filter, setFilter } = useTodos()
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div>
            <h2>未完了</h2>
                <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => onToggle(todo.id)}
                />
                {isEditing
                    ? <EditForm todo={todo} onSave={onSave} />
                    :
                    <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
                        {todo.text}
                    </span>
                }

                <button onClick={() => onEdit(todo.id)}>編集</button>
                {todo.done && (
                    <button onClick={() => onDelete(todo.id)}>削除</button>
                )}
            </div>
            <div>
            <h2>すべて</h2>
                <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => onToggle(todo.id)}
                />
                {isEditing
                    ? <EditForm todo={todo} onSave={onSave} />
                    :
                    <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
                        {todo.text}
                    </span>
                }

                <button onClick={() => onEdit(todo.id)}>編集</button>
                {todo.done && (
                    <button onClick={() => onDelete(todo.id)}>削除</button>
                )}
            </div>
            <div>
            <h2>完了</h2>
                <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => onToggle(todo.id)}
                />
                {isEditing
                    ? <EditForm todo={todo} onSave={onSave} />
                    :
                    <span style={{ textDecoration: todo.done ? 'line-through' : 'none' }}>
                        {todo.text}
                    </span>
                }

                <button onClick={() => onEdit(todo.id)}>編集</button>
                {todo.done && (
                    <button onClick={() => onDelete(todo.id)}>削除</button>
                )}
            </div>
        </div>
    )
}

export default TodoItem