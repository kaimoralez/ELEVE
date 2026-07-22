import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import './Header.css';

export function Header() {
  const { cartTotalCount, toggleCart } = useCart();

  return (
    <header className="header">
      <div className="container header__container">
        <Link to="/" className="header__brand">
          ÉLEVÉ
        </Link>

        <nav className="header__nav">
          <Link to="/" className="header__link label-caps">
            Home
          </Link>
          <Link to="/colecao" className="header__link label-caps">
            Coleção
          </Link>
          <Link to="/editorial" className="header__link label-caps">
            Editorial
          </Link>
        </nav>

        <div className="header__actions">
          <button onClick={toggleCart} className="header__cart-btn label-caps" aria-label="Ver sacola">
            Sacola ({cartTotalCount})
          </button>
        </div>
      </div>
    </header>
  );
}
