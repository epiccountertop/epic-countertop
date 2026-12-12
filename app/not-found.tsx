import { Header, Footer } from "../components/brand";
import Link from "next/link";
export default function NotFound() {
  return (
    <div className="shell">
      <Header />
      <main className="editorial" id="main">
        <h1>Page not found</h1>
        <p>
          Explore our <Link href="/service-areas">Florida service areas</Link>{" "}
          or <Link href="/free-estimate">request a free estimate</Link>.
        </p>
      </main>
      <Footer />
    </div>
  );
}
