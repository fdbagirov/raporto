## Локальная сборка

В корне репозитория выполните `npm ci`, затем `npm run build`. Откройте index.html или demo.html. GitHub Pages использует собранные pipeline.js и demo.css.

Раньше сайт использовал только app.js и style.css. Компоненты React находятся в components/ui, чтобы импорты @/components/ui и генерация через shadcn CLI указывали в одно место. TypeScript настроен в tsconfig.json, стили Tailwind 4 в globals.css подключены только к демо. Для нового проекта используйте `npx shadcn@latest init -t vite` с TypeScript, затем `npm install framer-motion`. Для этого репозитория повторная инициализация не нужна.

Демо использует локальные тестовые данные и таймеры. На сайте pipeline.tsx читает пути из SVG и отображает только сигналы. При скрытии схемы и при сокращении движения анимации отключаются.
