import { useState } from 'react'
import type { Todo } from '../types/TodoItemType'

type Props = {
  todo: Todo
  onSave: (id: number, newText: string) => void
}

function EditForm({ todo, onSave }: Props) {
  const [text, setText] = useState(todo.text)

  return (
    <span>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => onSave(todo.id, text)}>保存</button>
    </span>
  )
}

export default EditForm