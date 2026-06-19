import { useState } from "react";

type Props = {
  onAdd: (text: string) => void;
};

function TodoForm({ onAdd }: Props) {
  const [inputText, setInputText] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputText(e.target.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (inputText.trim() === "") return;
    onAdd(inputText);
    setInputText("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={inputText}
        onChange={handleChange}
        placeholder="タスクを追加してください"
      />
      <button type="submit">追加</button>
    </form>
  );
}

export default TodoForm;
