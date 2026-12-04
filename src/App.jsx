import { useState } from 'react' // хук React для хранения изменяемых данных
import Header from './components/Header.jsx' // шапка сайта
import Hero from './components/Hero.jsx' // первый экран
import About from './components/About.jsx' // блок о кофейне
import Menu from './components/Menu.jsx' // меню с вкладками
import Cart from './components/Cart.jsx' // боковая панель заказа
import Gallery from './components/Gallery.jsx' // галерея атмосферы
import Faq from './components/Faq.jsx' // частые вопросы
import Booking from './components/Booking.jsx' // окно бронирования
import Footer from './components/Footer.jsx' // подвал сайта

export default function App() { // главный компонент, собирающий страницу
  const [cart, setCart] = useState({}) // корзина в виде { id товара: количество }
  const [cartOpen, setCartOpen] = useState(false) // открыта ли панель заказа
  const [bookingOpen, setBookingOpen] = useState(false) // открыто ли окно бронирования
  const count = Object.values(cart).reduce((sum, n) => sum + n, 0) // общее число товаров для значка в шапке

  const change = (id, step) => setCart((old) => { // увеличивает или уменьшает количество товара
    const next = { ...old, [id]: Math.min(20, (old[id] || 0) + step) } // копия корзины с новым количеством, не больше 20
    if (next[id] <= 0) delete next[id] // убираем позицию, если её количество стало нулевым
    return next // отдаём React новую корзину
  }) // конец функции изменения корзины

  const book = () => setBookingOpen(true) // открывает окно бронирования

  return ( // описываем, что показать на экране
    <>{/* пустая обёртка, не создающая лишний тег */}
      <Header count={count} onCart={() => setCartOpen(true)} onBook={book} />{/* шапка со счётчиком и кнопками */}
      <main>{/* основное содержимое страницы */}
        <Hero onBook={book} />{/* первый экран */}
        <About />{/* о кофейне */}
        <Menu cart={cart} onAdd={(id) => change(id, 1)} />{/* меню с добавлением в заказ */}
        <Gallery />{/* атмосфера */}
        <Faq />{/* вопросы */}
      </main>{/* конец основного содержимого */}
      <Footer onBook={book} />{/* подвал с контактами */}
      <Cart open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} onChange={change} />{/* панель заказа */}
      <Booking open={bookingOpen} onClose={() => setBookingOpen(false)} />{/* окно брони */}
    </> /* конец пустой обёртки */
  ) // конец разметки
} // конец компонента App
