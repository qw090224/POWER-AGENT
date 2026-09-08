export type PortalLang = 'zh' | 'en' | 'ro' | 'id' | 'ru';

export const portalLanguages: { value: PortalLang; label: string }[] = [
  { value: 'zh', label: '中文' },
  { value: 'en', label: 'English' },
  { value: 'ro', label: 'Română' },
  { value: 'id', label: 'Bahasa Indonesia' },
  { value: 'ru', label: 'Русский' },
];

export const localeStoreKey = 'chdoi-locale';

type Translation = Partial<Record<Exclude<PortalLang, 'zh'>, string>>;

const phraseTranslations: Record<string, Translation> = {
  语言: { en: 'Language', ro: 'Limbă', id: 'Bahasa', ru: 'Язык' },
  业务平台: { en: 'Business platforms', ro: 'Platforme de afaceri', id: 'Platform bisnis', ru: 'Бизнес-платформы' },
  总知识库: { en: 'Knowledge hub', ro: 'Centru de cunoștințe', id: 'Pusat pengetahuan', ru: 'База знаний' },
  专利与智能应用: { en: 'Patents and smart applications', ro: 'Brevete și aplicații inteligente', id: 'Paten dan aplikasi cerdas', ru: 'Патенты и интеллектуальные приложения' },
  返回主页面: { en: 'Back to home', ro: 'Înapoi la pagina principală', id: 'Kembali ke beranda', ru: 'На главную' },
  返回华电国际业务协同主页面: { en: 'Back to CHDOI collaboration home', ro: 'Înapoi la pagina CHDOI', id: 'Kembali ke beranda kolaborasi CHDOI', ru: 'Вернуться на главную CHDOI' },
  国际能源业务总览: { en: 'International energy business overview', ro: 'Prezentare generală a afacerilor energetice internaționale', id: 'Ringkasan bisnis energi internasional', ru: 'Обзор международного энергетического бизнеса' },
  '建设、生产、研发、交易，在同一工作台协同。': { en: 'Construction, production, R&D and trading collaborate in one workspace.', ro: 'Construcția, producția, cercetarea și tranzacționarea colaborează într-un singur spațiu de lucru.', id: 'Konstruksi, produksi, riset, dan perdagangan berkolaborasi dalam satu ruang kerja.', ru: 'Строительство, производство, НИОКР и торговля работают в едином пространстве.' },
  '界面演示 · 实际通讯待国内部署': { en: 'Interface demo · live messaging awaits domestic deployment', ro: 'Demo interfață · comunicarea reală așteaptă implementarea locală', id: 'Demo antarmuka · komunikasi nyata menunggu deployment domestik', ru: 'Демо интерфейса · реальная связь после локального развертывания' },
  各单位工作入口: { en: 'Work entry for each unit', ro: 'Intrare de lucru pentru fiecare unitate', id: 'Pintu kerja tiap unit', ru: 'Рабочий вход для каждого подразделения' },
  '按单位登录 · 按职责办理': { en: 'Log in by unit · handle by responsibility', ro: 'Autentificare pe unitate · lucru pe responsabilități', id: 'Masuk per unit · proses sesuai tanggung jawab', ru: 'Вход по подразделению · работа по ответственности' },
  '进入工作台 →': { en: 'Enter workspace →', ro: 'Intră în spațiul de lucru →', id: 'Masuk ruang kerja →', ru: 'Перейти в рабочую панель →' },
  国内监控中心: { en: 'Domestic monitoring center', ro: 'Centru național de monitorizare', id: 'Pusat pemantauan domestik', ru: 'Внутренний центр мониторинга' },
  电力交易平台: { en: 'Power trading platform', ro: 'Platformă de tranzacționare energie', id: 'Platform perdagangan listrik', ru: 'Платформа торговли электроэнергией' },
  发明专利与智能体能力库: { en: 'Invention patent and agent capability library', ro: 'Bibliotecă de brevete și capabilități agentice', id: 'Pustaka paten dan kemampuan agen', ru: 'Библиотека патентов и возможностей агентов' },
  科研与程序交付闭环: { en: 'Closed loop for R&D and program delivery', ro: 'Buclă închisă pentru cercetare și livrare software', id: 'Siklus tertutup riset dan pengiriman program', ru: 'Замкнутый цикл НИОКР и поставки программ' },
  算力调用: { en: 'Compute invocation', ro: 'Apelare resurse de calcul', id: 'Pemanggilan komputasi', ru: 'Вызов вычислительных ресурсов' },
  待国内部署: { en: 'Pending domestic deployment', ro: 'În așteptarea implementării locale', id: 'Menunggu deployment domestik', ru: 'Ожидает внутреннего развертывания' },
  登录: { en: 'Log in', ro: 'Autentificare', id: 'Masuk', ru: 'Войти' },
  用户名: { en: 'Username', ro: 'Nume utilizator', id: 'Nama pengguna', ru: 'Имя пользователя' },
  密码: { en: 'Password', ro: 'Parolă', id: 'Kata sandi', ru: 'Пароль' },
  服务器选项: { en: 'Server option', ro: 'Opțiune server', id: 'Pilihan server', ru: 'Выбор сервера' },
  进入平台: { en: 'Enter platform', ro: 'Intră în platformă', id: 'Masuk platform', ru: 'Войти на платформу' },
  切换其他单位: { en: 'Switch unit', ro: 'Schimbă unitatea', id: 'Ganti unit', ru: 'Сменить подразделение' },
  导出演示目录: { en: 'Export demo directory', ro: 'Exportă directorul demo', id: 'Ekspor direktori demo', ru: 'Экспорт демо-каталога' },
  新增建设项目: { en: 'Add construction project', ro: 'Adaugă proiect de construcție', id: 'Tambah proyek konstruksi', ru: 'Добавить строительный проект' },
  填写报表: { en: 'Fill report', ro: 'Completează raportul', id: 'Isi laporan', ru: 'Заполнить отчет' },
  新增技改项目: { en: 'Add retrofit project', ro: 'Adaugă proiect de modernizare', id: 'Tambah proyek retrofit', ru: 'Добавить проект модернизации' },
  保存演示记录: { en: 'Save demo record', ro: 'Salvează înregistrarea demo', id: 'Simpan catatan demo', ru: 'Сохранить демо-запись' },
  取消: { en: 'Cancel', ro: 'Anulează', id: 'Batal', ru: 'Отмена' },
  确认移除: { en: 'Confirm removal', ro: 'Confirmă eliminarea', id: 'Konfirmasi hapus', ru: 'Подтвердить удаление' },
  保留: { en: 'Keep', ro: 'Păstrează', id: 'Simpan', ru: 'Оставить' },
  保存反馈: { en: 'Save feedback', ro: 'Salvează feedbackul', id: 'Simpan umpan balik', ru: 'Сохранить отзыв' },
  申请访问: { en: 'Request access', ro: 'Solicită acces', id: 'Minta akses', ru: 'Запросить доступ' },
  下载原文: { en: 'Download PDF', ro: 'Descarcă PDF', id: 'Unduh PDF', ru: 'Скачать PDF' },
  查询专利: { en: 'Search patents', ro: 'Caută brevete', id: 'Cari paten', ru: 'Поиск патентов' },
  应用模块: { en: 'Applications', ro: 'Aplicații', id: 'Aplikasi', ru: 'Приложения' },
  查看架构图: { en: 'View architecture', ro: 'Vezi arhitectura', id: 'Lihat arsitektur', ru: 'Схема архитектуры' },
  运行智能体: { en: 'Run agent', ro: 'Rulează agentul', id: 'Jalankan agen', ru: 'Запустить агента' },
  下载程序: { en: 'Download program', ro: 'Descarcă programul', id: 'Unduh program', ru: 'Скачать программу' },
  修改源码: { en: 'Edit source', ro: 'Editează sursa', id: 'Edit sumber', ru: 'Редактировать код' },
  提交申请: { en: 'Submit request', ro: 'Trimite cererea', id: 'Kirim permintaan', ru: 'Отправить запрос' },
  复制微信消息: { en: 'Copy WeChat message', ro: 'Copiază mesajul WeChat', id: 'Salin pesan WeChat', ru: 'Копировать сообщение WeChat' },
  煤电: { en: 'Coal power', ro: 'Energie pe cărbune', id: 'Listrik batu bara', ru: 'Угольная генерация' },
  风电: { en: 'Wind power', ro: 'Energie eoliană', id: 'Tenaga angin', ru: 'Ветровая энергетика' },
  光伏: { en: 'PV power', ro: 'Energie fotovoltaică', id: 'Tenaga surya PV', ru: 'Солнечная PV-энергия' },
  水电: { en: 'Hydropower', ro: 'Hidroenergie', id: 'Tenaga air', ru: 'Гидроэнергетика' },
  '发电量 · 设备利用 · 电价': { en: 'Generation · utilization · tariff', ro: 'Producție · utilizare · tarif', id: 'Produksi · utilisasi · tarif', ru: 'Выработка · использование · тариф' },
  '箭头表示前置节点依赖；下方可维护负责人和状态。节点较多时横向滚动查看。': { en: 'Arrows show predecessor dependencies; owner and status can be maintained below. Scroll horizontally when there are many nodes.', ro: 'Săgețile arată dependențele anterioare; responsabilul și starea se actualizează mai jos. Derulați orizontal când sunt multe noduri.', id: 'Panah menunjukkan dependensi pendahulu; penanggung jawab dan status dapat dikelola di bawah. Gulir horizontal bila node banyak.', ru: 'Стрелки показывают предшествующие зависимости; ответственного и статус можно вести ниже. При большом числе узлов прокручивайте по горизонтали.' },
  '建设网络图：箭头表示前置里程碑依赖': { en: 'Construction network chart: arrows show predecessor milestone dependencies', ro: 'Diagramă rețea construcție: săgețile arată dependențele de repere anterioare', id: 'Bagan jaringan konstruksi: panah menunjukkan dependensi milestone sebelumnya', ru: 'Сетевая схема строительства: стрелки показывают зависимости предыдущих этапов' },
  '基于多要素数字化与 AI 算子驱动的电力系统智能体技术架构图': { en: 'Power system agent architecture driven by multi-factor data and AI operators', ro: 'Arhitectura agenților pentru sisteme energetice bazată pe date multifactoriale și operatori AI', id: 'Arsitektur agen sistem tenaga berbasis data multifaktor dan operator AI', ru: 'Архитектура агентов энергосистемы на основе многофакторных данных и AI-операторов' },
};

