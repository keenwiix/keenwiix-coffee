import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react' // вкладки с управлением с клавиатуры
import clsx from 'clsx' // удобно объединяет CSS-классы по условию
import { FiPlus } from 'react-icons/fi' // иконка «плюс»
import { CATEGORIES, MENU, money } from '../data.js' // категории, товары и формат цены

export default function Menu({ cart, onAdd }) { // меню получает корзину и функцию добавления
  return ( // разметка меню
    <section className="section menu" id="menu">{/* светлая секция меню */}
      <div className="wrap">{/* центральная колонка */}
        <p className="eyebrow">Меню</p>{/* надпись раздела */}
        <h2>Выберите, чем согреться</h2>{/* заголовок */}
        <TabGroup>{/* группа вкладок, помнит выбранную */}
          <TabList className="tabs">{/* ряд переключателей */}
            {CATEGORIES.map((c) => <Tab key={c} className="tab">{c}</Tab>)}{/* кнопка на каждую категорию */}
          </TabList>{/* конец переключателей */}
          <TabPanels>{/* содержимое вкладок */}
            {CATEGORIES.map((c) => ( // отдельная панель для каждой категории
              <TabPanel key={c} className="grid">{/* сетка товаров категории */}
                {MENU.filter((item) => item.cat === c).map((item) => ( // берём товары только этой категории
                  <article className="card" key={item.id}>{/* карточка товара */}
                    <img src={`./images/${item.img}.jpg`} alt={item.name} width="800" height="600" loading="lazy" />{/* картинка с отложенной загрузкой */}
                    <div className="card-body">{/* текстовая часть */}
                      <h3>{item.name}</h3>{/* название */}
                      <p>{item.text}</p>{/* описание */}
                      <div className="card-foot">{/* нижняя строка карточки */}
                        <strong>{money(item.price)}</strong>{/* цена */}
                        <button className={clsx('btn', 'btn-small', cart[item.id] && 'is-added')} onClick={() => onAdd(item.id)}>{/* кнопка меняет цвет, если товар уже в заказе */}
                          <FiPlus /> {cart[item.id] ? `В заказе: ${cart[item.id]}` : 'Добавить'} {/* подпись зависит от количества */}
                        </button>{/* конец кнопки */}
                      </div>{/* конец нижней строки */}
                    </div>{/* конец текстовой части */}
                  </article> /* конец карточки */
                ))}{/* конец перебора товаров */}
              </TabPanel> /* конец панели */
            ))}{/* конец перебора категорий */}
          </TabPanels>{/* конец содержимого */}
        </TabGroup>{/* конец вкладок */}
      </div>{/* конец колонки */}
    </section> /* конец секции */
  ) // конец разметки
} // конец компонента
