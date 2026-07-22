import React from 'react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__container">
        <div className="footer__brand-col">
          <h2 className="footer__brand">ÉLEVÉ</h2>
          <p className="footer__tagline">Luxury Digital Experience & Architectural Fashion</p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <span className="label-caps footer__col-title">Navegação</span>
            <ul className="footer__list">
              <li><a href="/" className="footer__link">Home</a></li>
              <li><a href="/colecao" className="footer__link">Coleção 2026</a></li>
              <li><a href="/editorial" className="footer__link">Manifesto</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <span className="label-caps footer__col-title">Atendimento</span>
            <ul className="footer__list">
              <li><a href="#" className="footer__link">Private Concierge</a></li>
              <li><a href="#" className="footer__link">Agendamento</a></li>
              <li><a href="#" className="footer__link">FAQ & Políticas</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <span className="label-caps">© 2026 ÉLEVÉ System. Todos os direitos reservados.</span>
      </div>
    </footer>
  );
}
