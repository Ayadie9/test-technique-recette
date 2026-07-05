import { useState } from "react";
import type { Category } from "../types";

interface CategoryAccordionProps {
  category: Category;
}

function CategoryAccordion({ category }: CategoryAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="collapsible">
      <button className="collapsible-header" onClick={() => setIsOpen(!isOpen)}>
        <span>{category.name}</span>
        <span>{isOpen ? "▲" : "▼"}</span>
      </button>

      {isOpen && (
        <div className="collapsible-body">
          <p className="category-description">{category.description}</p>

          {category.questions.length === 0 ? (
            <p>Aucune question dans cette catégorie.</p>
          ) : (
            <ul className="question-list">
              {category.questions.map((q) => (
                <li key={q.id} className="question-item">
                  <strong>{q.question}</strong>
                  <p>{q.answer}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default CategoryAccordion;