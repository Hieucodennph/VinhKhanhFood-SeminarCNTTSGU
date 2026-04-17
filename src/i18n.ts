import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  vi: {
    translation: {
      "welcome": "Chào mừng đến với Vĩnh Khánh",
      "nearby": "Điểm đến lân cận",
      "routes": "Lộ trình",
      "chat": "Trợ lý AI",
      "settings": "Cài đặt",
      "start_tour": "Bắt đầu hành trình",
      "audio_guide": "Thuyết minh",
      "history": "Lịch sử",
      "culture": "Văn hóa",
      "specialties": "Đặc sản",
      "tips": "Lời khuyên",
      "proximity_alert": "Bạn đang ở gần {{name}}!",
      "play": "Phát",
      "pause": "Tạm dừng",
      "speed": "Tốc độ",
      "language": "Ngôn ngữ",
      "search_placeholder": "Hỏi AI về Phố Vĩnh Khánh...",
    }
  },
  en: {
    translation: {
      "welcome": "Welcome to Vinh Khanh",
      "nearby": "Nearby POIs",
      "routes": "Routes",
      "chat": "AI Assistant",
      "settings": "Settings",
      "start_tour": "Start Journey",
      "audio_guide": "Audio Guide",
      "history": "History",
      "culture": "Culture",
      "specialties": "Specialties",
      "tips": "Tips",
      "proximity_alert": "You are near {{name}}!",
      "play": "Play",
      "pause": "Pause",
      "speed": "Speed",
      "language": "Language",
      "search_placeholder": "Ask AI about Vinh Khanh Street...",
    }
  }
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