const termTranslations: Record<Exclude<PortalLang, 'zh'>, [RegExp, string][]> = {
  en: [
    [/华电海投/g, 'CHDOI Haitou'],
    [/华电环球/g, 'CHDOI Global'],
    [/境外项目公司/g, 'Overseas project company'],
    [/境外已建电厂/g, 'Overseas operating plant'],
    [/大学与研发中心/g, 'University and R&D center'],
    [/其他合作单位/g, 'Other partner unit'],
    [/工作台/g, 'workspace'],
    [/知识库/g, 'knowledge base'],
    [/审批/g, 'approval'],
    [/交易/g, 'trading'],
    [/程序/g, 'program'],
    [/项目/g, 'project'],
    [/通知/g, 'notification'],
    [/状态/g, 'status'],
    [/查看/g, 'view'],
    [/编辑/g, 'edit'],
    [/保存/g, 'save'],
    [/新增/g, 'add'],
    [/单位/g, 'unit'],
    [/服务器/g, 'server'],
    [/电力/g, 'power'],
  ],
  ro: [
    [/华电海投/g, 'CHDOI Haitou'],
    [/华电环球/g, 'CHDOI Global'],
    [/境外项目公司/g, 'companie de proiect externă'],
    [/境外已建电厂/g, 'centrală externă în operare'],
    [/大学与研发中心/g, 'universitate și centru R&D'],
    [/其他合作单位/g, 'alt partener'],
    [/工作台/g, 'spațiu de lucru'],
    [/知识库/g, 'bază de cunoștințe'],
    [/审批/g, 'aprobare'],
    [/交易/g, 'tranzacționare'],
    [/程序/g, 'program'],
    [/项目/g, 'proiect'],
    [/通知/g, 'notificare'],
    [/状态/g, 'stare'],
    [/查看/g, 'vizualizare'],
    [/编辑/g, 'editare'],
    [/保存/g, 'salvare'],
    [/新增/g, 'adăugare'],
    [/单位/g, 'unitate'],
    [/服务器/g, 'server'],
    [/电力/g, 'energie electrică'],
  ],
  id: [
    [/华电海投/g, 'CHDOI Haitou'],
    [/华电环球/g, 'CHDOI Global'],
    [/境外项目公司/g, 'perusahaan proyek luar negeri'],
    [/境外已建电厂/g, 'pembangkit luar negeri beroperasi'],
    [/大学与研发中心/g, 'universitas dan pusat R&D'],
    [/其他合作单位/g, 'unit mitra lain'],
    [/工作台/g, 'ruang kerja'],
    [/知识库/g, 'basis pengetahuan'],
    [/审批/g, 'persetujuan'],
    [/交易/g, 'perdagangan'],
    [/程序/g, 'program'],
    [/项目/g, 'proyek'],
    [/通知/g, 'notifikasi'],
    [/状态/g, 'status'],
    [/查看/g, 'lihat'],
    [/编辑/g, 'edit'],
    [/保存/g, 'simpan'],
    [/新增/g, 'tambah'],
    [/单位/g, 'unit'],
    [/服务器/g, 'server'],
    [/电力/g, 'listrik'],
  ],
  ru: [
    [/华电海投/g, 'CHDOI Haitou'],
    [/华电环球/g, 'CHDOI Global'],
    [/境外项目公司/g, 'зарубежная проектная компания'],
    [/境外已建电厂/g, 'зарубежная действующая электростанция'],
    [/大学与研发中心/g, 'университет и центр НИОКР'],
    [/其他合作单位/g, 'другой партнер'],
    [/工作台/g, 'рабочая панель'],
    [/知识库/g, 'база знаний'],
    [/审批/g, 'согласование'],
    [/交易/g, 'торговля'],
    [/程序/g, 'программа'],
    [/项目/g, 'проект'],
    [/通知/g, 'уведомление'],
    [/状态/g, 'статус'],
    [/查看/g, 'просмотр'],
    [/编辑/g, 'редактирование'],
    [/保存/g, 'сохранение'],
    [/新增/g, 'добавить'],
    [/单位/g, 'подразделение'],
    [/服务器/g, 'сервер'],
    [/电力/g, 'электроэнергия'],
  ],
};

