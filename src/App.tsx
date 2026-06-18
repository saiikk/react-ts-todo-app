import TodoForm from './components/TodoForm'
import TodoItem from './components/TodoItem'
import { useTodos } from './hooks/useTodos'
import Header from './layouts/Header'
import "./App.css"
import "./styles/main.css"
import Footer from './layouts/Footer'

function App() {
  const {
    todos,
    editingId,
    handleAdd,
    handleToggle,
    handleDelete,
    handleEdit,
    handleSave
  } = useTodos()

  return (
    <>
    <Header />
      <TodoForm onAdd={handleAdd} />
      <div className='container'>
      {todos.map((todo) => (
        <TodoItem
          todo={todo}
          isEditing={editingId === todo.id}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onSave={handleSave}
        />
      ))}
      </div>
       <Footer />
    </>
  )
}

export default App
