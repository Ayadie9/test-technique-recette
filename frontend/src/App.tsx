import { useEffect, useState } from "react";
import "./App.css";
import type { Category, Question } from "./types";
import { addQuestion, createCategory, getCategories, searchQuestions } from "./api";
import SearchBar from "./components/SearchBar";
import CategoryAccordion from "./components/CategoryAccordion";
import AddQuestionForm from "./components/AddQuestionForm";
import AddCategoryForm from "./components/AddCategoryForm";

function App() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [searchResults, setSearchResults] = useState<Question[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect avec un tableau de dépendances vide [] = exécuté une seule
  // fois, au montage du composant (équivalent de componentDidMount).
  useEffect(() => {
    loadCategories();
  }, []);

  function loadCategories() {
    setLoading(true);
    getCategories()
      .then((data) => {
        setCategories(data);
        setError(null);
      })
      .catch(() => setError("Impossible de charger les catégories."))
      .finally(() => setLoading(false));
  }

  function handleSearch(query: string) {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }
    searchQuestions(query)
      .then((results) => setSearchResults(results))
      .catch(() => setError("Erreur pendant la recherche."));
  }

  function handleAddCategory(name: string, description: string) {
    createCategory(name, description)
      .then(() => loadCategories())
      .catch(() => setError("Impossible de créer la catégorie."));
  }

  function handleAddQuestion(categoryId: number, question: string, answer: string) {
    addQuestion(categoryId, question, answer)
      .then(() => loadCategories())
      .catch(() => setError("Impossible d'ajouter la question."));
  }

  return (
    <div className="app">
      <header>
        <h1>FAQ Manager</h1>
      </header>

      <main>
        <SearchBar onSearch={handleSearch} />

        {error && <p className="error">{error}</p>}
        {loading && <p>Chargement...</p>}

        {searchResults !== null ? (
          <div className="search-results">
            <h2>Résultats de recherche ({searchResults.length})</h2>
            {searchResults.length === 0 ? (
              <p>Aucun résultat.</p>
            ) : (
              <ul className="question-list">
                {searchResults.map((q) => (
                  <li key={q.id} className="question-item">
                    <strong>{q.question}</strong>
                    <p>{q.answer}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="category-list">
            {categories.map((cat) => (
              <CategoryAccordion key={cat.id} category={cat} />
            ))}
          </div>
        )}

        <AddCategoryForm onSubmit={handleAddCategory} />
        <AddQuestionForm categories={categories} onSubmit={handleAddQuestion} />
      </main>
    </div>
  );
}

export default App;