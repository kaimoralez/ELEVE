import React from 'react';
import { Heading } from '../../common/Heading';
import { Button } from '../../common/Button';
import { useCart } from '../../../context/CartContext';
import './ProductCard.css';

/**
 * Reusable Product Card Component
 * 
 * @param {Object} props
 * @param {Object} props.product - Product object
 * @param {string} props.product.id - Unique ID
 * @param {string} props.product.title - Product name
 * @param {string} props.product.subtitle - Category / collection subtitle
 * @param {string} props.product.price - Formatted price string
 * @param {string} [props.product.image] - Image placeholder or URL
 */
export function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { title, subtitle, price, image } = product;

  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        {image ? (
          <img src={image} alt={title} className="product-card__image" loading="lazy" />
        ) : (
          <div className="product-card__placeholder">
            <span className="label-caps">{title}</span>
          </div>
        )}
      </div>

      <div className="product-card__info">
        <div>
          <span className="label-caps product-card__subtitle">{subtitle}</span>
          <Heading as="h3" size="sm" className="product-card__title">
            {title}
          </Heading>
        </div>
        <div className="product-card__footer">
          <span className="product-card__price">{price}</span>
          <Button variant="outline" size="sm" onClick={() => addToCart(product)}>
            Adicionar
          </Button>
        </div>
      </div>
    </article>
  );
}
