import React from 'react';
import { Heading } from '../../components/common/Heading';
import { Button } from '../../components/common/Button';
import { ProductCard } from '../../components/common/ProductCard';
import './Home.css';

// High-resolution fashion editorial imagery (Unsplash curada de luxo / editorial)
const FEATURED_PRODUCTS = [
  {
    id: 'eleve-01',
    title: 'Sobretudo Estruturado Noir',
    subtitle: 'Edição Limitada • 01',
    price: 'R$ 4.850',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'eleve-02',
    title: 'Camisa Algodão Egípcio Monocromática',
    subtitle: 'Essencial • 02',
    price: 'R$ 1.920',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'eleve-03',
    title: 'Calça Alfaiataria Corte Reto',
    subtitle: 'Arquitetural • 03',
    price: 'R$ 2.600',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'eleve-04',
    title: 'Blazer Oversized Lã Fria',
    subtitle: 'Couture • 04',
    price: 'R$ 5.400',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
  },
];

export function Home() {
  return (
    <div className="home-page">
      {/* Editorial Hero Section */}
      <section className="hero">
        <div className="container hero__container">
          <span className="label-caps hero__label">Coleção Outono / Inverno 2026</span>
          <Heading as="h1" size="display-xl" className="hero__title">
            O LUXO ATRAVÉS DO ESPAÇO E DA FORMA.
          </Heading>
          <p className="hero__description">
            ÉLEVÉ redefine a alfaiataria contemporânea com precisão arquitetônica, minimalismo de alto contraste e materiais nobres selecionados.
          </p>
          <div className="hero__actions">
            <Button variant="primary" size="lg">
              Explorar Coleção
            </Button>
            <Button variant="text" size="lg">
              Ver Manifesto
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="featured-section container">
        <div className="featured-section__header">
          <div>
            <span className="label-caps">Destaques da Temporada</span>
            <Heading as="h2" size="lg" className="featured-section__title">
              Seleção Editorial
            </Heading>
          </div>
          <Button variant="outline" size="sm">
            Ver Todos
          </Button>
        </div>

        <div className="products-grid">
          {FEATURED_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Manifesto Banner */}
      <section className="manifesto-banner">
        <div className="container manifesto-banner__container">
          <span className="label-caps">Filosofia de Design</span>
          <Heading as="h2" size="lg" className="manifesto-banner__title">
            "Cada linha é intencional. Onde o excesso recua, a verdadeira elegância emerge."
          </Heading>
        </div>
      </section>
    </div>
  );
}
