import { FiMapPin, FiPhone, FiClock } from 'react-icons/fi' // иконки контактов

export default function Footer({ onBook }) { // подвал сайта
  return ( // разметка подвала
    <footer className="footer">{/* тёмный нижний блок */}
      <div className="wrap footer-grid">{/* две колонки */}
        <div>{/* левая колонка */}
          <img src="./images/logo-light.png" alt="keenwiix" className="footer-logo" />{/* логотип */}
          <p>Заходите греться.</p>{/* слоган */}
          <button className="btn" onClick={onBook}>Забронировать столик</button>{/* повторный призыв к действию */}
        </div>{/* конец левой колонки */}
        <ul>{/* список контактов (демо-данные) */}
          <li><FiMapPin /> Омск, адрес кофейни (укажите свой)</li>{/* адрес-заглушка */}
          <li><FiPhone /> Телефон (укажите свой)</li>{/* телефон-заглушка */}
          <li><FiClock /> Ежедневно 8:00–22:00</li>{/* часы работы */}
        </ul>{/* конец списка */}
      </div>{/* конец колонок */}
      <p className="wrap copy">© {new Date().getFullYear()} keenwiix</p>{/* копирайт с текущим годом */}
    </footer> /* конец подвала */
  ) // конец разметки
} // конец компонента
