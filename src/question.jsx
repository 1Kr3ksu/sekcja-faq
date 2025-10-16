import { useState } from 'react';

// Dane FAQ - 
const faqData = [
  {
    id: 1,
    question: "Jak mogę złożyć zamówienie?",
    answer: "Aby złożyć zamówienie, wybierz interesujące Cię produkty, dodaj je do koszyka i przejdź do płatności. Proces jest prosty i intuicyjny."
  },
  {
    id: 2,
    question: "Jakie są dostępne metody płatności?",
    answer: "Akceptujemy płatności kartą kredytową, debetową, BLIK, przelewy tradycyjne oraz PayPal. Wszystkie płatności są bezpieczne i szyfrowane."
  },
  {
    id: 3,
    question: "Ile trwa dostawa?",
    answer: "Standardowa dostawa trwa 2-3 dni robocze. Oferujemy również ekspresową dostawę w 24 godziny za dodatkową opłatą."
  },
  {
    id: 4,
    question: "Jak wygląda zwrot produktu?",
    answer: "Zwrot produktu jest możliwy w ciągu 30 dni od zakupu – bez podawania przyczyny. Ważne, aby produkt był w oryginalnym stanie i zapakowany w oryginalne opakowanie."
  },
  {
    id: 5,
    question: "Jak skontaktować się z obsługą klienta?",
    answer: "Możesz skontaktować się z nami przez email: kontakt@firma.pl, telefon: 123-456-789 lub chat na stronie. Pracujemy od poniedziałku do piątku 8:00-18:00."
  }
];

// Komponent pojedynczego pytania FAQ
function FAQItem({ item, isOpen, onToggle }) {
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={onToggle}>
        <span>{item.question}</span>
        <span className="faq-icon">{isOpen ? '−' : '+'}</span>
      </button>
      {isOpen && (
        <div className="faq-answer">
          <p>{item.answer}</p>
        </div>
      )}
    </div>
  );
}


// Główny komponent FAQ
function FAQ() {
  // Stan przechowuje ID aktualnie otwartego pytania (null = żadne nie jest otwarte)
  const [openItemId, setOpenItemId] = useState(null);

  // Funkcja do przełączania widoczności odpowiedzi
  const handleToggle = (itemId) => {
    // Jeśli kliknięte pytanie jest już otwarte, zamknij je
    // Jeśli inne pytanie jest otwarte, otwórz nowe i zamknij poprzednie
    setOpenItemId(openItemId === itemId ? null : itemId);
  };

  return (
    <div className="faq-container">
      <h2 className="faq-title">Najczęściej zadawane pytania</h2>
      <div className="faq-list">
        {faqData.map((item) => (
          <FAQItem
            key={item.id}
            item={item}
            isOpen={openItemId === item.id}
            onToggle={() => handleToggle(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default FAQ;