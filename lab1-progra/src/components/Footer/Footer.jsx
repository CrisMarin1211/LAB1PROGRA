import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-links">
        <div className="footer-column">
          <h4>Acerca de Nintendo (en inglés)</h4>
          <a href="#">Responsabilidad social corporativa</a>
        </div>
        <div className="footer-column">
          <h4>Tienda</h4>
          <a href="#">Juegos</a>
          <a href="#">Equipo</a>
          <a href="#">Ofertas y ventas</a>
          <a href="#">Nintendo Switch Online</a>
        </div>
        <div className="footer-column">
          <h4>Asistencia</h4>
          <a href="#">Nintendo Switch 2</a>
          <a href="#">Nintendo Switch</a>
          <a href="#">Cuenta Nintendo</a>
          <a href="#">Apps y otros productos</a>
          <a href="#">Reparación</a>
          <a href="#">Reciclaje de productos Nintendo</a>
          <a href="#">Garantía</a>
          <a href="#">Información de productos de terceros</a>
          <a href="#">Reembolsos y devoluciones</a>
        </div>
        <div className="footer-column">
          <h4>Padres</h4>
          <a href="#">Información para padres</a>
          <a href="#">Control parental</a>
        </div>
        <div className="footer-column">
          <h4>Privacidad</h4>
          <a href="#">Política de privacidad</a>
          <a href="#">Cookies y anuncios basados en intereses</a>
        </div>
        <div className="footer-column">
          <h4>Comunidad</h4>
          <a href="#">Directrices de la comunidad</a>
          <a href="#">Seguridad en línea</a>
        </div>
        <div className="footer-column">
          <h4>Documentos y Política</h4>
          <a href="#">Precauciones de salud y seguridad</a>
        </div>
      </div>

      <div className="footer-social">
        <img src="https://pbs.twimg.com/media/GyC88-HWMAE-fiq?format=png&name=240x240" alt="facebook" />
        <img src="https://pbs.twimg.com/media/GyC859lXMAA31S_?format=png&name=240x240" alt="instagram" />
        <img src="https://pbs.twimg.com/media/GyC84bhXsAAZ3NQ?format=png&name=240x240" alt="twitter" />
      </div>

      <div className="footer-bottom">
        <p>
          © Nintendo. Los juegos son propiedad de sus respectivos dueños.
          Nintendo of America Inc. La sede se encuentra en Redmond, Washington,
          EE. UU.
        </p>
        <div className="footer-bottom-links">
          <a href="#">Contáctanos</a>
          <a href="#">Condiciones de Uso</a>
          <span><img src="https://flagcdn.com/w40/co.png" alt="bandera colombia" />Español (Colombia) </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
