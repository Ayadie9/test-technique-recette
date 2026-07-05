import { useState } from "react";
import type { Category } from "../types";

interface AddQuestionFormProps {
  categories: Category[];
  onSubmit: (categoryId: number, question: string, answer: string) => void;
}

function AddQuestionForm({ categories, onSubmit }: AddQuestionFormProps) {
  const [categoryId, setCategoryId] = useState<number | "">("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (categoryId === "" || !question.trim() || !answer.trim()) return;

    onSubmit(Number(categoryId), question, answer);
    setQuestion("");
    setAnswer("");
  }

  return (
    <form className="question-form" onSubmit={handleSubmit}>
      <h3>Ajouter une question</h3>

      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value === "" ? "" : Number(e.target.value))}
      >
        <option value="">-- Choisir une catégorie --</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Question"
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />

      <textarea
        placeholder="Réponse"
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
      />

      <button type="submit">Ajouter</button>
    </form>
  );
}

export default AddQuestionForm;