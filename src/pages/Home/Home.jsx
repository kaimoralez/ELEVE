import React from 'react';
import { Heading } from '../../components/common/Heading';
import { Button } from '../../components/common/Button';
import { ProductCard } from '../../components/common/ProductCard';
import './Home.css';

// High-resolution architectural fashion editorial imagery matching the user design reference
const HERO_IMAGE = 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=2000&q=85';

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
      {/* Full-bleed Architectural Hero Banner */}
      <section className="hero-fullscreen">
        <div 
          className="hero-fullscreen__bg" 
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="hero-fullscreen__overlay" />

        <div className="container hero-fullscreen__container">
          <div className="hero-fullscreen__content">
            <Heading as="h1" size="display-xl" className="hero-fullscreen__title">
              Outono/Inverno '26 <br />
              — A Essência
            </Heading>

            <div className="hero-fullscreen__actions">
              <Button variant="text" size="lg" className="hero-fullscreen__btn">
                EXPLORAR A COLEÇÃO &rarr;
              </Button>
            </div>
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
