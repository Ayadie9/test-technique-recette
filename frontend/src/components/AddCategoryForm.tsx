import { useState } from "react";

interface AddCategoryFormProps {
  onSubmit: (name: string, description: string) => void;
}

function AddCategoryForm({ onSubmit }: AddCategoryFormProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    onSubmit(name, description);
    setName("");
    setDescription("");
  }

  return (
    <form className="question-form" onSubmit={handleSubmit}>
      <h3>Ajouter une catégorie</h3>
      <input
        type="text"
        placeholder="Nom de la catégorie"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button type="submit">Créer</button>
    </form>
  );
}

export default AddCategoryForm;