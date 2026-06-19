import { useState } from "react";
import type { Todo } from "../types/Todo";

type Props = {
  todo: Todo;
  onSave: (id: number, newText: string) => void;
};

function EditForm({ todo, onSave }: Props) {
  const [inputText, setInputText] = useState(todo.text);

  return (
    <span>
      <input value={inputText} onChange={(e) => setInputText(e.target.value)} />
      <button onClick={() => onSave(todo.id, inputText)}>保存</button>
    </span>
  );
}

export default EditForm;
