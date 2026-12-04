import { createRoot } from 'react-dom/client' // функция React, которая запускает приложение в браузере
import App from './App.jsx' // главный компонент сайта
import './styles.css' // подключаем все стили

createRoot(document.getElementById('root')).render(<App />) // находим блок #root и рисуем в нём сайт
