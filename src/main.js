// Entry point — mounts the Vue app and sets up i18n
import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'
import './styles/main.css'

// Load translation files
import fr from './content/fr.json'
import en from './content/en.json'

// Detect browser language, fallback to 'fr'
const browserLang = navigator.language?.startsWith('en') ? 'en' : 'fr'
const savedLang = localStorage.getItem('lang') || browserLang

const i18n = createI18n({
  legacy: false,          // Use Composition API mode
  locale: savedLang,
  fallbackLocale: 'fr',
  messages: { fr, en }
})

// Update <html lang=""> on startup
document.documentElement.lang = savedLang

const app = createApp(App)

// Prefixes a public file path with the site base (/portfolio-BUT3/ on GitHub Pages),
// e.g. $asset('/img/timbre.webp'). External links and empty paths are left as they are.
app.config.globalProperties.$asset = (path) =>
  !path || /^(https?:|data:|mailto:|tel:)/.test(path)
    ? path
    : import.meta.env.BASE_URL + path.replace(/^\//, '')
app.use(i18n)
app.mount('#app')
