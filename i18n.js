// Kesh Plast Mini App — interfeys matnlari. Yangi til: shu obyektga yangi blok qo'shiladi va LANGS ro'yxatiga yoziladi.
window.KPB_I18N = {
  LANGS: [["uz", "O'zbekcha", "UZB"], ["ru", "Русский", "РУС"]],
  DEFAULT: "uz",
  uz: {
    showLatin: true, // ro'yxatda kirill nomlar tagida lotin yozuvi ham ko'rsatiladi
    // oynalar
    asosiy: "Asosiy", kassa: "Kassa", sotuv: "Sotuv", kirim: "Xarid", ombor: "Ombor", tahlil: "Tahlil", akt: "Akt sverka", aktSoon: "Akt sverka hali tayyor emas", prod: "Ishlab chiqarish",
    // davr
    period: "Davr", pToday: "Bugun", pWeek: "Hafta", pMonth: "Oy", pCustom: "Davr", applyAll: "Hammasiga qo'llash", apply: "Qo'llash", pickDate: "Sanani tanlang", pickOk: "Tanlash",
    months: ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"],
    // kartalar
    openCash: "Boshida", closeCash: "Oxirida",  in: "Kirim", out: "Chiqim", sold: "Sotildi", wd: ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"], bought: "Olindi", paid: "To'landi", owedUs: "Haqqimiz", weOwe: "Qarzimiz",
    made: "Chiqdi", used: "Ishlatildi", left: "Omborda qoldi", noStock: "Birinchi sanoq yoki ishlab chiqarish yozuvidan keyin chiqadi", noStockRaw: "Birinchi sanoqdan keyin chiqadi", countDiff: "Sanoq farqi", since: "Hisob {0} dan boshlangan",
    // yozuvlar
    lasts: "Oxirgilar", pcs: "ta", all: "Hammasi", allN: "Hammasi: {0} ta", more: "Yana {0} ta", nItems: "{0} ta mahsulot", noEntries: "Yozuv yo'q", notFound: "Topilmadi",
    phKassa: "Ism, summa, izoh yoki sana", phSale: "Xaridor, mahsulot, summa yoki sana", phBuy: "Yetkazib beruvchi, xomashyo, summa yoki sana", phProd: "Mahsulot, xodim yoki sana",
    lastPay: "oxirgi to'lov {0}", payment: "To'lov", paidRet: "To'landi, qaytdi", overCust: "Oldindan to'laganlar: {0} UZS (jamidan ayirilgan)", overSup: "Ortiqcha to'laganimiz: {0} UZS (jamidan ayirilgan)",
    // forma
    date: "Sana", code: "Kod", party: "Kimdan / Kimga", toWhom: "Kimga", note: "Izoh", notePh: "Izoh yozing", choose: "Tanlang", sum: "Summa", price: "Narx", product: "Mahsulot", raw: "Xomashyo", customer: "Xaridor", supplier: "Yetkazib beruvchi",
      retSale: "Qaytish", retBuy: "Qaytarish", addProd: "Mahsulot qo'shish", addCash: "Yana yozuv qo'shish", addRaw: "Xomashyo qo'shish", del: "Olib tashlash",
    priceNo: "Narx QQSsiz", priceVat: "Narx QQS bilan", noVatS: "QQSsiz", vatS: "QQS bilan", inclVat: "shundan QQS: {0}", inStock: "Omborda: {0} kg", primary: "Birlamchi", secondary: "Ikkilamchi", inUzs: "So'mda",
    gave: "Berdik", got: "Oldik", swap: "O'rnini almashtirish", rate: "Kurs", mb: "MB:", diffS: "farq", noRate: "MB kursi topilmadi",
    search: "Qidirish — lotin yoki kirill", find: "Qidirish", frequent: "Ko'p ishlatiladigan", results: "Natijalar",
    wFuture: "Kelajakdagi sana — saqlab bo'lmaydi", wOld: "Sana {0} kun oldingi — to'g'rimi?", wUzs: "Chiqim kassadagi so'm qoldig'idan katta", wUsd: "Chiqim kassadagi dollar qoldig'idan katta", wNeg: "Kassada buncha pul yo'q", wRate: "Kurs MB kursidan {0}% farq qiladi — tekshiring",
    // saqlash va tahrirlash
    save: "Saqlash", change: "O'zgartirish", cancel: "Bekor", clear: "Tozalash", clearAll: "Yozilgan hamma raqamlar o'chiriladi.", saving: "Saqlanmoqda…", saved: "Saqlandi", changed: "O'zgartirildi", fill: "To'ldiring:", needKg: "Avval kg ni yozing", noChange: "O'zgarish yo'q",
    editing: "Yozuv tahrirlanmoqda", editingS: "Sotuv tahrirlanmoqda", editingB: "Xarid tahrirlanmoqda", editOld: "{0} dagi yozuv", typeChanged: "Sotuv ⇄ Qaytish", noEditOld: "Siz faqat oxirgi {0} kunlik yozuvni o'zgartira olasiz", editInSheet: "Bu yozuvni faqat jadvalning o'zida o'zgartirish mumkin", loseForm: "Formada saqlanmagan ma'lumot bor, u o'chib ketadi.", goOn: "Davom etish",
    effCustUp: "{0} — bizga qarzi {1} UZS ga oshadi", effCustDn: "{0} — bizga qarzi {1} UZS ga kamayadi", effSupUp: "{0} — unga qarzimiz {1} UZS ga oshadi", effSupDn: "{0} — unga qarzimiz {1} UZS ga kamayadi",
    voidOne: "Yozuvni bekor qilish", voidY: "Bekor qilinsin", voided: "Bekor qilindi", voidHint: "Yozuv hisobdan chiqadi, nusxasi Bot varag'ida saqlanadi.", delItem: "Mahsulot olib tashlansinmi?",
    gotIt: "Tushunarli", notSaved: "Yozilmadi", lostHint: "Tushgan-tushmagani noma'lum, bot ikki marta yozmaydi", inList: "Yozuv o'zi yuborilmaydi. Shu bo'limdagi qizil ⚠ ni bosing: forma to'ldirilgan holda ochiladi, tuzatib saqlaysiz.",
    errT: "yozilmagan: {0} ta",  errHint: "Jadvalga tushmagan. Birini bosing, forma to'ldirilgan holda ochiladi.", errOne: "Yozilmagan yozuv", errDel: "Yozilmagan yozuvni o'chirish", drop: "O'chirish", wasT: "Bu yozuv oldin tushgan ekan", wasDiff: "Tuzatganingiz yozilmadi: {0}", wasHint: "Ikkinchi marta yozilmadi. O'zgartirish kerak bo'lsa, Asosiyda shu bo'limning yozuvlar belgisidan (varaq va qalam) oching.",
    // ombor
    finished: "Tovar", mix: "Qorishma", rawT: "Xomashyo", total: "Jami", productKg: "Mahsulot, kg", day: "Kun", night: "Tun", produced: "Ishlab chiqarildi", howMuch: "Qancha chiqdi?", writtenTotal: "Jami yozilgan", lastCount: "oxirgi sanoq {0}",
    nightQ: "Kechagi tungi smenami?", nightQ2: "Tungi smena boshlangan kuniga yoziladi.", nightY: "Ha, {0}", nightN: "Yo'q, bugun", dupT: "Boshqa xodim ham yozgan", dupL: "{0}: {1} — {2} kg", dupQ: "Yana qo'shilsinmi?", dupY: "Qo'shilsin",
    count: "Sanoq", bookKg: "Bot hisobi, kg", counted: "Sanaldi", diff: "Farq", first: "birinchi", otherItems: "Boshqalarini ko'rsatish", countHint: "Sanoqdan oldin shu kungi sotuv va kunduzgi smenani yozib qo'ying. Shu kungi tungi smena sanoqdan keyin qo'shiladi. Yo'q bo'lsa 0 yozing. Yozilganlar saqlanib turadi, keyin davom ettirsa bo'ladi.", saveCount: "Sanoqni saqlash", countedN: "Sanaldi: {0} / {1}", countAgain: "{0} sanog'i oldin saqlangan. Yangisi uning o'rniga yoziladi.", noInv: "Sanoq saqlandi. Lekin {0} varag'ida {1} sanali {2} ustuni ochilmagan, shuning uchun u yerga yozilmadi. Ustunni ochib, sanoqni qayta saqlang.",
    // tahlil
    profit: "Foyda", exp: "Xarajatlar", loss: "Kamomad", vsMonth: "o'tgan oydan", vsWeek: "o'tgan haftadan", vsDay: "kechagidan", vsPrev: "oldingi davrdan", approx: "Xomashyo taxminiy: ikki oylik sanoqdan keyin aniq hisoblanadi.", gap: "Kassada {0} dan {1} gacha yozuv yo'q. Foyda to'g'ri chiqmaydi.", gapEnd: "Kassa {0} gacha to'ldirilgan. Foyda to'g'ri chiqmaydi.", noCode: "{0} ta chiqimda kod yo'q ({1} UZS), ular xarajatga qo'shilmagan. Ko'rish uchun bosing.", noCodeT: "Kodsiz chiqimlar",
    byMonth: "Oylar bo'yicha sotuv", tons: "tonna", topSold: "Ko'p sotilgan mahsulotlar", spent: "Pul nimaga ketdi", other: "Boshqa", rawPrice: "Xomashyo narxi", lastBuy: "oxirgi xarid {0}", cost1: "1 kg mahsulotga xomashyo", costExact: "sanoq bo'yicha", costApprox: "hamma xarid ÷ hamma sotuv", lossHint: "Sanoqda {0}% dan ko'p kam chiqqan xomashyo va kam chiqqan tayyor mahsulot.", priceHint: "Oxirgi 3 oy o'rtacha narxi, arzonidan boshlab", cheap: "arzon",
    // umumiy
    kgU: "kg", kgL: "Kg", refresh: "Yangilash", notUpdated: "Ma'lumot yangilanmadi, oxirgi saqlangani ko'rinib turibdi.", language: "Til", backL: "Orqaga", error: "Xatolik", noNet: "Internet bilan aloqa yo'q", badResp: "Server javobi noto'g'ri", oldServer: "Server kodi hali yangilanmagan",
    openInTg: "Telegram ichida oching", openInTgSub: "Bu sahifa faqat Telegram'dagi bot orqali ishlaydi.", noAccess: "Ruxsat yo'q", noAccessSent: "So'rovingiz adminga yuborildi. Ruxsat berilgach, qayta oching. ID raqamingiz:", noAccessSub: "Adminga quyidagi raqamni yuboring — u sizni ro'yxatga qo'shadi.", copyId: "ID ni nusxalash", copied: "Nusxalandi", yourId: "Sizning Telegram ID: {0}", loadFail: "Yuklab bo'lmadi", retry: "Qayta urinish",
    ldSteps: ["Ulanmoqda…", "Ma'lumotlar yuklanmoqda…", "Deyarli tayyor…"], quoteHead: "Kun shiori", quotes: ["Har bir to'g'ri yozuv — aniq hisob", "Tartib bor joyda baraka bor", "Aniq hisob — ishonchli biznes"],
  },
  ru: {
    showLatin: false,
    asosiy: "Главная", kassa: "Касса", sotuv: "Продажа", kirim: "Закупка", ombor: "Склад", tahlil: "Анализ", akt: "Акт сверки", aktSoon: "Акт сверки ещё не готов", prod: "Производство",
    period: "Период", pToday: "Сегодня", pWeek: "Неделя", pMonth: "Месяц", pCustom: "Период", applyAll: "Применить ко всем", apply: "Применить", pickDate: "Выберите дату", pickOk: "Выбрать",
    months: ["янв", "фев", "мар", "апр", "май", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
    openCash: "Начало", closeCash: "Конец",  in: "Приход", out: "Расход", sold: "Продано", wd: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"], bought: "Получено", paid: "Оплачено", owedUs: "Нам должны", weOwe: "Мы должны",
    made: "Выпущено", used: "Израсходовано", left: "Осталось на складе", noStock: "Появится после первого пересчёта или записи производства", noStockRaw: "Появится после первого пересчёта", countDiff: "Разница пересчёта", since: "Учёт ведётся с {0}",
    lasts: "Последние", pcs: "шт.", all: "Все", allN: "Все: {0}", more: "Ещё {0}", nItems: "позиций: {0}", noEntries: "Записей нет", notFound: "Ничего не найдено",
    phKassa: "Имя, сумма, примечание или дата", phSale: "Покупатель, товар, сумма или дата", phBuy: "Поставщик, сырьё, сумма или дата", phProd: "Товар, сотрудник или дата",
    lastPay: "последняя оплата {0}", payment: "Оплата", paidRet: "Оплачено, возврат", overCust: "Предоплата покупателей: {0} UZS (вычтена из итога)", overSup: "Наша переплата: {0} UZS (вычтена из итога)",
    date: "Дата", code: "Код", party: "От кого / Кому", toWhom: "Кому", note: "Примечание", notePh: "Введите примечание", choose: "Выберите", sum: "Сумма", price: "Цена", product: "Товар", raw: "Сырьё", customer: "Покупатель", supplier: "Поставщик",
      retSale: "Возврат", retBuy: "Возврат", addProd: "Добавить товар", addCash: "Добавить ещё запись", addRaw: "Добавить сырьё", del: "Убрать",
    priceNo: "Цена без НДС", priceVat: "Цена с НДС", noVatS: "без НДС", vatS: "с НДС", inclVat: "в т.ч. НДС: {0}", inStock: "На складе: {0} кг", primary: "Первичное", secondary: "Вторичное", inUzs: "В сумах",
    gave: "Отдали", got: "Получили", swap: "Поменять местами", rate: "Курс", mb: "ЦБ:", diffS: "разн.", noRate: "Курс ЦБ не найден",
    search: "Поиск — латиница или кириллица", find: "Поиск", frequent: "Часто используемые", results: "Результаты",
    wFuture: "Дата в будущем — сохранить нельзя", wOld: "Дата {0} дн. назад — верно?", wUzs: "Расход больше остатка в сумах", wUsd: "Расход больше остатка в долларах", wNeg: "В кассе нет такой суммы", wRate: "Курс отличается от курса ЦБ на {0}% — проверьте",
    save: "Сохранить", change: "Изменить", cancel: "Отмена", clear: "Очистить", clearAll: "Все введённые числа будут удалены.", saving: "Сохранение…", saved: "Сохранено", changed: "Изменено", fill: "Заполните:", needKg: "Сначала введите кг", noChange: "Изменений нет",
    editing: "Редактирование записи", editingS: "Редактирование продажи", editingB: "Редактирование закупки", editOld: "Запись от {0}", typeChanged: "Продажа ⇄ Возврат", noEditOld: "Вы можете изменять записи только за последние {0} дн.", editInSheet: "Эту запись можно изменить только в самой таблице", loseForm: "В форме есть несохранённые данные, они пропадут.", goOn: "Продолжить",
    effCustUp: "{0}: долг перед нами вырастет на {1} UZS", effCustDn: "{0}: долг перед нами уменьшится на {1} UZS", effSupUp: "{0}: наш долг вырастет на {1} UZS", effSupDn: "{0}: наш долг уменьшится на {1} UZS",
    voidOne: "Отменить запись", voidY: "Отменить", voided: "Отменено", voidHint: "Запись не будет учитываться, копия останется на листе Bot.", delItem: "Убрать позицию?",
    gotIt: "Понятно", notSaved: "Не записано", lostHint: "Неизвестно, записалось ли; дважды бот не запишет", inList: "Сама запись не отправится. Нажмите красный ⚠ в этом разделе: форма откроется заполненной, исправьте и сохраните.",
    errT: "не записано: {0}",  errHint: "Не попали в таблицу. Нажмите на запись, форма откроется заполненной.", errOne: "Незаписанная запись", errDel: "Удалить незаписанную запись", drop: "Удалить", wasT: "Эта запись уже была в таблице", wasDiff: "Ваше исправление не записано: {0}", wasHint: "Второй раз она не записана. Чтобы изменить, откройте её на «Главной» через значок записей (лист с карандашом) этого раздела.",
    finished: "Продукция", mix: "Замес", rawT: "Сырьё", total: "Итого", productKg: "Товар, кг", day: "День", night: "Ночь", produced: "Выпуск продукции", howMuch: "Сколько выпустили?", writtenTotal: "Всего записано", lastCount: "последний пересчёт {0}",
    nightQ: "Это вчерашняя ночная смена?", nightQ2: "Ночная смена записывается на день, когда она началась.", nightY: "Да, {0}", nightN: "Нет, сегодня", dupT: "Уже записал другой сотрудник", dupL: "{0}: {1} — {2} кг", dupQ: "Добавить ещё?", dupY: "Добавить",
    count: "Пересчёт", bookKg: "По боту, кг", counted: "Факт", diff: "Разница", first: "первый", otherItems: "Показать остальные", countHint: "Перед пересчётом внесите продажи и дневную смену этого дня. Ночная смена добавится после пересчёта. Если нет — введите 0. Введённое сохраняется, можно продолжить позже.", saveCount: "Сохранить пересчёт", countedN: "Посчитано: {0} / {1}", countAgain: "Пересчёт за {0} уже сохранён. Новый заменит его.", noInv: "Пересчёт сохранён. Но на листе {0} нет столбца {2} с датой {1}, поэтому туда не записано. Добавьте столбец и сохраните пересчёт ещё раз.",
    profit: "Прибыль", exp: "Расходы", loss: "Недостача", vsMonth: "к прошлому месяцу", vsWeek: "к прошлой неделе", vsDay: "ко вчера", vsPrev: "к прошлому периоду", approx: "Сырьё примерно: точный расчёт после двух месячных пересчётов.", gap: "В кассе нет записей с {0} по {1}. Прибыль будет неверной.", gapEnd: "Касса заполнена до {0}. Прибыль будет неверной.", noCode: "Расходов без кода: {0} ({1} UZS), они не учтены. Нажмите, чтобы посмотреть.", noCodeT: "Расходы без кода",
    byMonth: "Продажи по месяцам", tons: "тонн", topSold: "Самые продаваемые", spent: "На что ушли деньги", other: "Другое", rawPrice: "Цены на сырьё", lastBuy: "последняя закупка {0}", cost1: "Сырьё на 1 кг продукции", costExact: "по пересчёту", costApprox: "все закупки ÷ все продажи", lossHint: "Сырьё, которого не хватило более чем на {0}%, и недостача готовой продукции.", priceHint: "Средняя цена за последние 3 месяца, от дешёвых", cheap: "дешевле",
    kgU: "кг", kgL: "Кг", refresh: "Обновить", notUpdated: "Данные не обновились, показаны последние сохранённые.", language: "Язык", backL: "Назад", error: "Ошибка", noNet: "Нет связи с интернетом", badResp: "Неверный ответ сервера", oldServer: "Код сервера ещё не обновлён",
    openInTg: "Откройте в Telegram", openInTgSub: "Эта страница работает только через бота в Telegram.", noAccess: "Нет доступа", noAccessSent: "Запрос отправлен администратору. Откройте снова после одобрения. Ваш ID:", noAccessSub: "Отправьте администратору этот номер — он добавит вас в список.", copyId: "Скопировать ID", copied: "Скопировано", yourId: "Ваш Telegram ID: {0}", loadFail: "Не удалось загрузить", retry: "Повторить",
    ldSteps: ["Подключение…", "Загрузка данных…", "Почти готово…"], quoteHead: "Девиз дня", quotes: ["Каждая точная запись — точный учёт", "Где порядок, там и успех", "Точный учёт — надёжный бизнес"],
  },
};
