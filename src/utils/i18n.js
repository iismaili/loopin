export const translations = {
  en: {
    // App Navbar
    appTitle: "Loopin",
    home: "Home",
    importExport: "Import",
    settings: "Settings",

    // Home
    loading: "Loading...",
    deckName: "Deck Name",
    addDeck: "Add Deck",
    newDeckName: "New Deck Name",
    cancel: "Cancel",
    add: "Add",
    deleteDeckPrompt: "Are you sure you want to delete this deck? All cards will be lost.",
    totalCards: "Total Cards",
    dueToday: "Due Today",
    newCards: "New",
    study: "Study",
    addCard: "Add Card",

    // Add Card
    fillBothFields: "Please fill in both front and back fields.",
    cardAddedSuccess: "Card added successfully!",
    cardAddError: "An error occurred while adding the card.",
    addCardTitle: "Add Card",
    frontQuestion: "Front (Question)",
    frontPlaceholder: "Content for the front of the card (Markdown supported)",
    backAnswer: "Back (Answer)",
    backPlaceholder: "Content for the back of the card (Markdown supported)",
    saveAndAddNew: "Save & Add New",

    // Study
    congratulations: "Congratulations!",
    noMoreCards: "No more cards to study in this deck today.",
    backToHome: "Back to Home",
    showAnswer: "Show Answer",
    again: "Again (1)",
    hard: "Hard (2)",
    good: "Good (3)",
    easy: "Easy (4)",

    // Import/Export
    importCardsTitle: "Import Cards",
    importInstructions: "You can add cards in bulk by uploading a CSV or Excel file. The first column should contain the front of the card, and the second column should contain the back.",
    selectFile: "Select File (CSV/Excel)",
    cardsImported: "cards successfully imported!",
    noValidCards: "No valid cards found. Ensure columns (Front, Back) exist.",
    importError: "Error occurred during import.",
    csvReadError: "CSV reading error.",
    unsupportedFile: "Unsupported file format.",
    importedDeckName: "Imported Deck",

    // Settings
    settingsTitle: "Settings",
    appearance: "Appearance",
    themeLabel: "Theme",
    darkTheme: "Dark Theme",
    lightTheme: "Light Theme",
    language: "Language",

    algorithmSelection: "Algorithm Selection",
    useFSRS: "Use Smart FSRS Algorithm",
    fsrsOffDesc: "When disabled, your custom static intervals will be applied.",

    staticIntervals: "Static Card Intervals (Days)",
    staticIntervalsDesc: "Define how many days later cards should appear when FSRS is disabled.",
    hardDays: "Hard",
    goodDays: "Good",
    easyDays: "Easy",

    dailyLimits: "Daily Limits",
    enableDailyLimits: "Enable Daily Card Limits",
    dailyLimitsDesc: "Limits the number of new and review cards you study per day to prevent burnout with large decks.",
    dailyNewLimit: "Daily New Cards Limit",
    dailyReviewLimit: "Daily Reviews Limit",

    fsrsFineTuning: "FSRS Fine Tuning",
    desiredRetention: "Desired Retention (%)",

    otherSettings: "Other Settings",
    learnAheadLimit: "Learn Ahead Limit (Minutes)",
    learnAheadDesc: "Determines how many minutes early due cards can be shown to you.",

    saveSettings: "Save Settings",
    saved: "Saved!"
  },
  tr: {
    // App Navbar
    appTitle: "Loopin",
    home: "Ana Sayfa",
    importExport: "İçe Aktar",
    settings: "Ayarlar",

    // Home
    loading: "Yükleniyor...",
    deckName: "Deste Adı",
    addDeck: "Deste Ekle",
    newDeckName: "Yeni Deste Adı",
    cancel: "İptal",
    add: "Ekle",
    deleteDeckPrompt: "Bu desteyi silmek istediğinize emin misiniz? Tüm kartlar kaybolacak.",
    totalCards: "Toplam Kart",
    dueToday: "Bugün Tekrar",
    newCards: "Yeni",
    study: "Çalış",
    addCard: "Kart Ekle",

    // Add Card
    fillBothFields: "Lütfen hem ön hem arka yüzü doldurun.",
    cardAddedSuccess: "Kart başarıyla eklendi!",
    cardAddError: "Kart eklenirken bir hata oluştu.",
    addCardTitle: "Kart Ekle",
    frontQuestion: "Ön Yüz (Soru)",
    frontPlaceholder: "Kartın ön yüzüne yazılacak içerik (Markdown destekler)",
    backAnswer: "Arka Yüz (Cevap)",
    backPlaceholder: "Kartın arka yüzüne yazılacak içerik (Markdown destekler)",
    saveAndAddNew: "Kaydet ve Yeni Ekle",

    // Study
    congratulations: "Tebrikler!",
    noMoreCards: "Bugün bu destede çalışılacak başka kart kalmadı.",
    backToHome: "Ana Sayfaya Dön",
    showAnswer: "Cevabı Göster",
    again: "Tekrar (1)",
    hard: "Zor (2)",
    good: "İyi (3)",
    easy: "Kolay (4)",

    // Import/Export
    importCardsTitle: "Kartları İçe Aktar",
    importInstructions: "CSV veya Excel dosyası yükleyerek topluca kart ekleyebilirsiniz. Dosyanın ilk sütunu kartın ön yüzünü, ikinci sütunu arka yüzünü içermelidir.",
    selectFile: "Dosya Seç (CSV/Excel)",
    cardsImported: "kart başarıyla içe aktarıldı!",
    noValidCards: "Geçerli kart bulunamadı. Sütunların (Ön Yüz, Arka Yüz) olduğundan emin olun.",
    importError: "İçe aktarma sırasında hata oluştu.",
    csvReadError: "CSV okuma hatası.",
    unsupportedFile: "Desteklenmeyen dosya formatı.",
    importedDeckName: "İçe Aktarılan Deste",

    // Settings
    settingsTitle: "Ayarlar",
    appearance: "Görünüm",
    themeLabel: "Tema",
    darkTheme: "Koyu Tema",
    lightTheme: "Açık Tema",
    language: "Dil",

    algorithmSelection: "Algoritma Seçimi",
    useFSRS: "Akıllı FSRS Algoritmasını Kullan",
    fsrsOffDesc: "Kapattığınızda sizin belirlediğiniz sabit gün aralıkları uygulanır.",

    staticIntervals: "Sabit Kart Aralıkları (Gün)",
    staticIntervalsDesc: "FSRS kapalıyken butonlara bastığınızda kartların kaç gün sonra çıkacağını belirleyin.",
    hardDays: "Zor",
    goodDays: "İyi",
    easyDays: "Kolay",

    dailyLimits: "Günlük Limitler",
    enableDailyLimits: "Günlük Kart Limitini Aktifleştir",
    dailyLimitsDesc: "Büyük destelerde yorulmamak için günlük yeni ve tekrar kartı sayısını sınırlar.",
    dailyNewLimit: "Günlük Yeni Kart Limiti",
    dailyReviewLimit: "Günlük Tekrar Limiti",

    fsrsFineTuning: "FSRS İnce Ayarları",
    desiredRetention: "Hedeflenen Hatırlama Oranı (%)",

    otherSettings: "Diğer Ayarlar",
    learnAheadLimit: "Önden Öğrenme Limiti (Dakika)",
    learnAheadDesc: "Süresi yaklaşan kartların kaç dakika önceden gösterileceğini belirler.",

    saveSettings: "Ayarları Kaydet",
    saved: "Kaydedildi!"
  },
  es: {
    // App Navbar
    appTitle: "Loopin",
    home: "Inicio",
    importExport: "Importar",
    settings: "Ajustes",

    // Home
    loading: "Cargando...",
    deckName: "Nombre del Mazo",
    addDeck: "Añadir Mazo",
    newDeckName: "Nuevo Nombre",
    cancel: "Cancelar",
    add: "Añadir",
    deleteDeckPrompt: "¿Estás seguro de que quieres eliminar este mazo? Se perderán todas las tarjetas.",
    totalCards: "Tarjetas Totales",
    dueToday: "Para Hoy",
    newCards: "Nuevas",
    study: "Estudiar",
    addCard: "Añadir Tarjeta",

    // Add Card
    fillBothFields: "Por favor, completa tanto el anverso como el reverso.",
    cardAddedSuccess: "¡Tarjeta añadida con éxito!",
    cardAddError: "Ocurrió un error al añadir la tarjeta.",
    addCardTitle: "Añadir Tarjeta",
    frontQuestion: "Anverso (Pregunta)",
    frontPlaceholder: "Contenido para el anverso de la tarjeta (soporta Markdown)",
    backAnswer: "Reverso (Respuesta)",
    backPlaceholder: "Contenido para el reverso de la tarjeta (soporta Markdown)",
    saveAndAddNew: "Guardar y Añadir Otra",

    // Study
    congratulations: "¡Felicidades!",
    noMoreCards: "No hay más tarjetas para estudiar en este mazo hoy.",
    backToHome: "Volver al Inicio",
    showAnswer: "Mostrar Respuesta",
    again: "De Nuevo (1)",
    hard: "Difícil (2)",
    good: "Bien (3)",
    easy: "Fácil (4)",

    // Import/Export
    importCardsTitle: "Importar Tarjetas",
    importInstructions: "Puedes añadir tarjetas en masa subiendo un archivo CSV o Excel. La primera columna debe ser el anverso y la segunda el reverso.",
    selectFile: "Seleccionar Archivo",
    cardsImported: "tarjetas importadas con éxito!",
    noValidCards: "No se encontraron tarjetas válidas. Asegúrate de que existan las columnas (Anverso, Reverso).",
    importError: "Ocurrió un error durante la importación.",
    csvReadError: "Error de lectura CSV.",
    unsupportedFile: "Formato de archivo no soportado.",
    importedDeckName: "Mazo Importado",

    // Settings
    settingsTitle: "Ajustes",
    appearance: "Apariencia",
    themeLabel: "Tema",
    darkTheme: "Tema Oscuro",
    lightTheme: "Tema Claro",
    language: "Idioma",

    algorithmSelection: "Selección de Algoritmo",
    useFSRS: "Usar Algoritmo Inteligente FSRS",
    fsrsOffDesc: "Cuando está desactivado, se aplicarán tus intervalos estáticos personalizados.",

    staticIntervals: "Intervalos Estáticos (Días)",
    staticIntervalsDesc: "Define cuántos días después aparecerán las tarjetas cuando FSRS está desactivado.",
    hardDays: "Difícil",
    goodDays: "Bien",
    easyDays: "Fácil",

    dailyLimits: "Límites Diarios",
    enableDailyLimits: "Habilitar Límites Diarios de Tarjetas",
    dailyLimitsDesc: "Limita el número de tarjetas nuevas y de repaso al día para evitar la fatiga.",
    dailyNewLimit: "Límite Diario Tarjetas Nuevas",
    dailyReviewLimit: "Límite Diario de Repasos",

    fsrsFineTuning: "Ajuste Fino de FSRS",
    desiredRetention: "Retención Deseada (%)",

    otherSettings: "Otros Ajustes",
    learnAheadLimit: "Límite de Aprendizaje Anticipado (Minutos)",
    learnAheadDesc: "Determina con cuántos minutos de antelación se pueden mostrar las tarjetas.",

    saveSettings: "Guardar Ajustes",
    saved: "¡Guardado!"
  }
};
