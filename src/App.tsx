import { useTodos } from "./hooks/useTodos";
import "./App.css";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const {
    todos,
    editingId,
    handleAdd,
    handleToggle,
    handleDelete,
    handleEdit,
    handleSave,
  } = useTodos();

  return (
    <>
      <TodoForm onAdd={handleAdd} />
      <TodoList
        todos={todos}
        editingId={editingId}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onEdit={handleEdit}
        onSave={handleSave}
      />
    </>
  );
}

export default App;
