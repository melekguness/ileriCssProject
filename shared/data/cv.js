/* =====================================================================
   TEK VERİ KAYNAĞI — Prof. Dr. Ertuğrul Çam
   Kaynak: "ERTUĞRUL ÇAM (3).pdf" — YÖK Akademik Özgeçmiş, 13 sayfa (en güncel).
   Çapraz doğrulama: "ERTUĞRUL ÇAM (2).pdf" — AVESİS özgeçmiş PDF'i.

   Kurallar:
   - Metinler CV'deki gibidir. Yapılan her düzeltme / birleştirme
     ilgili kayda `note` olarak yazıldı ve docs/veri-dogrulama.md'de listelendi.
   - Aynı yayının CV'de birden fazla geçtiği durumlarda (aynı DOI veya
     aynı başlık + dergi) kayıt TEK kez tutuldu; `merged` sayısı ham kayıt adedini gösterir.
   - Sayılar (toplamlar) sayfalara elle yazılmaz; core.js bu dosyadan hesaplar.

   Not: Veri JSON yerine JS dosyasıdır; böylece site dosyaları çift tıklanarak
   (file://) açıldığında da tarayıcı güvenlik kısıtına takılmadan çalışır.
   ===================================================================== */
window.CV = {
  meta: {
    source: "YÖK Akademik Özgeçmiş (PDF, 13 sayfa) + AVESİS özgeçmiş PDF'i",
    processed: "2026-12-10"
  },

  person: {
    name: "Ertuğrul Çam",
    title: "Prof. Dr.",
    rank: "Profesör",
    currentRole: "Rektör Yardımcısı",
    university: "Samsun Üniversitesi",
    faculty: "Mühendislik ve Doğa Bilimleri Fakültesi",
    department: "Elektrik-Elektronik Mühendisliği Bölümü",
    division: "Elektrik Tesisleri Anabilim Dalı",
    photo: "portre.jpg",
    photoNote: "Resmî portre (1312×1199 px), kullanıcı tarafından sağlandı.",
    email: "ertugrul.cam@samsun.edu.tr",
    basicField: "Mühendislik Temel Alanı",
    scienceField: "Elektrik-Elektronik Mühendisliği",
    researchAreas: [
      "Yenilenebilir Enerji Sistemleri",
      "Elektrik Tesisleri",
      "Elektrik Enerjisi ve Güç Sistemleri"
    ],
    language: "İngilizce"
  },

  /* CV verilerinden derlenmiş biyografi taslağı — müşteri onayına sunulacak */
  bio: [
    "Prof. Dr. Ertuğrul Çam, Samsun Üniversitesi Rektör Yardımcısı ve Mühendislik ve Doğa Bilimleri Fakültesi Elektrik-Elektronik Mühendisliği Bölümü Elektrik Tesisleri Anabilim Dalı öğretim üyesidir.",
    "Lisans eğitimini Dokuz Eylül Üniversitesi Elektrik-Elektronik Mühendisliği Bölümü'nde (1996), yüksek lisansını Ege Üniversitesi'nde (1999), doktorasını Kırıkkale Üniversitesi'nde (2004) tamamladı. Akademik kariyerine 1996'da Kırıkkale Üniversitesi'nde araştırma görevlisi olarak başladı; 2012'de doçent, 2017'de profesör oldu ve 2021'de Samsun Üniversitesi'ne geçti.",
    "Kırıkkale Üniversitesi Mühendislik ve Mimarlık Fakültesi'nde ve Samsun Üniversitesi Özdemir Bayraktar Havacılık ve Uzay Bilimleri Fakültesi'nde dekanlık görevlerinde bulundu; 2026'da Samsun Üniversitesi Rektör Yardımcılığı görevine başladı.",
    "Çalışmaları yenilenebilir enerji sistemleri, elektrik tesisleri ve elektrik enerjisi ve güç sistemleri alanlarında yoğunlaşmaktadır. 2025'te TÜBİTAK 2219 Yurt Dışı Doktora Sonrası Araştırma Programı kapsamında Aalborg Üniversitesi'nde çalıştı. 2024 ve 2025 yıllarında Stanford Üniversitesi ve Elsevier tarafından yayımlanan “Dünyanın En Etkili %2 Bilim İnsanı – Kariyer Boyu Etki” listesinde yer aldı."
  ],
  bioIsDraft: true,

  metrics: {
    wos:    { label: "Web of Science", publications: 30, updated: "22.11.2026" },
    scopus: { label: "Scopus",         publications: 38, updated: "08.12.2026" }
  },

  profiles: [
    { key: "orcid",   label: "ORCID",            id: "0000-0001-6491-9225", url: "https://orcid.org/0000-0001-6491-9225" },
    { key: "scholar", label: "Google Scholar",   id: "Hnm9Z4MAAAAJ",        url: "https://scholar.google.com/citations?user=Hnm9Z4MAAAAJ" },
    { key: "scopus",  label: "Scopus",           id: "56127315700",         url: "https://www.scopus.com/authid/detail.uri?authorId=56127315700" },
    { key: "yok",     label: "YÖK Akademik",     id: "39024",               url: "https://akademik.yok.gov.tr/academician-details?authorGuidId=8D2187341BA70056" },
    { key: "avesis",  label: "AVESİS",           id: "ertugrul.cam",        url: "https://avesis.samsun.edu.tr/ertugrul.cam" },
    { key: "wos",     label: "Researcher ID",    id: "ABB-2611-2020",       url: "https://www.webofscience.com/wos/author/rid/ABB-2611-2020", note: "AVESİS PDF'indeki ID (ABB-2611-2020) kullanıldı; YÖK CV'sindeki F-1416-2018F bağlantısı Web of Science'ta 'yazar bulunamadı' veriyor." }
  ],

  education: [
    { degree: "Doktora", field: "Makine Mühendisliği (Dr)", university: "Kırıkkale Üniversitesi", start: 2000, end: 2004,
      thesis: "Güç sistemlerinde yeni kontrol yöntemlerinin uygulanması" },
    { degree: "Yüksek Lisans (Tezli)", field: "Elektrik-Elektronik Mühendisliği", university: "Ege Üniversitesi", start: 1997, end: 1999,
      thesis: "Yeni tip kanat modeli ile rüzgardan elektrik eldesi" },
    { degree: "Lisans", field: "Elektrik-Elektronik Mühendisliği Bölümü", university: "Dokuz Eylül Üniversitesi", start: 1991, end: 1996, thesis: null }
  ],

  academicRanks: [
    { rank: "Profesör",            unit: "Elektrik-Elektronik Mühendisliği Bölümü", university: "Samsun Üniversitesi",   year: 2021 },
    { rank: "Profesör",            unit: "Elektrik-Elektronik Mühendisliği Bölümü", university: "Kırıkkale Üniversitesi", year: 2017 },
    { rank: "Doçent",              unit: "Elektrik-Elektronik Mühendisliği Bölümü", university: "Kırıkkale Üniversitesi", year: 2012 },
    { rank: "Yardımcı Doçent",     unit: "Elektrik-Elektronik Mühendisliği Bölümü", university: "Kırıkkale Üniversitesi", year: 2004 },
    { rank: "Öğretim Görevlisi",   unit: "Elektrik-Elektronik Mühendisliği Bölümü", university: "Kırıkkale Üniversitesi", year: 1999 },
    { rank: "Araştırma Görevlisi", unit: "Elektrik-Elektronik Mühendisliği Bölümü", university: "Kırıkkale Üniversitesi", year: 1996 }
  ],

  /* current: true → CV'de yalnız başlangıç yılı var ve görev sürüyor (AVESİS'te "Devam Ediyor") */
  adminRoles: [
    { role: "Rektör Yardımcısı",          university: "Samsun Üniversitesi",   unit: "Rektörlük", start: 2026, end: null, current: true },
    { role: "Anabilim Dalı Başkanı",      university: "Samsun Üniversitesi",   unit: "Mühendislik Fakültesi / Elektrik-Elektronik Mühendisliği Bölümü", start: 2021, end: null, current: true },
    { role: "Dekan",                      university: "Samsun Üniversitesi",   unit: "Özdemir Bayraktar Havacılık ve Uzay Bilimleri Fakültesi", start: 2021, end: 2025 },
    { role: "Dekan",                      university: "Kırıkkale Üniversitesi", unit: "Mühendislik ve Mimarlık Fakültesi", start: 2021, end: 2021 },
    { role: "Fakülte Kurulu Üyesi",       university: "Kırıkkale Üniversitesi", unit: "Mühendislik Fakültesi", start: 2018, end: 2021 },
    { role: "Araştırma ve Uygulama Merkezi Müdürü", university: "Kırıkkale Üniversitesi", unit: "Sürekli Eğitim Uygulama ve Araştırma Merkezi", start: 2018, end: 2021 },
    { role: "Senato Üyesi",               university: "Kırıkkale Üniversitesi", unit: "Rektörlük", start: 2017, end: 2021 },
    { role: "Dekan Yardımcısı",           university: "Kırıkkale Üniversitesi", unit: "Mühendislik Fakültesi", start: 2014, end: 2018 },
    { role: "Anabilim Dalı Başkanı",      university: "Kırıkkale Üniversitesi", unit: "Mühendislik Fakültesi / Elektrik-Elektronik Mühendisliği Bölümü", start: 2008, end: 2021 },
    { role: "Bölüm Başkan Yardımcısı",    university: "Kırıkkale Üniversitesi", unit: "Mühendislik Fakültesi / Elektrik-Elektronik Mühendisliği Bölümü", start: 2007, end: 2012 }
  ],

  awards: [
    { title: "World's Top 2% Scientists – Career-Long Impact", titleTr: "Dünyanın En Etkili Bilim İnsanları – Kariyer Boyu Etki", by: "Stanford University & Elsevier", year: 2025 },
    { title: "World's Top 2% Scientists – Career-Long Impact", titleTr: "Dünyanın En Etkili Bilim İnsanları – Kariyer Boyu Etki", by: "Stanford University & Elsevier", year: 2024 }
  ],

  international: [
    { institution: "Aalborg University", country: "Danimarka", year: 2025,
      program: "TÜBİTAK 2219 – International Postdoctoral Research Fellowship Program for Turkish Citizens", type: "Yurtdışı Üniversite" }
  ],

  /* ---------------------------------------------------------------
     YAYINLAR
     a = yazarlar (CV'deki yazımla), y = yıl, t = başlık, v = dergi/konferans,
     d = cilt(sayı), sayfa; doi = DOI; tAlt = aynı yayının diğer dildeki başlığı
     --------------------------------------------------------------- */
  publications: {
    international: [
      { y: 2025, a: "GÜNGÜNEŞ RAMAZAN, ATEŞ VOLKAN, ÇAM ERTUĞRUL", t: "Energy Efficient Dynamic Driving Technique Modeling with Flower Pollination and Grey Wolf Optimization Algorithms in Urban Rail Transportation", v: "Journal of Intelligent & Fuzzy Systems: Applications in Engineering and Technology", doi: "10.1177/18758967251358114", note: "“&amp;amp;” karakter hatası “&” olarak düzeltildi." },
      { y: 2023, a: "AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Risk-based Optimal Bidding and Operational Scheduling of a Virtual Power Plant Considering Battery Degradation Cost and Emission", v: "Universitatea Stefan cel Mare din Suceava", d: "23(2), 19–28", doi: "10.4316/AECE.2023.02003" },
      { y: 2021, a: "ARIKAN YAĞMUR, ŞEN TOLGA, ÇAM ERTUĞRUL", t: "Energy Efficiency in Rail Systems with Coasting Control Method Using GA and ABC Optimizations", v: "Tehnički vjesnik – Technical Gazette", d: "28(4), 1127–1135", doi: "10.17559/TV-20200511115919", merged: 3, note: "CV'de 3 kez geçiyor (2 uluslararası + 1 ulusal listede, aynı DOI); tek kayıt." },
      { y: 2021, a: "ARIKAN YAĞMUR, ŞEN TOLGA, ÇAM ERTUĞRUL", t: "Actual-time modeling of a subway vehicle and Optimal driving management with GA and ABC algorithms", v: "Journal of Engineering Research", d: "9", doi: "10.36909/jer.10205" },
      { y: 2021, a: "GÜNGÜNEŞ RAMAZAN, ÇAM ERTUĞRUL, ATEŞ VOLKAN", t: "Akıllı Şebekelerde Müdahaleci Olmayan Cihaz Yükü İzleme Yöntemi Ve Talep Tarafı Yönetimi İçin Veri Toplama Cihazı Oluşturma", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", d: "13(3), 215–229", doi: "10.29137/umagd.1035908" },
      { y: 2021, a: "KILIÇARSLAN OUACH MERAL, ÇAM ERTUĞRUL", t: "Elektrikle Çalışan Araçların Elektrik Şebekesine Olan Etkilerinin İncelenmesi", tAlt: "Investigation on The Electrical Vehicles Effects on The Electrical Power Grid", v: "El-Cezerî Fen ve Mühendislik Dergisi", d: "8(1), 21–35", doi: "10.31202/ecjse.753493", merged: 3, note: "Türkçe ve İngilizce başlıklarla 3 kez geçiyor (aynı DOI); tek kayıt." },
      { y: 2021, a: "BenekArslan Tuba, Baykal Şafak, Terciyanlı Alper, ÇAM ERTUĞRUL", t: "Enerji Verimliliği ve Tasarrufunda Tüketici Algı Yönetimi Yöntemlerinin Değerlendirilmesi", v: "European Journal of Science and Technology", d: "710–717", doi: "10.31590/ejosat.932265" },
      { y: 2021, a: "Yılmaz Rabia Şeyma, Baykal Şafak, Terciyanlı Alper, AYDIN Rıfat Anıl, ÇAM ERTUĞRUL", t: "HİBRİT MİKRO ŞEBEKELER İÇİN OPTIMAL ENERJİ DEPOLAMA VE GES BOYUTU ANALİZİ ÇALIŞMASI", v: "El-Cezerî Fen ve Mühendislik Dergisi", d: "8(2), 859–872", doi: "10.31202/ecjse.884181" },
      { y: 2020, a: "AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Optimal operational scheduling of a virtual power plant participating in day-ahead market with consideration of emission and battery degradation cost", v: "International Transactions on Electrical Energy Systems", d: "30(7), 1–20", doi: "10.1002/2050-7038.12418", merged: 2, note: "Uluslararası ve ulusal listede tekrar (aynı DOI); tek kayıt." },
      { y: 2020, a: "ARIKAN YAĞMUR, ŞEN TOLGA, ÇAM ERTUĞRUL", t: "Raylı Araçlarda Enerji Verimliliği Çalışması", tAlt: "A Study of Energy Efficiency in Rail Vehicles", v: "El-Cezerî Journal of Science and Engineering", d: "7(1), 223–235", doi: "10.31202/ecjse.622358", merged: 2, note: "İngilizce başlıklı kayıt aynı dergi ve yılda ayrıca listelenmiş; AVESİS'te iki başlık tek yayın olarak geçiyor." },
      { y: 2020, a: "Raslan Muhammed Aghiad, ÇAM ERTUĞRUL", t: "A New Design for Smart Photovoltaic Module with Fault Detection Properties", v: "International Journal of Sciences: Basic and Applied Research" },
      { y: 2020, a: "Metin Emre, Karagülle Özgür, Kayalak Abdullah, Karagülle Mustafa, ÇAM ERTUĞRUL", t: "Non-Contact Vibration Detection Software and Hardware Design with Image Processing Method to Reveal Substantial Changes in Structures and Systems", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi" },
      { y: 2020, a: "AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Gün Öncesi Piyasasında Sanal Güç Santralinin Yenilenebilir Üretim Belirsizliklerini ve Risk Değerlendirmesini Göz Önünde Bulundurarak Optimum İşletilmesi", tAlt: "Optimal Operation of a Virtual Power Plant in a Day-Ahead Market Considering Uncertainties of Renewable Generation and Risk Evaluation", v: "El-Cezerî Fen ve Mühendislik Dergisi", doi: "10.31202/ecjse.652767", merged: 2, note: "İngilizce ve Türkçe başlıkla iki kez listelenmiş; tek kayıt." },
      { y: 2020, a: "Metin Emre, Karagülle Özgür, Kamişli Kardelen, ÇAM ERTUĞRUL", t: "The Importance of Energy Quality in Medical Devices and Evaluation of Measurements Made in Kırıkkale University Medical Faculty MRI Device within the Scope of TS EN 50160", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", note: "CV'deki “The mportance” ve “50160I” yazım hataları düzeltildi." },
      { y: 2020, a: "AYDIN Rıfat Anıl, Baykal Şafak, Terciyanlı Alper, ÇAM ERTUĞRUL", t: "Şebeke Seviyesinde Enerji Depolama Uygulamaları için Uygun Teknoloji Seçimi Metodolojisi Önerilmesi", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", d: "12(3), 107–118" },
      { y: 2020, a: "AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Bidding and Operating Planning of a Virtual Power Plant in a Day-Ahead Market", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", d: "12(3), 1–10", doi: "10.29137/umagd.842476" },
      { y: 2020, a: "Raslan Muhammed Agiad, ÇAM ERTUĞRUL", t: "Fault Detection and Diagnosis Technic Using Electrical Characteristics of a PV Module and Machine Learning Classifier", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi" },
      { y: 2020, a: "YALÇIN ENES, ÇAM ERTUĞRUL, TAPLAMACIOĞLU MÜSLÜM CENGİZ", t: "A new chaos and global competitive ranking-based symbiotic organisms search algorithm for solving reactive power dispatch problem with discrete and continuous control variable", v: "Electrical Engineering", d: "102(2)", doi: "10.1007/s00202-019-00895-6", merged: 2, note: "Uluslararası listede 2019, ulusal listede 2020 / 102(2) olarak geçiyor (aynı DOI). Cilt bilgisi olan 2020 kaydı esas alındı." },
      { y: 2019, a: "BOZACI İBRAHİM, GÜNGÜNEŞ RAMAZAN, ÇAM ERTUĞRUL", t: "Şarj Bitme Kaygısı ve Şarj İhtiyacıyla İlgili Olumsuz Duyguların Mobil Uygulama Enerji Tüketim Beklentisinde Rolü: Kırıkkale İlinde Bir Araştırma", v: "International Journal of Engineering Research and Development", d: "11(2), 677–684", doi: "10.29137/umagd.594255", note: "“Jornal” yazımı düzeltildi." },
      { y: 2019, a: "YALÇIN ENES, TAPLAMACIOĞLU MÜSLÜM CENGİZ, ÇAM ERTUĞRUL", t: "The Adaptive Chaotic Symbiotic Organisms Search Algorithm Proposal for Optimal Reactive Power Dispatch Problem in Power Systems", v: "Electrica", d: "19(1), 37–47", doi: "10.26650/electrica.2019.18008" },
      { y: 2018, a: "CİVELEK ZAFER, GÖREL GÖKSU, LÜY MURAT, BARIŞÇI NECAATTİN, ÇAM ERTUĞRUL", t: "Effects on Load-Frequency Control of a Solar Power System with a Two-Area Interconnected Thermal Power Plant and its Control with a New BFA Algorithm", v: "Elektronika ir Elektrotechnika (Kaunas University of Technology)", d: "24(6), 3–10", doi: "10.5755/j01.eie.24.6.22281" },
      { y: 2018, a: "LÜY MURAT, ATEŞ VOLKAN, BARIŞÇI NECAATTİN, POLAT HÜSEYİN, ÇAM ERTUĞRUL", t: "Short-Term Fuzzy Load Forecasting Model Using Genetic–Fuzzy and Ant Colony–Fuzzy Knowledge Base Optimization", v: "Applied Sciences-Basel", d: "8, 1–30", doi: "10.3390/app8060864" },
      { y: 2018, a: "LÜY MURAT, ÇAM ERTUĞRUL, ULAMIŞ FARUK, UZUN İBRAHİM, Akın Salih İbrahim", t: "Initial Results of Testing a Multilayer Laser Scanner in a Collision Avoidance System for Light Rail Vehicles", v: "Applied Sciences", d: "8(4), 475", doi: "10.3390/app8040475" },
      { y: 2018, a: "AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL, EKE İBRAHİM, ARIKAN YAĞMUR", t: "New Optimization Algorithms for Application to Environmental Economic Load Dispatch in Power Systems", v: "Electrica", d: "18(2), 133–142", doi: "10.5152/iujeee.2018.1825", merged: 2, note: "Uluslararası ve ulusal listede tekrar (aynı DOI); tek kayıt." },
      { y: 2018, a: "Aksakal Ayşegül, KILIÇARSLAN MERAL, LÜY MURAT, ÇAM ERTUĞRUL", t: "DSM RECOMMENDATION FOR GOVERNMENT OFFICES: MNE APPLICATION", v: "The Online Journal of Science and Technology", d: "8(1), 59–71" },
      { y: 2018, a: "ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Assessment of Factors of Energy Consumption in Railways With The AHP Method", v: "The Online Journal of Science and Technology", d: "9(1), 21–28", merged: 2, note: "İki kez listelenmiş; biri 8(1), diğeri 9(1). AVESİS 9(1) gösterdiği için 9(1) esas alındı — teyit edilecek." },
      { y: 2018, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Application of AHP Method for Solving the Unit Commitment Problem in a Day Ahead Market", v: "e-Journal of New World Sciences Academy – Technological Applied Sciences", d: "13(4), 310–317", doi: "10.12739/NWSA.2018.13.4.2A0160", merged: 2, note: "Aynı cilt/sayfa ile iki dergi adı altında iki kez listelenmiş (NWSA'nın seri adı); tek kayıt." },
      { y: 2018, a: "ARIKAN YAĞMUR, AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Realization of Light Rail System Preliminary Survey for Kırıkkale Province", v: "International Journal of Engineering Research and Development" },
      { y: 2018, a: "KILIÇARSLAN MERAL, ATEŞ VOLKAN, AYDİLEK HÜSEYİN, ÇAM ERTUĞRUL", t: "Electrical Vehicles Charging Coordination by Fuzzy Logical System", v: "International Journal of Engineering Research and Development", d: "53–59" },
      { y: 2018, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Offering Model for Optimization of Virtual Power Plant Operation in Electricity Market", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", d: "10(3), 12–19", doi: "10.29137/umagd.477839" },
      { y: 2017, a: "AKKAŞ ÖZGE PINAR, ERTEN MUSTAFA YASİN, ÇAM ERTUĞRUL, İNANÇ NİHAT", t: "Optimal Site Selection for a Solar Power Plant in the Central Anatolian Region of Turkey", v: "International Journal of Photoenergy", d: "2017, 1–13", doi: "10.1155/2017/7452715" },
      { y: 2017, a: "ÇAM ERTUĞRUL, GÖREL GÖKSU, MAMUR HAYATİ", t: "Use of the Genetic Algorithm-Based Fuzzy Logic Controller for Load-Frequency Control in a Two Area Interconnected Power System", v: "Applied Sciences", d: "7(3), 308", doi: "10.3390/app7030308" },
      { y: 2017, a: "CİVELEK ZAFER, LÜY MURAT, ÇAM ERTUĞRUL, MAMUR HAYATİ", t: "A new fuzzy logic proportional controller approach applied to individual pitch angle for wind turbine load mitigation", v: "Renewable Energy", d: "111, 708–717", doi: "10.1016/j.renene.2017.04.064" },
      { y: 2017, a: "BULUT FATİH, LÜY MURAT, ÇAM ERTUĞRUL", t: "THE EFFECTS OF INCENTIVES ON RENEWABLE ENERGY RESOURCES FOR HOME USERS", v: "International Journal of Energy Applications and Technologies", d: "4(2), 94–100" },
      { y: 2017, a: "LÜY MURAT, CİVELEK ZAFER, ÇAM ERTUĞRUL", t: "Kalıcı Mıknatıslı Senkron Jeneratörlü Rüzgâr Türbinlerinde Bireysel Hatve Açısı Kontrolü ile Çıkış Gücü Kararlılığı ve Mekanik Yüklerin Azaltılması", v: "Pamukkale Üniversitesi Mühendislik Bilimleri Dergisi", doi: "10.5505/pajes.2016.55822" },
      { y: 2017, a: "ULAMIŞ FARUK, LÜY MURAT, ÇAM ERTUĞRUL, UZUN İBRAHİM", t: "Effects of Zero Velocity Update on Total Displacement for Indoor Inertial Positioning Systems", v: "International Journal of Intelligent Systems and Applications in Engineering", d: "5(2), 59–63" },
      { y: 2017, a: "LÜY MURAT, ULAMIŞ FARUK, ÇAM ERTUĞRUL", t: "Position Estimation with Fuzzy Logic Based Dead Reckoning for GPS-Denied Environment", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", d: "9(3), 21–28", doi: "10.29137/umagd.371105" },
      { y: 2017, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Load Dispatch for a Power System in terms of Economy and Environment by Using VIKOR Method", v: "Dokuz Eylül Üniversitesi Mühendislik Fakültesi Fen ve Mühendislik Dergisi", d: "19(57), 733–741", doi: "10.21205/deufmd.2017195766", merged: 2, note: "Dergi adının kısa ve uzun yazımıyla iki kez listelenmiş (aynı DOI); tek kayıt." },
      { y: 2016, a: "CİVELEK ZAFER, ÇAM ERTUĞRUL, LÜY MURAT, MAMUR HAYATİ", t: "Proportional integral derivative parameter optimisation of blade pitch controller in wind turbines by a new intelligent genetic algorithm", v: "IET Renewable Power Generation", d: "10(8), 1220–1228", doi: "10.1049/iet-rpg.2016.0029" },
      { y: 2016, a: "CİVELEK ZAFER, LÜY MURAT, ÇAM ERTUĞRUL, GÖREL GÖKSU", t: "A NEW FUZZY CONTROLLER FOR ADJUSTING OF PITCH ANGLE OF WIND TURBINE", v: "TOJSAT – The Online Journal of Science and Technology", d: "6(3), 1–8" },
      { y: 2015, a: "CİVELEK ZAFER, LÜY MURAT, ÇAM ERTUĞRUL, BARIŞÇI NECAATTİN", t: "Control of Pitch Angle of Wind Turbine by Fuzzy Pid Controller", v: "Intelligent Automation & Soft Computing", d: "1–9", doi: "10.1080/10798587.2015.1095417" },
      { y: 2015, a: "GÜCÜYETMEZ MEHMET, ÇAM ERTUĞRUL", t: "A new hybrid algorithm with genetic teaching learning optimization G TLBO technique for optimizing of power flow in wind thermal power systems", v: "Electrical Engineering", doi: "10.1007/s00202-015-0357-y" },
      { y: 2015, a: "FAZIL KAYTEZ, TAPLAMACIOĞLU MÜSLÜM CENGİZ, ÇAM ERTUĞRUL, HARDALAÇ FIRAT", t: "Forecasting electricity consumption A comparison of regression analysis neural networks and least squares support vector machines", v: "International Journal of Electrical Power & Energy Systems", d: "67, 431–438", doi: "10.1016/j.ijepes.2014.12.036" },
      { y: 2015, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL, EKE İBRAHİM", t: "AN APPLICATION OF ENVIRONMENTAL ECONOMIC DISPATCH USING GENETIC ALGORITHM", v: "The Online Journal of Science and Technology", d: "6(1), 1–4", note: "Dergi adındaki “Techology” yazımı düzeltildi." },
      { y: 2015, a: "ARSLAN ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "The Analysis of Wind Data With Rayleigh Distribution and Optimum Turbine and Cost Analysis in Elmadağ Turkey", v: "İstanbul University – IU Journal of Electrical and Electronics Engineering", d: "15(1), 1907–1912", note: "“Dıstribution”, “ın” ve “stanbul” yazımları düzeltildi." },
      { y: 2014, a: "ZORLU ESRA, LÜY MURAT, BARIŞÇI NECAATTİN, ÇAM ERTUĞRUL", t: "LEVENBERG-MARQUARDT (LM) VE RESILIENT BACKPROPAGATION (RBP) YAPAY SİNİR AĞI ALGORİTMALARININ KIRŞEHİR İLİ RÜZGÂR HIZI TAHMİNİNDE UYGULANMASI VE KARŞILAŞTIRILMASI", v: "International Refereed Journal of Engineering and Sciences", d: "2(1), 27–37" },
      { y: 2007, a: "AYATA TAHİR, ÇAM ERTUĞRUL, YILDIZ OSMAN", t: "Adaptive neuro fuzzy inference systems ANFIS application to investigate potential use of natural ventilation in new building designs in Turkey", v: "Energy Conversion and Management", d: "48(5), 1472–1479", doi: "10.1016/j.enconman.2006.12.008" },
      { y: 2007, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "An adaptive control application in a large thermal combined power plant", v: "Energy Conversion and Management", d: "48(1), 174–183", doi: "10.1016/j.enconman.2006.04.014" },
      { y: 2007, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "Experimental modelling and simulation with adaptive control of power plant", v: "Energy Conversion and Management", d: "48(3), 787–796", doi: "10.1016/j.enconman.2006.09.002" },
      { y: 2006, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, TİRYAKİ HASAN", t: "A fuzzy logic controller application for thermal power plants", v: "Energy Conversion and Management", d: "47(4), 442–458", doi: "10.1016/j.enconman.2005.05.010" },
      { y: 2006, a: "ÇAM ERTUĞRUL, YILDIZ OSMAN", t: "Prediction of Wind Speed and Power in the Central Anatolian Region of Turkey by Adaptive Neuro-Fuzzy Inference Systems (ANFIS)", v: "Turkish Journal of Engineering and Environmental Sciences", d: "35–41" },
      { y: 2005, a: "ÇAM ERTUĞRUL, ORHAN SADETTİN, LÜY MURAT", t: "An analysis of cracked beam structure using impact echo method", v: "NDT & E International", d: "38(5), 368–373", doi: "10.1016/j.ndteint.2004.10.009" },
      { y: 2005, a: "ÇAM ERTUĞRUL, KOCAARSLAN İLHAN", t: "A fuzzy gain scheduling PI controller application for an interconnected electrical power system", v: "Electric Power Systems Research", d: "73(3), 267–274", doi: "10.1016/j.epsr.2004.06.013" },
      { y: 2005, a: "ÇAM ERTUĞRUL, ARCAKLIOĞLU EROL, ÇAVUŞOĞLU ABDULLAH, AKBIYIK BİLGE", t: "A classification mechanism for determining average wind speed and power in several regions of Turkey using artificial neural networks", v: "Renewable Energy", d: "30(2), 227–239", doi: "10.1016/j.renene.2004.05.008" },
      { y: 2005, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "Load frequency control in two area power systems using fuzzy logic controller", v: "Energy Conversion and Management", d: "46(2), 233–243", doi: "10.1016/j.enconman.2004.02.022" },
      { y: 2005, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "Fuzzy logic controller in interconnected electrical power systems for load frequency control", v: "Electrical Power and Energy Systems", d: "542–549", doi: "10.1016/j.ijepes.2005.06.003" }
    ],

    national: [
      { y: 2024, a: "AYDIN MEHMET SAFA, ÇAM ERTUĞRUL", t: "Application of Chaotic Maps to Economic Load Dispatch Problem", v: "Karadeniz Fen Bilimleri Dergisi", d: "14(3), 1630–1639", doi: "10.31466/kfbd.1530071" },
      { y: 2024, a: "ARIKAN YILDIZ YAĞMUR, AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "A Comprehensive Research on Ensuring Energy Efficiency in Rail Systems", v: "International Journal of Engineering Research and Development", d: "16(1), 30–46", doi: "10.29137/umagd.1347640" },
      { y: 2023, a: "İNCE MUHAMMET EMİN, KURNAZ ÇETİN, ÇAM ERTUĞRUL", t: "Tri-Band Antenna and Rectifier Design for RF Energy Harvesting Applications", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", d: "15(2), 794–803", doi: "10.29137/umagd.1314713" },
      { y: 2023, a: "GÜNGÜNEŞ RAMAZAN, ATEŞ VOLKAN, ÇAM ERTUĞRUL", t: "Şehir İçi Raylı Sistem Araçlarında Verimli Dinamik Sürüş Tekniği Modellemesi ve Sürekli Zaman Karınca Kolonisi Algoritması (ACOR) ile Optimizasyonu", v: "Karadeniz Fen Bilimleri Dergisi", d: "13(3), 1169–1191", doi: "10.31466/kfbd.1311789" },
      { y: 2022, a: "KALELİ ALİRIZA, Kılıç Andaç, Munğan Mehmet, Ak Mehmet Akif, ÇAM ERTUĞRUL", t: "Design and Real-time Implementation of Cable Fault Detector for Medium Voltage Underground Electricity Networks", v: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", d: "14(2), 705–711", doi: "10.29137/umagd.1137861" },
      { y: 2017, a: "ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Rüzgar ve Güneş Enerjisi Sistemlerinin Fizibilite Analizlerinin Web Tabanında Gerçekleştirilmesi", v: "International Journal of Engineering Research and Development", d: "9(1), 1–10", note: "Dergi adındaki “Develpment” yazımı düzeltildi." },
      { y: 2017, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "SELECTION OF A SOLAR POWER PLANT LOCATION BY USING AHP METHOD", v: "International Journal of Energy Applications and Technologies", d: "4(3), 122–128", flag: "Aşağıdaki Amasra makalesiyle cilt/sayfa bilgisi birebir aynı — teyit edilecek." },
      { y: 2017, a: "ARIKAN YAĞMUR, AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "SELECTION OF A SUITABLE WIND POWER PLANT WITH ECONOMICAL ANALYSIS FOR AMASRA CITY, TURKEY", v: "International Journal of Energy Applications and Technologies", d: "4(3), 122–128", flag: "Yukarıdaki AHP makalesiyle cilt/sayfa bilgisi birebir aynı — teyit edilecek." },
      { y: 2014, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ERTEN MUSTAFA YASİN, ÇAM ERTUĞRUL", t: "Kırıkkale Üniversitesi'nde Kurulacak Olan Rüzgar Türbini İçin Enerji ve Maliyet Hesabının Yapılması", v: "International Journal of Engineering Research and Development", d: "4(2)", note: "Başlıktaki fazladan tırnaklar ve dergi adındaki eksik “I” düzeltildi." },
      { y: 2014, a: "GÖRGÜLÜ SONAY, UZUN İBRAHİM, ÇAM ERTUĞRUL, LÜY MURAT", t: "Hafif Raylı Sistemlerde Lazerli Engel Algılayıcı Sistem Tasarımı", v: "Türkiye'de ve Dünyada Otomasyon", d: "70–74", note: "“Otomayon” yazımı düzeltildi." },
      { y: 2014, a: "KÖSTEKÇİ FATİH, ARIKAN YAĞMUR, AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Rüzgar Enerjisi Potansiyel ve Ekonomik Analizinin Profilab_Expert Kullanılarak Gerçekleştirilmesi", v: "3e-Electrotech", d: "132–138" },
      { y: 2010, a: "YALÇIN ENES, ÇAM ERTUĞRUL, VARDAR TEVFİK, LÜY MURAT", t: "PID Kontrolör ile İki Bölgeli Güç Sistemlerinde Yük Frekans Kontrolünün İncelenmesi", v: "International Journal of Engineering Research and Development", d: "2(1)", note: "Başlık sonundaki “İncelenmesİ” ve dergi adındaki eksik “I” düzeltildi." },
      { y: 2010, a: "VARDAR TEVFİK, ÇAM ERTUĞRUL, YALÇIN ENES", t: "Reaktif Güç Kompanzasyonu ile Enerji Verimliliği ve Kamu Kurumlarında Reaktif Güç Kompanzasyonu", v: "International Journal of Engineering Research and Development", d: "2(2)" },
      { y: 2010, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, TİRYAKİ HASAN", t: "An Investigation Of Productivity In Boilers Of Thermal Power Plants With Fuzzy Gain Scheduled PI Controller", v: "International Journal of Engineering Research & Development", d: "2(1)" },
      { y: 2009, a: "LÜY MURAT, KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "BİR TERMİK ELEKTRİK SANTRALİNDE YAPAY SİNİR AĞLARI KONTROLÖRÜN ETKİLERİNİN İNCELENMESİ", v: "International Journal of Engineering Research & Development", d: "1(1)", note: "“AGLARI” yazımı “AĞLARI” olarak düzeltildi." },
      { y: 2004, a: "ÇAM ERTUĞRUL, LÜY MURAT, ORHAN SADETTİN", t: "Detection of Defects in a Cantilever Beam Using Modal Test Data", v: "Pamukkale Üniversitesi Dergisi", d: "10(3), 327–331" },
      { y: 2004, a: "ÇAM ERTUĞRUL, KOCAARSLAN İLHAN", t: "Load-Frequency Control in Two Area Power System", v: "Teknoloji", d: "197–204" },
      { y: 2002, a: "ÇAM ERTUĞRUL, KOCAARSLAN İLHAN", t: "Tek Bölgeli Güç Sistemlerinde Bulanık Mantık ile Yük-Frekans Kontrolü", v: "Teknoloji", d: "73–77" }
    ],

    conferences: [
      { y: 2019, a: "AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Optimal Operation of Virtual Power Plant in a Day Ahead Market", v: "2019 3rd International Symposium on Multidisciplinary Studies and Innovative Technologies (ISMSIT)", doi: "10.1109/ISMSIT.2019.8932764" },
      { y: 2019, a: "ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Optimizing of Speed Profile in Electrical Trains for Energy Saving with Dynamic Programming", v: "2019 3rd International Symposium on Multidisciplinary Studies and Innovative Technologies (ISMSIT)", doi: "10.1109/ISMSIT.2019.8932874" },
      { y: 2017, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Selection of a Solar Power Plant Location by Using AHP Method", v: "5th International Conference on Advanced Technology & Sciences (ICAT'17)", d: "415–419", merged: 3, note: "CV'de 3 kez listelenmiş; sayfa bilgisi olan kayıt esas alındı." },
      { y: 2017, a: "ARIKAN YAĞMUR, AKKAŞ ÖZGE PINAR, ÇAM ERTUĞRUL", t: "Selection of a Suitable Wind Power Plant with Economical Analysis for Amasra City Turkey", v: "5th International Conference on Advanced Technology & Sciences (ICAT'17)", d: "420–424", merged: 2, note: "CV'de 2 kez listelenmiş; sayfa bilgisi olan kayıt esas alındı." },
      { y: 2017, a: "LÜY MURAT, CİVELEK ZAFER, ÇAM ERTUĞRUL", t: "Individual Pitch Angle Method for Mitigating Mechanical Loads in Wind Turbines", v: "I. International Scientific and Vocational Studies Congress" },
      { y: 2017, a: "ATEŞ VOLKAN, LÜY MURAT, BARIŞÇI NECAATTİN, ÇAM ERTUĞRUL", t: "Short-Term Load Forecasting Model Using Flower Pollination Algorithm", v: "3rd International Conference on Science, Ecology and Technology", note: "Konferans adındaki “Acology” yazımı düzeltildi." },
      { y: 2017, a: "ULAMIŞ FARUK, ÇAM ERTUĞRUL, LÜY MURAT", t: "GPS Sinyalinin Olmadığı Ortamlarda Bulanık Mantık Tabanlı Parakete Hesabıyla Pozisyon Tahmini", v: "2. Uluslararası Savunma Sanayi Sempozyumu" },
      { y: 2017, a: "Aksakal Ayşegül, ARIKAN YAĞMUR, ATEŞ VOLKAN, ÇAM ERTUĞRUL", t: "Demand-Side Management Application for the Kırıkkale University, Turkey", v: "5th International Conference on Advanced Technology & Sciences (ICAT'17)", d: "699–703" },
      { y: 2017, a: "LÜY MURAT, ATEŞ VOLKAN, BARIŞÇI NECAATTİN, ÇAM ERTUĞRUL", t: "Genetic Algorithm Based Fuzzy Logic System for Short Term Load Forecasting", v: "5th International Conference on Advanced Technology & Sciences (ICAT'17)", d: "688–692" },
      { y: 2017, a: "ERGÜZEN ATİLLA, CİHAN ŞEYMA, ATEŞ VOLKAN, ÇAM ERTUĞRUL", t: "A NEW SOFTWARE DESIGN FOR MUDEK ACCREDITATION PROCESS THE APPLICATION OF KIRIKKALE UNIVERSITY", v: "5th International Conference on Advanced Technology & Sciences (ICAT'17)", d: "314–318" },
      { y: 2017, a: "BULUT FATİH, LÜY MURAT, ÇAM ERTUĞRUL", t: "The Effects Of Incentives On Renewable Energy Resources For Home Users", v: "5th International Conference on Advanced Technology & Sciences (ICAT'17)", d: "428–432" },
      { y: 2016, a: "ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Multi Criteria Decision Making on Selection of Wind Turbine Using AHP VIKOR Methods", v: "8th International Ege Energy Symposium" },
      { y: 2016, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Economic and Environmental Dispatch of Power Systems by Using Analytic Hierarchy Process AHP Method", v: "8th Ege Energy Symposium and Exhibition" },
      { y: 2016, a: "GÖREL GÖKSU, ÇAM ERTUĞRUL", t: "The Solar Panel Surface Temperature Control by Using Genetic PI and Fuzzy PI Controller", v: "8th International Ege Energy Symposium and Exhibition" },
      { y: 2016, a: "GÖREL GÖKSU, ÇAM ERTUĞRUL", t: "Implementation of FUZZY PI for Load Frequency Control in Photovoltaic Energy Systems", v: "8th International Ege Energy Symposium and Exhibition" },
      { y: 2016, a: "GÜCÜYETMEZ MEHMET, ÇAM ERTUĞRUL", t: "Installed Wind Energy Demand Estimation of Turkey Power System", v: "8th International Ege Energy Symposium and Exhibition" },
      { y: 2016, a: "ÜSTÜNOL YASİN, ÇAM ERTUĞRUL, ARIKAN YAĞMUR", t: "Modeling and Simulation of High Precision Closed Loop Fiber Optic Gyroscope", v: "8th Ege Energy Symposium" },
      { y: 2015, a: "AKKAŞ ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL, EKE İBRAHİM", t: "Genetik Algoritma Kullanarak Örnek Bir Güç Sistemi İçin Ekonomik Dağıtım Analizi", v: "Otomatik Kontrol Ulusal Toplantısı (TOK'2015)" },
      { y: 2015, a: "CİVELEK ZAFER, LÜY MURAT, ÇAM ERTUĞRUL, GÖREL GÖKSU", t: "A New Fuzzy Controller for Adjusting of Pitch Angle of Wind Turbine", v: "ISTEC 2015 International Science and Technology Conference", d: "644–652" },
      { y: 2015, a: "GÖREL GÖKSU, ÇAM ERTUĞRUL, LÜY MURAT, GÜRBÜZ RIZA", t: "Operation of Load Frequency Control with PID Controller in Single Area Renewable Green Photovoltaic Energy Systems", v: "1st International Conference on Environmental Science and Technology (ICOEST)", d: "312–316" },
      { y: 2015, a: "ATEŞ VOLKAN, LÜY MURAT, BARIŞÇI NECAATTİN, ÇAM ERTUĞRUL", t: "Short Term Load Forecasting Using Artificial Neural Networks with Supply Demand Based Hourly Information", v: "Proceedings of the IRES 21st International Conference", d: "10–14" },
      { y: 2015, a: "SALİH İBRAHİM AKIN, UZUN İBRAHİM, LÜY MURAT, ÇAM ERTUĞRUL, SONAY GÖRGÜLÜ BALCI", t: "Designing a Lazer Based Obstacle Detection System for Light Rail Transportation Systems", v: "International Congress on Advanced Railway Engineering" },
      { y: 2015, a: "HALTAŞ KADİR, LÜY MURAT, ERGÜZEN ATİLLA, ÇAM ERTUĞRUL, AKALP FETHULLAH MUSTAFA", t: "Uzaktan Eğitimde Modern Ders İçerikleri Geliştirme Yazılım Uygulaması", v: "ISTEC 2015 International Science and Technology Conference", d: "588–595" },
      { y: 2015, a: "GÜCÜYETMEZ MEHMET, ÇAM ERTUĞRUL", t: "Aynı Güç Üretimi İçin Termal ve Rüzgar Baralarının Yakıt Maliyeti ve Emisyon Açısından Karşılaştırılması", v: "3. İzmir Rüzgar Sempozyumu" },
      { y: 2015, a: "ARSLAN ÖZGE PINAR, ARIKAN YAĞMUR, ÇAM ERTUĞRUL, EKE İBRAHİM", t: "An Application of Environmental Economic Dispatch Using Genetic Algorithm", v: "ISTEC 2015 International Science and Technology Conference", d: "657–660" },
      { y: 2015, a: "GÖREL GÖKSU, ÇAM ERTUĞRUL, LÜY MURAT, CİVELEK ZAFER", t: "Genetic Based PI Controller for Cooling Independent PV Systems", v: "1st International Conference on Environmental Science and Technology (ICOEST)", d: "45–50" },
      { y: 2014, a: "ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Wind Potential of Elmadağ Region", v: "7th Ege Energy Symposium" },
      { y: 2014, a: "KÖSTEKÇİ FATİH, ARIKAN YAĞMUR, ÇAM ERTUĞRUL", t: "Wind Turbine Economic Analysis and Experiment Set Applications with Using Rayleigh Statistical Method", v: "International Conference on Electronic, Computer and Automation Technologies" },
      { y: 2008, a: "LÜY MURAT, KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, TAPLAMACIOĞLU MÜSLÜM CENGİZ", t: "Load Frequency Control in a Single Area Power System by Artificial Neural Network (ANN)", v: "Fourth International Conference on Technical and Physical Problems of Power Engineering", d: "94–99", note: "Başlıktaki “Sıngle”, “Artıfıcıal” yazımları düzeltildi." },
      { y: 2008, a: "GÖZDE HALUK, TAPLAMACIOĞLU MÜSLÜM CENGİZ, KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "İki Bölgeli Güç Sisteminde Parçacık Sürüsü Algoritması İle Yük-Frekans Kontrolü Optimizasyonu", v: "ELECO 2008, Elektrik-Elektronik ve Bilgisayar Mühendisliği Sempozyumu" },
      { y: 2008, a: "GÖZDE HALUK, TAPLAMACIOĞLU MÜSLÜM CENGİZ, KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "Particle Swarm Optimization Based Load Frequency Control in a Single Area Power System", v: "TPE-2008, Fourth International Conference on Technical and Physical Problems of Power Engineering", d: "65–70", note: "Başlıktaki noktasız “ı” yazım hataları düzeltildi." },
      { y: 2007, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, TİRYAKİ HASAN, AKBIYIK BİLGE", t: "Bir Termik Elektrik Santralinde Kontrol Yönteminin Üretime Olan Etkilerinin Karşılaştırılması", v: "9th International Combustion Symposium", d: "402–414" },
      { y: 2005, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, TİRYAKİ HASAN, TAPLAMACIOĞLU MÜSLÜM CENGİZ", t: "A Fuzzy PI Controller Application in Boilers of Thermal Power Plants", v: "ELECO'05", d: "83–87" },
      { y: 2005, a: "TİRYAKİ HASAN, KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, AKBIYIK BİLGE", t: "Bir Termik Santralde Güç ve Entalpi Kontrolünün Bulanık Mantıkla Sağlanması", v: "Akıllı Sistemlerde Yenilikler ve Uygulamaları Sempozyumu", d: "42–45" },
      { y: 2005, a: "ÇAM ERTUĞRUL, KARATEPE ENGİN, YILDIZ OSMAN", t: "Marmara Bölgesinde Ortalama Rüzgar Hız ve Güç Değerlerinin Bulanık Mantık Yöntemiyle Tahmini", v: "Bilimde Modern Yöntemler Sempozyumu (BMYS'2005)", d: "123–130" },
      { y: 2005, a: "ÇAM ERTUĞRUL, ORHAN SADETTİN, LÜY MURAT, ARSLAN HAKAN, EREL ŞERAFETTİN", t: "Defect Analysis in Different Alloying Brass Beams Using Non-Destructive Technique", v: "ELECO'05 Fourth International Conference on Electrical and Electronics Engineering", d: "195(198)" },
      { y: 2005, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, EKE İBRAHİM, TİRYAKİ HASAN", t: "Bir Hidroelektrik Santralde Bulanık Mantık Kontrolör Uygulaması", v: "TOK'05 Otomatik Kontrol Ulusal Toplantısı", d: "563–568" },
      { y: 2004, a: "ÇAM ERTUĞRUL, KOCAARSLAN İLHAN, LÜY MURAT", t: "2nd International Conference on Technical & Physical Problems in Power Engineering", v: "2nd International Conference on Technical & Physical Problems in Power Engineering", d: "145–149", flag: "CV'de bildiri başlığı yerine konferans adı yazılmış — doğru başlık sorulacak." },
      { y: 2004, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL, TİRYAKİ HASAN", t: "An Investigation of Cleanness in Boilers of Thermal Power Plants with Fuzzy Logic Controller", v: "2nd International Conference on Technical & Physical Problems in Power Engineering", d: "668–672" },
      { y: 2003, a: "ÇAM ERTUĞRUL, LÜY MURAT, KOCAARSLAN İLHAN, TAPLAMACIOĞLU MÜSLÜM CENGİZ", t: "Defect Detection in a Cantilever Beam from Vibration Data", v: "ELECO'03 Third International Conference on Electrical & Electronics Engineering", d: "212–216" },
      { y: 2003, a: "ÇAM ERTUĞRUL, KOCAARSLAN İLHAN, İSKENDER İRES, TAPLAMACIOĞLU MÜSLÜM CENGİZ", t: "Load Frequency Control in a Single Area Power System Using Fuzzy Logic Controller", v: "3rd International Advanced Technologies Symposium" },
      { y: 2003, a: "ÇAM ERTUĞRUL, LÜY MURAT", t: "IP Telefon Teknolojisi", v: "21. Yüzyılın Başında Kırıkkale Sempozyumu", d: "577–587" },
      { y: 2002, a: "ÇAM ERTUĞRUL, KOCAARSLAN İLHAN", t: "Generation Electricity By Means of a New Type Blade", v: "First International Conference on Technical & Physical Problems in Power Engineering", d: "673–675" },
      { y: 2002, a: "KOCAARSLAN İLHAN, ÇAM ERTUĞRUL", t: "İki Bölgeli Enterkonnekte Güç Santrallerinin Yük-Frekans Kontrolü", v: "TOK'02 Otomatik Kontrol Ulusal Toplantısı", d: "631–637" }
    ],

    books: [
      { y: 2010, a: "ÇAM ERTUĞRUL, KOCAARSLAN İLHAN", t: "Load-Frequency Control of Hydroelectric Power Plants: Fuzzy Logic Application", v: "Power Plant Application of Advanced Control Techniques, Verlag ProcessEng Engineering GmbH", note: "“Appplication” yazımı düzeltildi." }
    ]
  },

  /* Ham kayıt adetleri (CV'de görünen satır sayıları) — doğrulama için */
  rawCounts: { international: 63, national: 23, conferences: 47, books: 1, projects: 31, theses: 23, editorships: 15, courses: 10 },

  /* ---------------------------------------------------------------
     PROJELER — leader: CV'deki "Yürütücü" alanı (yoksa null)
     --------------------------------------------------------------- */
  projects: [
    { program: "TÜBİTAK 2219", funder: "TÜBİTAK", t: "Investigating the effects of high renewable penetration on load frequency stability and solutions to reduce these effects", detail: "Doktora Sonrası Yurt Dışı Araştırma Programı", start: 2025, end: 2025, leader: "ERTUĞRUL ÇAM" },
    { program: "TÜBİTAK 1831", funder: "TÜBİTAK", t: "Karbonsuz Gelecek İçin İlk Adım", start: 2025, end: 2025, leader: null },
    { program: "TÜBİTAK 1507", funder: "TÜBİTAK", t: "LUVİONTEC İleri Teknoloji Makine Sanayi ve Ticaret Limited Şti.-1", start: 2024, end: 2025, leader: null },
    { program: "TÜBİTAK 1507", funder: "TÜBİTAK", t: "LUVİONTEC İleri Teknoloji Makine Sanayi ve Ticaret Limited Şti.-2", start: 2024, end: 2025, leader: null },
    { program: "TÜBİTAK 1507", funder: "TÜBİTAK", t: "Elektrik Dağıtım Şirketleri için Akıllı Şebeke Modülü Geliştirilmesi", start: 2023, end: 2025, leader: null },
    { program: "TÜBİTAK 1507", funder: "TÜBİTAK", t: "Enerpower Enerji Teknoloji Yatırım Sanayi ve Ticaret A.Ş.", start: 2023, end: 2025, leader: null },
    { program: "TÜBİTAK 1001", funder: "TÜBİTAK", t: "Elektrikli Araçlarda Kullanılan Bataryalar İçin Optimal Geometriye Sahip Konformal Soğutucu Kanal Tasarımı ve Otonom Batarya Termal Yönetim Sistemi Uygulaması", start: 2023, end: 2025, leader: "ALİRIZA KALELİ" },
    { program: "EPDK", funder: "EPDK", t: "Orta Gerilim Yeraltı Elektrik Şebekesi için Kablo Arıza Tespit Cihazı Geliştirilmesi Faz-2 Projesi", start: 2023, end: 2025, leader: null },
    { program: "EPDK", funder: "EPDK", t: "Düşük Frekans Yöntemiyle Kablo Hatalarının Tespitine Yönelik Yerli Cihaz Geliştirilmesi", start: 2022, end: 2024, leader: null },
    { program: "EPDK", funder: "EPDK", t: "Dağıtım Trafolarının Yağ Yaşlanma, Yağ Seviyesi İzleme ve Analiz Amaçlı Fiber Optik Tabanlı Yerli Sensör Tasarımı", start: 2022, end: 2024, leader: null },
    { program: "TÜBİTAK 1507", funder: "TÜBİTAK", t: "Elektrik Dağıtım Şebekelerinde İş Sağlığı ve Güvenliği Amaçlı Kişisel Elektrik Alan Dedektörü", start: 2022, end: 2023, leader: null },
    { program: "KOSGEB", funder: "KOSGEB", t: "Akıllı Enerji Tüketimi Takip ve Analiz Cihazı", start: 2020, end: 2021, leader: "RAMAZAN GÜNGÜNEŞ" },
    { program: "TÜBİTAK 1507 (TEYDEB)", funder: "TÜBİTAK", t: "Elektrik Dağıtım Sisteminde Hizmet Kalitesinin İyileştirilmesi için IoT Tabanlı İzleme ve Kontrol Donanımlarının Geliştirilmesi ve Uygulaması", start: 2019, end: 2021, leader: null, merged: 2, note: "“TÜBİTAK 1507” ve “TEYDEB 1507” başlıklarıyla iki kez listelenmiş; tek kayıt." },
    { program: "BAP", funder: "BAP", t: "Kırıkkale Üniversitesi Tıp Fakültesi Tesisatı Enerji Kalitesi İzleme ve Analizi Projesi", start: 2019, end: 2021, leader: "ERTUĞRUL ÇAM" },
    { program: "BAP", funder: "BAP", t: "Raylı Sistem Aracının Hız Yörüngesinin Optimize Edilmesi", start: 2019, end: 2019, leader: "ERTUĞRUL ÇAM" },
    { program: "KOSGEB", funder: "KOSGEB", t: "Yapı ve Sistemlerde Algılanması Güç Olan Değişimlerin Ortaya Çıkarılması İçin Görüntü İşleme Yöntemli Temassız Titreşim Tespit Donanım ve Yazılımı Tasarımı", start: 2019, end: 2020, leader: "HÜSEYİN GÜRBÜZ" },
    { program: "Kırıkkale Ü. BAP", funder: "BAP", t: "Türkiye Gün Öncesi Elektrik Piyasasında Piyasa Takas Fiyatı (PTF) Tahmini İçin Yeni Yöntem Önerisi", start: 2018, end: 2019, leader: "ERTUĞRUL ÇAM" },
    { program: "Kırıkkale Ü. BAP", funder: "BAP", t: "Şehir İçi Raylı Sistemlerde Enerji Yönetiminin Gerçekleştirilmesi", start: 2018, end: 2019, leader: "ERTUĞRUL ÇAM", note: "“Yönetimin” yazımı “Yönetiminin” olarak düzeltildi." },
    { program: "BAP", funder: "BAP", t: "2D Güneş Takip Sistemi", start: 2017, end: 2019, leader: "MURAT LÜY" },
    { program: "TÜBİTAK 1001", funder: "TÜBİTAK", t: "Rüzgâr ve Güneş Enerji Sistemlerinde Web Tabanlı Noktasal Karar Destek Sistem Yazılımı", start: 2015, end: 2017, leader: "ERTUĞRUL ÇAM" },
    { program: "Kırıkkale Ü. BAP", funder: "BAP", t: "Kırıkkale Üniversitesi Mühendislik Fakültesi Enerji Yönetimi İçin Talep Tarafı Yöntemi Uygulaması", start: 2016, end: 2017, leader: "ERTUĞRUL ÇAM" },
    { program: "TÜBİTAK 2209-B", funder: "TÜBİTAK", t: "Rüzgâr Yön ve Şiddetinin Hesaplanarak Rüzgâr Türbinleri İçin Otomatik Güvenli Uyarı Sisteminin Geliştirilmesi", start: 2016, end: 2017, leader: null },
    { program: "BAP", funder: "BAP", t: "Hafif Raylı Sistemlerde Güzergah Haritasının Çıkartılması ve Kritik Hızların Belirlenmesi", start: 2016, end: 2018, leader: "MURAT LÜY" },
    { program: "BAP", funder: "BAP", t: "Türkiye'nin Uzun Dönemli Elektrik Tüketiminin Yapay Zeka Teknikleri Kullanılarak Tahmin Edilmesi", start: 2016, end: 2017, leader: "MURAT LÜY", merged: 2, note: "İki kez listelenmiş (biri “&#39;” karakter hatalı); tek kayıt." },
    { program: "Ahiler Kalkınma Ajansı", funder: "Kalkınma Ajansı", t: "Kırıkkale Üniversitesi Rüzgar Türbini Mükemmeliyet Merkezi", detail: "Kalkınma Bakanlığı", start: 2013, end: 2015, leader: null },
    { program: "Ahiler Kalkınma Ajansı", funder: "Kalkınma Ajansı", t: "Kırıkkale'de Rüzgar ve Biyomas Potansiyeli Fizibilite Projesi", detail: "Kalkınma Bakanlığı", start: 2013, end: 2013, leader: null },
    { program: "Kırıkkale Ü. BAP", funder: "BAP", t: "Farklı çap ve rüzgâr hızları için kontrollü rüzgâr türbini tasarımı ve güç ve verimlilik analizi otonom bir rüzgar türbini için güç ve verimliliğin incelenmesi", start: 2012, end: 2013, leader: "ERTUĞRUL ÇAM" },
    { program: "SAN-TEZ", funder: "Sanayi Bakanlığı", t: "Hafif Raylı Sistemlerde Lazerli Engel Algılayıcı Sistem Tasarımı", start: 2012, end: 2013, leader: null },
    { program: "Kırıkkale Ü. BAP", funder: "BAP", t: "Güneş Enerjisi Destekli Bir Soğutma Ünitesinin Tasarımı ve Geliştirilmesi", start: 2012, end: 2013, leader: "ŞERAFETTİN EREL" }
  ],

  /* ---------------------------------------------------------------
     TEZ DANIŞMANLIĞI
     --------------------------------------------------------------- */
  theses: [
    { level: "Doktora", y: 2026, t: "Düşük Ataletli Çoklu Enerji Dönüşümüne Sahip Mikro Şebekelerde Şebeke Oluşturan ve Şebeke Takip Eden Eviricilerin Hiyerarşik Dağıtık Koordinasyonu ile Yük Frekans Kontrolü", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Doktora", y: 2025, t: "Hibrit Radar Sistemleri ile Hayati Bulgu/Duvar Arkası İnsan Tespiti", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Doktora", y: 2023, t: "Akıllı şebekelerde sanal güç santraline entegre edilen raylı sistemlerin yapay zekâ temelli enerji optimizasyonu ve santrale etkisi", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Doktora", y: 2021, t: "Raylı sistemlerin modellenmesi ve sezgisel yöntemlerle enerji etüdünün gerçekleştirilmesi", u: "Kırıkkale Üniversitesi", status: "Tamamlandı", note: "“vesezgisel” bitişik yazımı ayrıldı." },
    { level: "Doktora", y: 2020, t: "Gün öncesi elektrik piyasasında yer alan sanal güç santralinin optimum teklif ve işletme stratejisinin belirlenmesi", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Doktora", y: 2017, t: "Güneş enerji sistemli iki bölgeli enterkonnekte şebekede modern kontrol teknikleri ile yük-frekans kontrolü", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Doktora", y: 2016, t: "Enterkonnekte güç sistemlerinde rüzgâr enerji sistemlerinin güç akış analizine etkilerinin modern optimizasyon teknikleri ile incelenmesi", u: "Kırıkkale Üniversitesi", status: "Tamamlandı", note: "PDF'teki birleşik (combining) nokta karakterleri temizlendi." },
    { level: "Yüksek Lisans", y: 2026, t: "Dağıtık Üretim İçeren Kırsal Dağıtım Şebekelerinde Hibrit Arıza Yeri Tespiti: Fizik Tabanlı Yöntemlerin Yapay Zekâ ile İyileştirilmesi", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Yüksek Lisans", y: 2024, t: "Güneş Fotovoltaik Sistemin IoT Teknolojisi Kullanarak Gerçek Zamanlı İzlenmesi ve Maximum Verimde Yapay Zekâ Modellerinin Geliştirilmesi", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Yüksek Lisans", y: 2024, t: "Kaotik haritalama algoritmalarıyla parametreleri ayarlanan parçacık sürü optimizasyonu ile ekonomik yük dağıtımı", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2024, t: "Mikro Şebekelerde Yenilenebilir Enerji Kaynaklarının Entegrasyonu ve Etkin Yönetimi", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Yüksek Lisans", y: 2023, t: "Hücresel haberleşme frekanslarında RF enerji hasat sisteminin tasarımı ve uygulanması", u: "Ondokuz Mayıs Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2023, t: "Samsun ili elektrik tüketimi verilerinin incelenmesi", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Yüksek Lisans", y: 2023, t: "Dağıtım Sistemleri İçin Güç Kalitesi İzleme Sistemi Tasarımı", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Yüksek Lisans", y: 2023, t: "Güneş Enerji Sistemlerinin Ekonomik Analizi", u: "Samsun Üniversitesi", status: "Devam Ediyor" },
    { level: "Yüksek Lisans", y: 2020, t: "Fotovoltaik sistemlerinde hata bulma ve engelleme yöntemleri ve algoritmaları", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2019, t: "Elektrikle çalışan araçların elektrik şebekesine olan etkilerinin incelenmesi ve şarj istasyonu tesislerinin yerleşimlerinin belirlenmesi", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2017, t: "Türkiye'deki resmi dairelerde talep tarafı yönetimi ve yapay zeka uygulamaları", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2016, t: "Yüksek hassasiyetli fiber optik jiroskopun modellenmesi ve simülasyonu", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2015, t: "Güç sistemlerinin ekonomik ve çevresel ekonomik yük dağıtımında yeni optimizasyon tekniklerinin kullanımı", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2014, t: "Yenilenebilir enerji sistem yatırımlarında enerji potansiyeli ve ekonomik analiz tabanlı yazılım tasarımı", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2014, t: "Bir bölgenin rüzgar verileri kullanılarak Rayleigh yöntemi ile rüzgar türbini ekonomiklik analizi ve deneysel uygulaması", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" },
    { level: "Yüksek Lisans", y: 2006, t: "Erbiyum katkılı fiber yükselteç (EDFA) karakteristiklerinin incelenmesi", u: "Kırıkkale Üniversitesi", status: "Tamamlandı" }
  ],

  /* ---------------------------------------------------------------
     EDİTÖRLÜK — CV'deki "Editörlük" başlığı. kind: journal = dergi/kitap,
     article = makale bazlı kayıt (SCI-Expanded, TÜBİTAK) — müşteriyle netleşecek
     --------------------------------------------------------------- */
  editorships: [
    { y: 2021, t: "International Journal of Engineering Research and Development", index: "TR Dizin", publisher: "Kırıkkale University", kind: "journal", merged: 2, note: "Aynı yıl için iki kez listelenmiş; tek kayıt." },
    { y: 2020, t: "International Journal of Engineering Research and Development", index: "TR Dizin", publisher: "Kırıkkale University", kind: "journal", note: "“Internetional” yazımı düzeltildi." },
    { y: 2019, t: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", index: "TR Dizin", publisher: "Kırıkkale Üniversitesi", kind: "journal" },
    { y: 2018, t: "Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi", index: "TR Dizin", publisher: "Kırıkkale Üniversitesi", kind: "journal" },
    { y: 2018, t: "International Scientific and Vocational Studies Journal", index: "Alan endeksleri", publisher: "DergiPark / Isosjournal", kind: "journal", merged: 2, note: "DergiPark ve Isosjournal platformlarıyla iki kez listelenmiş; tek kayıt." },
    { y: 2018, t: "Geleceğin Dünyasında Bilimsel ve Mesleki Çalışmalar, Mühendislik ve Teknoloji", index: "Alan endeksleri", publisher: "Ekin Yayınları", kind: "journal" },
    { y: 2016, t: "Kırıkkale Üniversitesi Uluslararası Mühendislik Araştırma ve Geliştirme Dergisi (IJERAD)", index: "Alan endeksleri", publisher: "KÜ Mühendislik Fakültesi", kind: "journal" },
    { y: 2017, t: "Time series predictive analysis of PV plants specific yield", index: "SCI-Expanded", publisher: "TÜBİTAK", kind: "article" },
    { y: 2017, t: "New technology of PMU phasor measurement in distribution network", index: "SCI-Expanded", publisher: "TÜBİTAK", kind: "article", note: "Başlıktaki “?PMU” karakter hatası düzeltildi." },
    { y: 2017, t: "Optimal parameter tuning of PSS controller for hydel power system with GT dynamics using ant colony optimization", index: "SCI-Expanded", publisher: "TÜBİTAK", kind: "article" },
    { y: 2016, t: "Design and Implementation of SOM Based Software for Electric Load Classification a case study of Iran", index: "SCI-Expanded", publisher: "TÜBİTAK", kind: "article" },
    { y: 2016, t: "Fuzzy control for intelligent truss structure vibration based on adaptive genetic algorithms", index: "SCI-Expanded", publisher: "TÜBİTAK", kind: "article" },
    { y: 2016, t: "An adaptive network based fuzzy inference system with hybrid learning algorithm for fault location in power distribution networks", index: "SCI-Expanded", publisher: "TÜBİTAK", kind: "article" }
  ],

  courses: [
    { t: "Devre Teorisi 1",                level: "Lisans",  lang: "Türkçe", hours: 4, years: "2020–2021" },
    { t: "Devre Teorisi 2",                level: "Lisans",  lang: "Türkçe", hours: 4, years: "2020–2021" },
    { t: "Devre Teorisi Laboratuvarı 1",   level: "Lisans",  lang: "Türkçe", hours: 2, years: "2020–2021" },
    { t: "Devre Teorisi Laboratuvarı 2",   level: "Lisans",  lang: "Türkçe", hours: 2, years: "2020–2021" },
    { t: "Güç Sistem Analizi",             level: "Lisans",  lang: "Türkçe", hours: 3, years: "2020–2021" },
    { t: "Elektrik Tesisleri",             level: "Lisans",  lang: "Türkçe", hours: 3, years: "2020–2021" },
    { t: "Bitirme Projesi",                level: "Lisans",  lang: "Türkçe", hours: 2, years: "2019–2020" },
    { t: "Araştırma Projesi",              level: "Lisans",  lang: "Türkçe", hours: 2, years: "2018–2019" },
    { t: "Yenilenebilir Enerji Kaynakları", level: "Doktora", lang: "Türkçe", hours: 3, years: "2020–2021" },
    { t: "Güç Sistem Planlama",            level: "Doktora", lang: "Türkçe", hours: 3, years: "2020–2021" }
  ]
};
