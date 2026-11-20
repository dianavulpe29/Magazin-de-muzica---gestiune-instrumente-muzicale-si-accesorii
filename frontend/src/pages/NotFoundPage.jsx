import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="panel" data-testid="not-found">
      <h2>404 - Pagina nu există</h2>
      <p className="info">Adresa accesată nu corespunde niciunei pagini din aplicație.</p>
      <Link to="/">Înapoi la inventarul de produse</Link>
    </section>
  );
}