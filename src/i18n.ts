import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  vi: { translation: { "welcome": "Chào mừng đến với Vĩnh Khánh", "nearby": "Điểm đến lân cận", "routes": "Lộ trình", "chat": "Trợ lý AI", "settings": "Cài đặt", "start_tour": "Bắt đầu hành trình", "audio_guide": "Thuyết minh", "history": "Lịch sử", "culture": "Văn hóa", "specialties": "Đặc sản", "tips": "Lời khuyên", "proximity_alert": "Bạn đang ở gần {{name}}!", "play": "Phát", "pause": "Tạm dừng", "speed": "Tốc độ", "language": "Ngôn ngữ", "search_placeholder": "Hỏi AI về Phố Vĩnh Khánh..." } },
  en: { translation: { "welcome": "Welcome to Vinh Khanh", "nearby": "Nearby POIs", "routes": "Routes", "chat": "AI Assistant", "settings": "Settings", "start_tour": "Start Journey", "audio_guide": "Audio Guide", "history": "History", "culture": "Culture", "specialties": "Specialties", "tips": "Tips", "proximity_alert": "You are near {{name}}!", "play": "Play", "pause": "Pause", "speed": "Speed", "language": "Language", "search_placeholder": "Ask AI about Vinh Khanh Street..." } },
  ja: { translation: { "welcome": "ヴィンカインへようこそ", "nearby": "近くのスポット", "routes": "ルート", "chat": "AIアシスタント", "settings": "設定", "start_tour": "ジャーニーを開始", "audio_guide": "オーディオガイド", "history": "歴史", "culture": "文化", "specialties": "名物", "tips": "チップ", "proximity_alert": "{{name}}の近くにいます！", "play": "再生", "pause": "一時停止", "speed": "速度", "language": "言語", "search_placeholder": "AIに質問する..." } },
  zh: { translation: { "welcome": "欢迎来到永庆", "nearby": "附近景点", "routes": "路线", "chat": "AI助手", "settings": "设置", "start_tour": "开始旅程", "audio_guide": "语音导览", "history": "历史", "culture": "文化", "specialties": "特产", "tips": "提示", "proximity_alert": "你就在 {{name}} 附近！", "play": "播放", "pause": "暂停", "speed": "速度", "language": "语言", "search_placeholder": "向AI提问..." } },
  de: { translation: { "welcome": "Willkommen in Vinh Khanh", "nearby": "In der Nähe", "routes": "Routen", "chat": "AI Assistent", "settings": "Einstellungen", "proximity_alert": "Sie sind in der Nähe von {{name}}!" } },
  fr: { translation: { "welcome": "Bienvenue à Vinh Khanh", "nearby": "À proximité", "routes": "Itinéraires", "chat": "Assistant IA", "settings": "Paramètres", "proximity_alert": "Vous êtes proche de {{name}} !" } },
  es: { translation: { "welcome": "Bienvenido a Vinh Khanh", "nearby": "Lugares cercanos", "routes": "Rutas", "chat": "Asistente AI", "settings": "Ajustes", "proximity_alert": "¡Estás cerca de {{name}}!" } },
  hi: { translation: { "welcome": "विन्ह खान में आपका स्वागत है", "nearby": "नजदीकी स्थान", "routes": "रास्ते", "chat": "एआई सहायक", "settings": "सेटिंग्स", "proximity_alert": "आप {{name}} के पास हैं!" } },
  ar: { translation: { "welcome": "مرحبًا بك في فينه كانه", "nearby": "الأماكن القريبة", "routes": "الطرق", "chat": "مساعد الذكاء الاصطناعي", "settings": "إعدادات", "proximity_alert": "أنت بالقرب من {{name}}!" } },
  pt: { translation: { "welcome": "Bem-vindo a Vinh Khanh", "nearby": "Locais próximos", "routes": "Rotas", "chat": "Assistente IA", "settings": "Configurações", "proximity_alert": "Você está perto de {{name}}!" } },
  it: { translation: { "welcome": "Benvenuti a Vinh Khanh", "nearby": "Luoghi vicini", "routes": "Percorsi", "chat": "Assistente AI", "settings": "Impostazioni", "proximity_alert": "Sei vicino a {{name}}!" } },
  ko: { translation: { "welcome": "빈 칸(Vinh Khanh)에 오신 것을 환영합니다", "nearby": "주변 명소", "routes": "경로", "chat": "AI 어시스턴트", "settings": "설정", "proximity_alert": "{{name}} 근처에 있습니다!" } },
  nl: { translation: { "welcome": "Welkom bij Vinh Khanh", "nearby": "In de buurt", "routes": "Routes", "chat": "AI-assistent", "settings": "Instellingen", "proximity_alert": "Je bent in de buurt van {{name}}!" } },
  tr: { translation: { "welcome": "Vinh Khanh'a Hoş Geldiniz", "nearby": "Yakındaki Yerler", "routes": "Rotalar", "chat": "Yapay Zeka Asistanı", "settings": "Ayarlar", "proximity_alert": "{{name}} yakınındasınız!" } }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'vi',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
