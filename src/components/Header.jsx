import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react' // доступное раскрывающееся меню
import { FiMenu, FiShoppingBag, FiX } from 'react-icons/fi' // иконки меню, пакета и крестика
import { NAV } from '../data.js' // список ссылок навигации

export default function Header({ count, onCart, onBook }) { // шапка получает счётчик и обработчики кнопок
  return ( // разметка шапки
    <Disclosure as="header" className="header">{/* контейнер, который помнит, открыто ли мобильное меню */}
      {({ close }) => ( // получаем функцию закрытия меню
        <>{/* обёртка для двух соседних блоков */}
          <div className="wrap header-row">{/* строка шапки по центру страницы */}
            <a href="#top" className="logo"><img src="./images/logo-light.png" alt="keenwiix" /></a>{/* логотип, ведущий наверх */}
            <nav className="nav" aria-label="Основная навигация">{/* меню для больших экранов */}
              {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}{/* создаём ссылки из списка */}
            </nav>{/* конец меню */}
            <div className="header-actions">{/* группа кнопок справа */}
              <button className="btn btn-small hide-mobile" onClick={onBook}>Забронировать</button>{/* кнопка брони на больших экранах */}
              <button className="icon-btn" onClick={onCart} aria-label={`Мой заказ, товаров: ${count}`}>{/* кнопка открытия заказа */}
                <FiShoppingBag />{/* иконка пакета */}
                {count > 0 && <span className="badge">{count}</span>} {/* значок с количеством, если заказ не пуст */}
              </button>{/* конец кнопки заказа */}
              <DisclosureButton className="icon-btn burger" aria-label="Меню">{/* кнопка мобильного меню */}
                {({ open }) => (open ? <FiX /> : <FiMenu />)}{/* крестик, если открыто, иначе «бургер» */}
              </DisclosureButton>{/* конец кнопки меню */}
            </div>{/* конец группы кнопок */}
          </div>{/* конец строки шапки */}
          <DisclosurePanel className="mobile-nav">{/* выпадающее меню для телефона */}
            {NAV.map(([href, label]) => <a key={href} href={href} onClick={() => close()}>{label}</a>)}{/* ссылки, закрывающие меню после нажатия */}
            <button className="btn" onClick={() => { close(); onBook() }}>Забронировать столик</button>{/* закрываем меню и открываем бронь */}
          </DisclosurePanel>{/* конец мобильного меню */}
        </> /* конец обёртки */
      )}{/* конец функции отрисовки */}
    </Disclosure> /* конец шапки */
  ) // конец разметки
} // конец компонента
