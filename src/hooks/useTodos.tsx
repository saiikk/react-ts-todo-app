import { useState } from "react";
import type { Todo, FilterMenu } from "../types/TodoItemType";

export function useTodos() {
    // Todo配列宣言と編集ID宣言
    const [todos, setTodos] = useState<Todo[]>([])
    const [editingId, setEditingId] = useState<number | null>(null)
    const [filter, setFilter] = useState<FilterMenu>('active')

    const filteredTodos = todos.filter((todo) => {
        if (filter === 'active') return !todo.done
        if (filter === 'done') return todo.done
        return true  // 'all'
    })

    // Todo追加処理
    const handleAdd = (text: string) => {
        const newTodo: Todo = { id: Date.now(), text, done: false }
        setTodos((prev) => [...prev, newTodo])
    }

    // Todoステータス変更
    const handleToggle = (id: number) => { 
        setTodos((prev) =>
            prev.map((todo) => todo.id === id ? { ...todo, done: !todo.done} : todo)
        )
    }

    // Todo編集処理
    const handleEdit = (id: number) => {
        setEditingId(id)
    }

    // Todo編集後の保存処理
    const handleSave = (id: number, newText: string) => { 
        setTodos((prev) =>
            prev.map((todo) => todo.id === id ? { ...todo, text: newText} : todo)
        )
        setEditingId(null)
    }

    // Todo削除処理
    const handleDelete = (id: number) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id))
    }

   

    return { todos, filteredTodos, filter, setFilter, editingId, handleAdd, handleToggle, handleDelete, handleEdit, handleSave }
}