const originalText = new WeakMap<Text, string>();

export function translatedPhrase(text: string, lang: PortalLang) {
  if (lang === 'zh') return text;
  const exact = phraseTranslations[text]?.[lang];
  if (exact) return exact;
  for (const [source, targets] of Object.entries(phraseTranslations)) {
    if (Object.values(targets).includes(text)) {
      return targets[lang] || source;
    }
  }
  let next = text;
  for (const [pattern, replacement] of termTranslations[lang]) {
    next = next.replace(pattern, replacement);
  }
  return next;
}

export function applyPortalLocale(lang: PortalLang) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  document.documentElement.dataset.locale = lang;

  const skip = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA']);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    const parent = node.parentElement;
    if (!parent || skip.has(parent.tagName)) continue;
    const raw = originalText.get(node) || node.nodeValue || '';
    if (!raw.trim()) continue;
    originalText.set(node, raw);
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    const body = raw.trim();
    const next =
      lang === 'zh' ? raw : leading + translatedPhrase(body, lang) + trailing;
    if (node.nodeValue !== next) {
      node.nodeValue = next;
    }
  }

  document
    .querySelectorAll<HTMLElement>('[placeholder],[aria-label],[title],[alt]')
    .forEach((el) => {
      for (const attr of ['placeholder', 'aria-label', 'title', 'alt']) {
        const value = el.getAttribute(attr);
        if (!value) continue;
        const key = `localeOriginal${attr.replace(/[^a-z]/gi, '')}`;
        const dataset = el.dataset as Record<string, string | undefined>;
        const source = dataset[key] || value;
        dataset[key] = source;
        const next = lang === 'zh' ? source : translatedPhrase(source, lang);
        if (el.getAttribute(attr) !== next) {
          el.setAttribute(attr, next);
        }
      }
    });
}

export function watchPortalLocale(getLang: () => PortalLang) {
  if (typeof MutationObserver === 'undefined') return () => {};
  const observer = new MutationObserver(() => applyPortalLocale(getLang()));
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ['placeholder', 'aria-label', 'title', 'alt'],
  });
  return () => observer.disconnect();
}
