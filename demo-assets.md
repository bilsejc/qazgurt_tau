# Демонстрационные ресурсы

## Изображения для замены

Для полноценной работы сайта рекомендуется заменить демонстрационные изображения на реальные фотографии горы Казыгурт:

### Рекомендуемые изображения:

1. **Hero Section Background**
   - Размер: 1920x1080px
   - Формат: JPG/WebP
   - Содержание: Панорамный вид на гору Казыгурт

2. **History Section**
   - Размер: 800x600px
   - Формат: JPG
   - Содержание: Исторические фотографии или артефакты

3. **Gallery Images**
   - Размер: 400x300px
   - Формат: JPG/WebP
   - Содержание: 
     - Священные места
     - Природные пейзажи
     - Культурные памятники
     - Местные жители

### Оптимизация изображений:

```bash
# Для WebP конвертации (если поддерживается)
cwebp input.jpg -q 80 -o output.webp

# Для сжатия JPG
jpegoptim --max=80 input.jpg
```

## 3D Модель

### Текущая реализация:
- Процедурно генерируемая модель горы
- Использует Three.js ConeGeometry с модификациями

### Для улучшения:
1. Создать реальную 3D модель горы в Blender
2. Экспортировать в формат .glb или .obj
3. Заменить процедурную генерацию на загрузку файла

### Пример кода для загрузки .glb модели:

```javascript
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('models/kazygurt-mountain.glb', (gltf) => {
    const model = gltf.scene;
    model.scale.set(2, 2, 2);
    model.position.y = -2;
    scene.add(model);
    mountain = model;
}, undefined, (error) => {
    console.error('Error loading 3D model:', error);
});
```

## Контент

### Текстовый контент для замены:

1. **История и легенды**
   - Реальные исторические факты
   - Местные легенды и предания
   - Археологические находки

2. **География**
   - Точные координаты
   - Геологические данные
   - Климатическая информация
   - Флора и фауна

3. **Культурное значение**
   - Религиозное значение
   - Местные традиции
   - Праздники и обряды
   - Современное использование

## Аудио (опционально)

Для создания более immersive опыта можно добавить:

1. **Фоновая музыка**
   - Традиционная казахская музыка
   - Звуки природы
   - Формат: MP3/OGG

2. **Звуковые эффекты**
   - Звуки ветра
   - Птичьи голоса
   - Шаги по камням

### Пример интеграции аудио:

```javascript
// Фоновая музыка
const backgroundMusic = new Audio('audio/background.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

// Звуковые эффекты
const windSound = new Audio('audio/wind.mp3');
windSound.loop = true;
windSound.volume = 0.1;
```

## Видео (опционально)

### Hero Section Video Background:
- Формат: MP4/WebM
- Размер: 1920x1080px
- Длительность: 10-30 секунд (зацикленное)
- Содержание: Облака, движение камеры вокруг горы

### Пример интеграции видео:

```html
<video class="hero-video" autoplay muted loop>
    <source src="video/hero-background.mp4" type="video/mp4">
    <source src="video/hero-background.webm" type="video/webm">
</video>
```

## SEO и мета-теги

### Дополнительные мета-теги:

```html
<meta name="description" content="Интерактивный сайт о горе Казыгурт - легенде Южного Казахстана. 3D модель, история, география и культурное значение.">
<meta name="keywords" content="Казыгурт, гора, Казахстан, Туркестан, легенда, Ной, ковчег, 3D модель">
<meta name="author" content="Ваше имя">
<meta property="og:title" content="Гора Казыгурт - легенда Южного Казахстана">
<meta property="og:description" content="Интерактивный сайт с 3D моделью горы Казыгурт">
<meta property="og:image" content="images/og-image.jpg">
<meta property="og:url" content="https://your-domain.com">
<meta name="twitter:card" content="summary_large_image">
```

## Аналитика

### Google Analytics:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## Производительность

### Оптимизации:

1. **Сжатие ресурсов**
   - Gzip/Brotli сжатие
   - Минификация CSS/JS
   - Оптимизация изображений

2. **Кэширование**
   - Service Worker для офлайн работы
   - Browser caching headers
   - CDN для статических ресурсов

3. **Lazy Loading**
   - Изображения загружаются по мере необходимости
   - 3D модель загружается только при скролле к секции

## Безопасность

### HTTPS
- Обязательно использовать HTTPS в продакшене
- Все внешние ресурсы должны быть загружены по HTTPS

### CSP (Content Security Policy)
```html
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline' https://cdnjs.cloudflare.com https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self';">
```

## Тестирование

### Рекомендуемые браузеры для тестирования:
- Chrome (последние 2 версии)
- Firefox (последние 2 версии)
- Safari (последние 2 версии)
- Edge (последние 2 версии)

### Мобильные устройства:
- iOS Safari
- Android Chrome
- Samsung Internet

### Инструменты тестирования:
- Google PageSpeed Insights
- GTmetrix
- WebPageTest
- Lighthouse (встроен в Chrome DevTools)
