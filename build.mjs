import * as esbuild from 'esbuild' // сборщик: превращает JSX и CSS в файлы, понятные браузеру
import { cp, rm } from 'node:fs/promises' // функции Node.js для копирования и удаления папок

const prod = process.argv.includes('--prod') // true, если запущена финальная сборка (npm run build)
const preview = process.argv.includes('--preview') // true, если нужно показать готовую сборку (npm run preview)
const outdir = prod ? 'dist/build' : 'public/build' // куда складывать собранные JS и CSS

if (prod) { // подготовка папки только для финальной сборки
  await rm('dist', { recursive: true, force: true }) // удаляем старую сборку, чтобы не осталось мусора
  await cp('public', 'dist', { recursive: true, filter: (src) => !src.startsWith('public/build') && !src.startsWith('public\\build') }) // копируем HTML и картинки без временных файлов
} // конец подготовки

const options = { // общие настройки сборщика
  entryPoints: ['src/main.jsx'], // главный файл, с которого начинается приложение
  bundle: true, // объединяем все импорты в один файл
  outdir, // папка для результата
  jsx: 'automatic', // позволяет писать JSX без ручного импорта React
  external: ['../images/*'], // картинки из CSS не встраиваем: они уже лежат в public/images
  minify: prod, // сжимаем код только в финальной сборке
  sourcemap: !prod, // карты кода помогают искать ошибки во время разработки
  define: { 'process.env.NODE_ENV': JSON.stringify(prod ? 'production' : 'development') }, // сообщаем React, в каком режиме он работает
  logLevel: 'info', // выводим в терминал понятные сообщения о сборке
} // конец настроек

if (preview) { // режим просмотра готовой сборки
  const ctx = await esbuild.context({ logLevel: 'info' }) // пустой контекст: нужен только веб-сервер
  await ctx.serve({ servedir: 'dist', host: '127.0.0.1', port: 4173 }) // раздаём папку dist по адресу localhost:4173
} else if (prod) { // режим финальной сборки
  await esbuild.build(options) // собираем проект один раз и завершаем работу
} else { // режим разработки
  const ctx = await esbuild.context(options) // создаём «живой» контекст сборки
  await ctx.watch() // пересобираем проект при каждом сохранении файла
  await ctx.serve({ servedir: 'public', host: '127.0.0.1', port: 5173 }) // запускаем локальный сайт на localhost:5173
} // конец выбора режима
