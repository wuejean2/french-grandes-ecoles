/**
 * 法國高等商學院（Grandes Écoles de Commerce）彙整資料庫
 * 資料彙整基準：2025/2026 學年度官方公開資訊與 SIGEM 排名趨勢
 * 備註：實際學費、語言門檻與獎學金細則每年可能微調 2%–4%，申請前請以各校官網最新簡章為準。
 */

window.FRENCH_BS_DATA = {
  meta: {
    lastUpdated: "2026 年度彙整（參考 2025/2026 入學季公開資料）",
    defaultEurToTwd: 35.75,
    smic2026: {
      grossFull: 1897.35,
      apprentice21to25Y1Net: 970,
      apprentice21to25Y2Net: 1110,
      apprentice26PlusNet: 1695,
      businessSchoolTypicalNet: 1450
    },
    currencyNote: "學費單位為歐元（€），主要針對國際（非歐盟）學生之旗艦管理碩士 MiM / Programme Grande École (PGE) 與 MSc 項目。"
  },

  /**
   * MiM vs MBA（含 MSc）學制定義與差異比較
   */
  degreeGuide: {
    intro: "申請法國高商（Grandes Écoles de Commerce）時，國際學生最常面臨「MiM（管理碩士）」與「MBA（企業管理碩士）」的選擇。兩者在工作年資門檻、年齡層、學制設計與學費上差異極大。",
    cards: [
      {
        code: "MiM / PGE",
        title: "Master in Management（管理碩士 / 大學校長學程）",
        badge: "適合應屆畢業生・0–2 年工作經驗",
        definition: "法國高商最核心的旗艦學位（即 Programme Grande École，等同法國國家認證 Bac+5 Master Grade）。專為剛大學畢業或職涯起步者設計，不限大學主修科系。",
        highlights: [
          "工作經驗要求：0–2 年（應屆生最主流，重實習與學術潛力）",
          "常見年齡層：21–24 歲",
          "修業年限：2 年全日制（許多學生會多選 1 年 Gap Year 帶薪實習，合計 3 年）",
          "課程特色：廣度優先，涵蓋財金、策略、行銷等通才基礎後再分流專攻，可搭配法國獨有學徒制（Alternance）由企業全額負擔學費並領薪",
          "學費區間：Top 5 約 €44,000–€60,000（2 年總計）；Top 6–16 約 €21,000–€40,000"
        ]
      },
      {
        code: "MBA",
        title: "Master of Business Administration（企業管理碩士）",
        badge: "適合職場中階人士・3–7+ 年全職工作經驗",
        definition: "面向具備數年全職工作經歷的國際專業人士，旨在加速職涯躍升、跨產業轉職（例如工程轉管顧）或晉升跨國企業高階管理層。",
        highlights: [
          "工作經驗要求：通常需 3–7 年以上全職工作經驗（頂尖校平均約 5–6 年）",
          "常見年齡層：27–32+ 歲",
          "修業年限：多為 10–16 個月密集學制（如 ESSEC/EDHEC 12 個月、HEC Paris 16 個月）",
          "課程特色：深度與實務領導導向，大量依賴同儕案例研討、管理領袖工作坊與高階人脈網絡",
          "學費區間：約 €50,000–€105,000+（如 HEC Paris MBA 約 €102,000–€105,000；ESSEC/EDHEC/emlyon 約 €50,000–€55,000）"
        ]
      }
    ],
    comparisonRows: [
      { label: "核心定位", mim: "職涯起點・建立全面商管基礎並取得法國 Grande École 正統文憑", mba: "職涯加速器・跨界轉職、高階領導與全球同儕人脈", msc: "單一領域專精（如金融、奢華品、數據分析），多為 1–1.5 年制" },
      { label: "工作經驗", mim: "0–2 年（應屆大學生可申請）", mba: "強制 3 年以上（頂尖校平均 5–6 年）", msc: "0–3 年（部分高階 MSc 需 1 年以上）" },
      { label: "修業時長", mim: "2 年（含實習 Gap Year 可達 3 年）", mba: "10–16 個月密集全職", msc: "12–18 個月（依學制而定）" },
      { label: "法國學費（全期）", mim: "約 €21,000 – €60,000", mba: "約 €50,000 – €105,000+", msc: "約 €15,000 – €38,000" },
      { label: "法國就業優勢", mim: "極適合留法/歐盟就業，可透過長實習與學徒制轉正職", mba: "偏重跨國企業總部或國際管顧；留法本地管理職常需流利法語", msc: "專才導向，適合快速切入特定產業職務" }
    ]
  },

  /**
   * 法國高商主要所在城市與大區生活費、區域特色
   * 座標為互動式法國地圖 SVG (viewBox="0 0 600 580") 之相對位置
   */
  cities: [
    {
      id: "paris",
      name: "巴黎與大巴黎區",
      frName: "Paris / Île-de-France",
      region: "法蘭西島大區 (Île-de-France)",
      monthlyLivingMin: 1100,
      monthlyLivingMax: 1500,
      rentEstimate: "€700 – €1,200+（私租或學生宿舍）",
      transport: "Imagine R 年票約 €393（約 €33/月）",
      climate: "溫帶海洋性氣候，四季分明",
      highlights: "歐洲金融、管顧、精品與科技總部重鎮，實習與全職機會最密集，但房租與生活費全台最高。",
      x: 315,
      y: 165
    },
    {
      id: "lille",
      name: "里爾",
      frName: "Lille",
      region: "上法蘭西大區 (Hauts-de-France)",
      monthlyLivingMin: 750,
      monthlyLivingMax: 950,
      rentEstimate: "€450 – €680",
      transport: "學生交通月票約 €28 – €35/月",
      climate: "偏涼多雨，搭歐洲之星 1 小時到巴黎、35 分鐘到布魯塞爾、1.5 小時到倫敦",
      highlights: "法國北部門戶與零售/電商重鎮，學生人口比例極高，生活費親民、CP 值高。",
      x: 332,
      y: 68
    },
    {
      id: "reims",
      name: "漢斯",
      frName: "Reims",
      region: "大東部大區 (Grand Est)",
      monthlyLivingMin: 720,
      monthlyLivingMax: 920,
      rentEstimate: "€420 – €650",
      transport: "學生公車/輕軌月票約 €30/月",
      climate: "大陸性偏海洋氣候，冬冷夏暖",
      highlights: "香檳區首府，搭 TGV 至巴黎僅 45 分鐘，兼具靜謐校園生活與首都圈便利性。",
      x: 382,
      y: 152
    },
    {
      id: "strasbourg",
      name: "史特拉斯堡",
      frName: "Strasbourg",
      region: "大東部大區 (Grand Est)",
      monthlyLivingMin: 750,
      monthlyLivingMax: 950,
      rentEstimate: "€450 – €680",
      transport: "學生電車月票約 €28/月",
      climate: "半大陸性氣候，冬季較冷",
      highlights: "歐洲議會所在地，法德邊境樞紐，跨國機構與德語區企業實習資源豐富。",
      x: 500,
      y: 185
    },
    {
      id: "rouen",
      name: "魯昂",
      frName: "Rouen",
      region: "諾曼第大區 (Normandie)",
      monthlyLivingMin: 700,
      monthlyLivingMax: 900,
      rentEstimate: "€400 – €620",
      transport: "學生交通月票約 €28/月",
      climate: "溫帶海洋性氣候，涼爽濕潤",
      highlights: "歷史文化名城，距巴黎約 1 小時 15 分車程，住宿與日常開銷明顯低於巴黎。",
      x: 245,
      y: 132
    },
    {
      id: "rennes",
      name: "雷恩",
      frName: "Rennes",
      region: "布列塔尼大區 (Bretagne)",
      monthlyLivingMin: 720,
      monthlyLivingMax: 920,
      rentEstimate: "€420 – €630",
      transport: "學生地鐵/公車月票約 €32/月",
      climate: "海洋性氣候，溫和微風多",
      highlights: "法國西部數位科技與年輕活力代表城市，TGV 1.5 小時直達巴黎，國際學生比例極高。",
      x: 135,
      y: 192
    },
    {
      id: "nantes",
      name: "南特",
      frName: "Nantes",
      region: "羅亞爾河地區 (Pays de la Loire)",
      monthlyLivingMin: 750,
      monthlyLivingMax: 950,
      rentEstimate: "€440 – €650",
      transport: "學生交通月票約 €30 – €35/月",
      climate: "溫和海洋性氣候",
      highlights: "多次獲選法國最適合學生與宜居城市，綠能、數位與農業食品產業發達，生活節奏舒適。",
      x: 145,
      y: 252
    },
    {
      id: "dijon",
      name: "第戎",
      frName: "Dijon",
      region: "勃艮第-法蘭琪-康堤 (Bourgogne-Franche-Comté)",
      monthlyLivingMin: 700,
      monthlyLivingMax: 880,
      rentEstimate: "€400 – €600",
      transport: "學生交通月票約 €25 – €30/月",
      climate: "半大陸性氣候，夏季晴朗",
      highlights: "勃艮第葡萄酒產區核心，葡萄酒管理與奢侈品/飲食產業獨樹一幟，生活費實惠。",
      x: 420,
      y: 255
    },
    {
      id: "lyon",
      name: "里昂",
      frName: "Lyon",
      region: "奧弗涅-隆-阿爾卑斯 (Auvergne-Rhône-Alpes)",
      monthlyLivingMin: 800,
      monthlyLivingMax: 1100,
      rentEstimate: "€500 – €780",
      transport: "TCL 學生月票約 €25 – €35/月",
      climate: "溫和偏大陸性，陽光較巴黎充足",
      highlights: "法國第二大經濟都會與美食之都，新創、化工醫藥與製造業總部眾多，高商就業力強。",
      x: 410,
      y: 345
    },
    {
      id: "grenoble",
      name: "格勒諾布爾",
      frName: "Grenoble",
      region: "奧弗涅-隆-阿爾卑斯 (Auvergne-Rhône-Alpes)",
      monthlyLivingMin: 750,
      monthlyLivingMax: 980,
      rentEstimate: "€450 – €680",
      transport: "學生電車月票約 €25/月",
      climate: "阿爾卑斯山谷氣候，冬可滑雪、夏溫暖",
      highlights: "「法國矽谷」，半導體、AI、深科技（Deep Tech）與研發中心雲集，產學結合度極高。",
      x: 455,
      y: 380
    },
    {
      id: "bordeaux",
      name: "波爾多",
      frName: "Bordeaux",
      region: "新阿基坦大區 (Nouvelle-Aquitaine)",
      monthlyLivingMin: 850,
      monthlyLivingMax: 1150,
      rentEstimate: "€520 – €800",
      transport: "TBM 學生交通月票約 €30/月",
      climate: "溫和大西洋氣候，陽光充沛",
      highlights: "世界葡萄酒之都，航空航太、旅遊精品與電商產業活躍，城市風景優美但近年房租略升。",
      x: 185,
      y: 388
    },
    {
      id: "toulouse",
      name: "圖盧茲",
      frName: "Toulouse",
      region: "奧克西塔尼大區 (Occitanie)",
      monthlyLivingMin: 800,
      monthlyLivingMax: 1050,
      rentEstimate: "€460 – €720",
      transport: "Tisséo 學生月票約 €15 – €25/月",
      climate: "溫暖地中海與大西洋過渡氣候",
      highlights: "歐洲航太工業之都（Airbus 總部所在地），玫瑰之城，學生比例高、交通費全法數一數二便宜。",
      x: 268,
      y: 472
    },
    {
      id: "montpellier",
      name: "蒙佩利爾",
      frName: "Montpellier",
      region: "奧克西塔尼大區 (Occitanie)",
      monthlyLivingMin: 780,
      monthlyLivingMax: 1000,
      rentEstimate: "€450 – €700",
      transport: "TaM 居民/學生交通優惠極佳（部分區域免費或低月費）",
      climate: "地中海氣候，全年超過 300 天日照",
      highlights: "年輕大學城，生醫與數位創新發展迅速，生活節奏悠閒且學徒制（Alternance）機會多。",
      x: 365,
      y: 478
    },
    {
      id: "marseille",
      name: "馬賽",
      frName: "Marseille",
      region: "普羅旺斯-阿爾卑斯-蔚藍海岸 (PACA)",
      monthlyLivingMin: 800,
      monthlyLivingMax: 1080,
      rentEstimate: "€480 – €750",
      transport: "RTM 學生月票約 €30 – €35/月",
      climate: "典型地中海氣候，溫暖乾燥多陽光",
      highlights: "地中海第一大港，海運物流（CMA CGM 總部）、國際貿易與能源產業發達。",
      x: 448,
      y: 486
    },
    {
      id: "nice",
      name: "尼斯 / 索菲亞安蒂波利斯",
      frName: "Nice / Sophia Antipolis",
      region: "普羅旺斯-阿爾卑斯-蔚藍海岸 (PACA)",
      monthlyLivingMin: 880,
      monthlyLivingMax: 1200,
      rentEstimate: "€550 – €850",
      transport: "Lignes d'Azur 學生月票約 €25 – €35/月",
      climate: "地中海型氣候，冬暖夏陽光明媚",
      highlights: "南法蔚藍海岸金融與觀光核心；鄰近 Sophia Antipolis 為歐洲最大科技園區，AI 與高科技企業林立。",
      x: 515,
      y: 462
    }
  ],

  /**
   * 法國 16 所主流高商完整資料庫
   */
  schools: [
    {
      id: "hec",
      name: "HEC Paris",
      zhName: "巴黎高等商學院",
      sigemRank: 1,
      tier: "top5",
      tierLabel: "Top 5 頂尖名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1881,
      primaryCityId: "paris",
      campusLabel: "Jouy-en-Josas（大巴黎西南郊區）",
      franceCampuses: ["Jouy-en-Josas（法蘭西島大區）"],
      globalCampuses: ["杜哈（部分高階課程）"],
      strengths: ["策略管理顧問", "投資銀行 / 私募股權", "創業與企業領導"],
      applicationRoute: "join-france",
      applicationRouteLabel: "Join a School in France 聯招（或直申雙聯）",
      tuition: {
        mimTotalMin: 57700,
        mimTotalMax: 59700,
        mimDisplay: "€57,700 – €59,700（2 年總計，含國際行政費）",
        mimAnnualAvg: 29450,
        mscDisplay: "約 €26,000 – €45,000（依項目不同）",
        appFee: "約 €170 – €200（視單申或聯招）",
        alternance: "較少（以實習 Gap Year 為主）"
      },
      admission: {
        degree: "認可之大學學士學位（不限科系，應屆生可）",
        gmatRequired: "強制要求",
        gmatDetail: "必須提交 GMAT、GRE 或 TAGE MAGE；錄取均分極具競爭力（GMAT 傳統制多在 700+ / Focus 同等水準）",
        englishDetail: "IELTS 7.0+ 或 TOEFL iBT 100+（全英文學位畢業者可申請豁免）",
        frenchDetail: "MiM 全英文授課，無須法文門檻（入學後提供法語課）",
        documents: "CV、短文 Essays、2 封推薦信、成績單、嚴謹線上面試"
      },
      scholarships: [
        "HEC Foundation Scholarships（依優秀表現與經濟需求評估）",
        "Excellence Scholarships（頂尖申請者學費減免）",
        "可獲校方提名申請法國政府 Eiffel 艾菲爾獎學金",
        "適用台灣法國在台協會 France Excellence 獎學金"
      ],
      summary: "長年穩居法國高商第 1 名與 FT 歐洲商學院榜首，擁有獨立森林校園與全歐洲最強大的企業高管校友網，進入 MBB 管顧與倫敦/巴黎投行的黃金敲門磚。",
      coords: { lat: 48.758, lng: 2.169 },
      svgPos: { x: 298, y: 178 },
      housing: {
        hasDorm: "有校內宿舍",
        dormType: "on-campus",
        detail: "340 英畝森林校園內設有 18 棟宿舍、超過 1,750 間房間（含獨立衛浴單人房與附設小廚房套房），錄取確認後可透過校方合作系統申請；附近 Massy-Palaiseau 亦有 Ecla 等接駁公寓。"
      },
      alternanceSupported: false,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "15%｜HEC Foundation 基礎助學/優秀減免預估", type: "percent", value: 0.15 },
        { label: "25%｜HEC Excellence / Need-Based 獎學金預估", type: "percent", value: 0.25 },
        { label: "50%｜頂尖級 Foundation 獎學金預估", type: "percent", value: 0.5 }
      ],
      applicationLinks: [
        { label: "Join a School in France 聯招系統", url: "https://www.joinaschoolinfrance.com/" },
        { label: "HEC MiM 官方招生與申請頁", url: "https://www.hec.edu/en/master-programmes/master-management-mim" }
      ],
      website: "https://www.hec.edu"
    },
    {
      id: "essec",
      name: "ESSEC Business School",
      zhName: "高等經濟商業學院",
      sigemRank: 2,
      tier: "top5",
      tierLabel: "Top 5 頂尖名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1907,
      primaryCityId: "paris",
      campusLabel: "Cergy / Paris-La Défense（大巴黎區）",
      franceCampuses: ["Cergy（主校區，距巴黎約 35–40 分鐘）", "Paris-La Défense"],
      globalCampuses: ["新加坡", "拉巴特（摩洛哥）"],
      strengths: ["精品與奢侈品管理", "金融與風險管理", "數據商業分析", "高度彈性課表"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請（不透過聯招）",
      tuition: {
        mimTotalMin: 49440,
        mimTotalMax: 57240,
        mimDisplay: "非歐盟 Flexible Track 約 €57,240（歐盟約 €49,440；1 年密集軌約 €38,000–€42,270）",
        mimAnnualAvg: 28620,
        mscDisplay: "約 €22,000 – €32,000（如 MSc in Finance / Marketing）",
        appFee: "約 €100 – €130",
        alternance: "首創法國高商學徒制（Apprenticeship），具備法語能力與合適簽證條件者可免學費並領薪"
      },
      admission: {
        degree: "認可之大學學士學位（不限科系背景）",
        gmatRequired: "強制要求",
        gmatDetail: "必交 GMAT、GRE 或 TAGE MAGE（建議 GMAT 傳統制 670+ 以上較具優勢）",
        englishDetail: "IELTS 6.5+ 或 TOEFL iBT 90+（可依全英授課學歷申請豁免）",
        frenchDetail: "英文軌不強制法語；若欲走法文軌或申請法國當地學徒制則需進階法語",
        documents: "CV、Essays、推薦信、線上/實體結構化面試"
      },
      scholarships: [
        "ESSEC Excellence Scholarship（優秀國際生可減免最高 25%–50% 學費）",
        "Regional / Diversity Scholarships（地區與背景多元獎學金）",
        "可申請校方提名 Eiffel 艾菲爾獎學金",
        "適用台灣 France Excellence 留法精英獎學金"
      ],
      summary: "「巴黎三大高商」之一，以高度自由選課（Flexible Track）、新加坡亞太校區及奢侈品/金融極強實戰力聞名，且為少數不走聯招、採官網獨立申請的 Top 3 學校。",
      coords: { lat: 49.033, lng: 2.078 },
      svgPos: { x: 292, y: 149 },
      housing: {
        hasDorm: "有校方管理宿舍",
        dormType: "on-campus",
        detail: "透過校方專屬住宿協會 ALEGESSEC 在 Cergy 校區步行範圍內管理 4 棟宿舍（約 1,100 間單人/雙人套房與合租公寓），含水電網路且免法國當地保證人，錄取後需儘早線上搶訂。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "15%｜Regional / Diversity 獎學金預估", type: "percent", value: 0.15 },
        { label: "25%｜ESSEC Excellence Scholarship（常見 25%）", type: "percent", value: 0.25 },
        { label: "50%｜ESSEC Excellence Scholarship（最高 50%）", type: "percent", value: 0.5 }
      ],
      applicationLinks: [
        { label: "ESSEC Candidate Portal 線上申請系統", url: "https://candidate.essec.edu/" },
        { label: "ESSEC 官網招生首頁", url: "https://www.essec.edu" }
      ],
      website: "https://www.essec.edu"
    },
    {
      id: "escp",
      name: "ESCP Business School",
      zhName: "歐洲高等商學院",
      sigemRank: 3,
      tier: "top5",
      tierLabel: "Top 5 頂尖名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1819,
      primaryCityId: "paris",
      campusLabel: "Paris（大巴黎區）＋歐洲五大自有校區",
      franceCampuses: ["Paris（巴黎市區 11 區與 15 區校舍）"],
      globalCampuses: ["倫敦", "柏林", "馬德里", "杜林", "華沙"],
      strengths: ["跨國多校區輪讀", "國際商業與管顧", "歐洲金融與投資", "永續創新"],
      applicationRoute: "join-france",
      applicationRouteLabel: "Join a School in France 聯招或官網直申",
      tuition: {
        mimTotalMin: 48600,
        mimTotalMax: 56000,
        mimDisplay: "非歐盟約 €56,000（年約 €25,200 學費 + €2,800 服務費）；歐盟約 €48,600",
        mimAnnualAvg: 28000,
        mscDisplay: "約 €22,000 – €30,000（如 MSc in Luxury / Big Data）",
        appFee: "約 €130 – €200（視單申或聯招）",
        alternance: "支援巴黎/柏林等特定軌道實習與學徒制"
      },
      admission: {
        degree: "大學學士學位（接受各種專業背景）",
        gmatRequired: "強制要求",
        gmatDetail: "需提交 GMAT、GRE 或 TAGE MAGE（具競爭力分數通常需 650+ 傳統制水準）",
        englishDetail: "IELTS 6.5+ 或 TOEFL iBT 90+",
        frenchDetail: "MiM 可全英修讀，但多校區輪讀若選當地語言授課軌道須具備該國語言（如法/德/西/義語）",
        documents: "CV、動機短文、推薦信、面試（聯招統一面試或直申面試）"
      },
      scholarships: [
        "ESCP Merit-Based Scholarships（依學業與面試表現減免部分學費）",
        "Need-Based Financial Aid & Early Bird 優惠方案",
        "可申請校方提名 Eiffel 獎學金",
        "適用台灣 France Excellence 獎學金"
      ],
      summary: "創立於 1819 年，是全球歷史最悠久的商學院。最大賣點為「真．多校區」體驗，MiM 學生兩年內可選擇前往巴黎、倫敦、柏林、馬德里、杜林等地就讀並取得雙/多國學位。",
      coords: { lat: 48.864, lng: 2.381 },
      svgPos: { x: 326, y: 164 },
      housing: {
        hasDorm: "無校內自營宿舍（合作保留配額）",
        dormType: "partner",
        detail: "因採歐洲多國校區輪讀，校方不設統一自營宿舍；改透過 ESCP Housing、Studapart 與 Spotahome 提供巴黎/柏林/倫敦等校區之合作保留公寓與輪讀生轉租媒合。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Bird 早鳥／基礎優秀減免", type: "percent", value: 0.1 },
        { label: "25%｜ESCP Merit / Need-Based 獎學金", type: "percent", value: 0.25 },
        { label: "50%｜頂尖優秀國際生獎學金預估", type: "percent", value: 0.5 }
      ],
      applicationLinks: [
        { label: "Join a School in France 聯招系統", url: "https://www.joinaschoolinfrance.com/" },
        { label: "ESCP MiM 官方申請頁", url: "https://escp.eu/programme/master-in-management-mim/apply" }
      ],
      website: "https://www.escp.eu"
    },
    {
      id: "edhec",
      name: "EDHEC Business School",
      zhName: "北方高等商學院",
      sigemRank: 4,
      tier: "top5",
      tierLabel: "Top 5 頂尖名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1906,
      primaryCityId: "lille",
      campusLabel: "Lille（里爾主校區）／ Nice（尼斯金融校區）／ Paris",
      franceCampuses: ["Lille（上法蘭西大區）", "Nice（PACA 蔚藍海岸）", "Paris"],
      globalCampuses: ["倫敦（合作與研究據點）", "新加坡（研究據點）"],
      strengths: ["企業金融與資產管理（全球頂尖）", "氣候變遷與永續金融", "商業管理"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 44700,
        mimTotalMax: 53050,
        mimDisplay: "非歐盟約 €51,250 – €53,050（歐盟約 €44,700；氣候金融等特別軌道另有模組加價）",
        mimAnnualAvg: 25625,
        mscDisplay: "約 €23,000 – €31,000（Finance 相關項目居多）",
        appFee: "約 €100",
        alternance: "里爾與巴黎校區部分軌道支援法語學徒制"
      },
      admission: {
        degree: "3 年制以上大學學士學位（不限科系）",
        gmatRequired: "強烈建議 / 核心要求",
        gmatDetail: "國際生通常須提交 GMAT、GRE、CAT 或 TAGE MAGE（高分對金融軌與獎學金極關鍵）",
        englishDetail: "IELTS 6.5+、TOEFL iBT 92+ 或 TOEIC 850+",
        frenchDetail: "MiM Business / Finance 軌全英文授課，無硬性法語門檻",
        documents: "CV、動機信、2 封推薦信、線上錄影面試（或線上面試）"
      },
      scholarships: [
        "EDHEC Excellence / Distinction Scholarships（依學業與標考成績自動審核減免）",
        "Early Bird Discount（早鳥申請學費折扣）",
        "Make an Impact / Women in Finance 等專項獎學金",
        "適用 Eiffel 與 France Excellence 獎學金"
      ],
      summary: "金融實力在歐洲僅次於極少數名校，FT 金融碩士與管理碩士長年名列全球前段。選擇金融軌道通常前往南法尼斯校區，商管軌道則在物價親民的里爾大型生態園區。",
      coords: { lat: 50.673, lng: 3.167 },
      svgPos: { x: 342, y: 62 },
      housing: {
        hasDorm: "有校內合作宿舍（Lille 主校區）",
        dormType: "on-campus",
        detail: "里爾（Croix）主校區內設有與 Twenty Campus 合作之學生宿舍（約 300 間附家具套房與合租房），優先保留給首次來法國際生；4 月起開放申請，其餘與尼斯校區多透過 Studapart 媒合。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "15%｜Early Bird 早鳥折扣參考", type: "percent", value: 0.15 },
        { label: "30%｜EDHEC Distinction / Make an Impact 減免", type: "percent", value: 0.3 },
        { label: "50%｜EDHEC Excellence 頂尖級減免", type: "percent", value: 0.5 }
      ],
      applicationLinks: [
        { label: "EDHEC MiM 線上申請入口", url: "https://www.edhec.edu/en/master-management/apply-online-master" }
      ],
      website: "https://www.edhec.edu"
    },
    {
      id: "emlyon",
      name: "emlyon business school",
      zhName: "里昂商學院",
      sigemRank: 5,
      tier: "top5",
      tierLabel: "Top 5 頂尖名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1872,
      primaryCityId: "lyon",
      campusLabel: "Lyon（里昂新校區）／ Paris",
      franceCampuses: ["Lyon（奧弗涅-隆-阿爾卑斯大區）", "Paris"],
      globalCampuses: ["上海", "孟買 / 布巴內什瓦爾"],
      strengths: ["創業與創新（Early Makers）", "數位轉型與數據科技", "精品與運動產業"],
      applicationRoute: "join-france",
      applicationRouteLabel: "Join a School in France 聯招或官網直申",
      tuition: {
        mimTotalMin: 44000,
        mimTotalMax: 46500,
        mimDisplay: "2 年 MiM 總學費約 €44,000 – €46,500（約 €20,600–€22,000/年 + 管理費）",
        mimAnnualAvg: 22500,
        mscDisplay: "約 €22,000 – €29,500（如 Luxury Management & Marketing）",
        appFee: "約 €120（或透過聯招統一繳納）",
        alternance: "支持法語能力達標者於第二年轉學徒制"
      },
      admission: {
        degree: "認可之大學學士學位",
        gmatRequired: "強制要求（聯招）/ 視項目",
        gmatDetail: "透過 Join a School in France 申請 MiM 須提交 GMAT、GRE 或 TAGE MAGE",
        englishDetail: "IELTS 6.5+ 或 TOEFL iBT 90+（依全英學位可豁免）",
        frenchDetail: "全英文授課無強制要求，入學提供法語輔助課程",
        documents: "CV、問答短文、推薦信、線上測驗/面試"
      },
      scholarships: [
        "emlyon Individual Scholarships（依優秀程度提供 10%–30%+ 不等減免）",
        "Early Bird 優惠（第一梯次申請具高優先權）",
        "可申請校方提名 Eiffel 獎學金",
        "適用台灣 France Excellence 獎學金"
      ],
      summary: "歐洲歷史最悠久的創業導向商學院之一，近年剛啟用里昂市中心全新智慧綠能校區，與巴黎相比生活費更合理，且精品管理與創業育成資源非常豐富。",
      coords: { lat: 45.736, lng: 4.832 },
      svgPos: { x: 410, y: 345 },
      housing: {
        hasDorm: "無校內自營宿舍（官方合作公寓）",
        dormType: "partner",
        detail: "無傳統校園封閉宿舍，由學校專屬 emlyon-Studapart 平台對接里昂與巴黎周邊民間學生公寓（如 Cardinal Campus、Nexity、UXCO、Estudines），錄取後可線上申請並享有保證人服務。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Bird 早鳥個人獎學金 10%", type: "percent", value: 0.1 },
        { label: "20%｜emlyon Individual Scholarship 20%", type: "percent", value: 0.2 },
        { label: "30%｜emlyon 頂尖個人獎學金 30%", type: "percent", value: 0.3 }
      ],
      applicationLinks: [
        { label: "Join a School in France 聯招系統", url: "https://www.joinaschoolinfrance.com/" },
        { label: "emlyon MiM 官網申請頁", url: "https://em-lyon.com/en/master-in-management" }
      ],
      website: "https://em-lyon.com"
    },
    {
      id: "skema",
      name: "SKEMA Business School",
      zhName: "SKEMA 商學院",
      sigemRank: 6,
      tier: "top10",
      tierLabel: "Top 6–10 強校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 2009,
      primaryCityId: "nice",
      campusLabel: "Sophia Antipolis（南法尼斯）／ Lille ／ Paris",
      franceCampuses: ["Sophia Antipolis（PACA 科技園）", "Lille", "Paris（Grand Paris）"],
      globalCampuses: ["羅利（美國北卡）", "蘇州（中國）", "貝洛奧里藏特（巴西）", "開普敦/斯泰倫博斯（南非）"],
      strengths: ["全球多校區（含美國/中國）", "AI 與科技管理", "供應鏈與精品行銷"],
      applicationRoute: "join-france",
      applicationRouteLabel: "Join a School in France 聯招或官網直申",
      tuition: {
        mimTotalMin: 35000,
        mimTotalMax: 40000,
        mimDisplay: "2 年 MiM 總計約 €35,000 – €40,000（約 €16,000–€18,500/年，外加全球校區流動費）",
        mimAnnualAvg: 18000,
        mscDisplay: "約 €18,000 – €35,000+（雙學位與美國軌道費用較高）",
        appFee: "約 €100（直申）",
        alternance: "法國校區支援企業學徒制"
      },
      admission: {
        degree: "認可之大學學士學位（至少 3 年 / 180 ECTS）",
        gmatRequired: "強制要求（PGE）",
        gmatDetail: "PGE 項目強制要求提交筆試成績（GMAT、GRE、TAGE MAGE 或 CAT），建議 GMAT 600+ 傳統制水準",
        englishDetail: "須具備 TOEFL / IELTS（一般建議 IELTS 6.5+ / TOEFL 85–90+；全英學位可豁免）",
        frenchDetail: "全英文授課，無硬性法語門檻",
        documents: "CV、動機說明、推薦信、面試"
      },
      scholarships: [
        "SKEMA Excellence Scholarships（學術優異與國際背景減免）",
        "Early Bird 優惠與跨校區流動補助（Mobility Grants）",
        "可爭取校方提名 Eiffel 獎學金"
      ],
      summary: "國際化步伐最快的法國高商，在五大洲都有自營校區。就讀期間有機會赴美國羅利或南法科技矽谷 Sophia Antipolis 交換或修讀雙學位，非常適合喜歡跨國移動的學生。",
      coords: { lat: 43.616, lng: 7.068 },
      svgPos: { x: 515, y: 462 },
      housing: {
        hasDorm: "無校內自營宿舍（官方合作平台）",
        dormType: "partner",
        detail: "各校區（Sophia Antipolis、里爾、巴黎）皆未設校內自營宿舍，統一透過學校專屬 Studapart 平台提供鄰近合作學生公寓（如 YouFirst）、CROUS 資訊與法國保證人支援。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Bird / 跨校區流動補助折算", type: "percent", value: 0.1 },
        { label: "20%｜SKEMA Excellence Scholarship 20%", type: "percent", value: 0.2 },
        { label: "35%｜SKEMA 頂尖優秀國際生減免", type: "percent", value: 0.35 }
      ],
      applicationLinks: [
        { label: "Join a School in France 聯招系統", url: "https://www.joinaschoolinfrance.com/" },
        { label: "SKEMA MiM 官方招生與申請", url: "https://www.skema.edu/programmes/grande-ecole-master-in-management" }
      ],
      website: "https://www.skema.edu"
    },
    {
      id: "neoma",
      name: "NEOMA Business School",
      zhName: "諾歐商學院",
      sigemRank: 7,
      tier: "top10",
      tierLabel: "Top 6–10 強校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 2013,
      primaryCityId: "reims",
      campusLabel: "Reims（漢斯）／ Rouen（魯昂）／ Paris",
      franceCampuses: ["Reims（大東部香檳區）", "Rouen（諾曼第大區）", "Paris"],
      globalCampuses: [],
      strengths: ["全球供應鏈與採購", "國際行銷與精品", "企業金融與創新"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 34000,
        mimTotalMax: 39000,
        mimDisplay: "2 年 MiM 約 €34,000 – €39,000（約 €16,000–€18,000/年）",
        mimAnnualAvg: 17500,
        mscDisplay: "約 €18,000 – €36,000（依 1 年或 2 年制而定）",
        appFee: "約 €100",
        alternance: "支持企業學徒制"
      },
      admission: {
        degree: "非法國大學學士學位（至少 3 年）",
        gmatRequired: "建議提交（非絕對強制）",
        gmatDetail: "英文軌推薦提供 GMAT / GRE 加分，未強制所有申請者必交",
        englishDetail: "IELTS 6.0+ 或 TOEFL iBT 83+ 或 Duolingo 105+（持全英文授課 MOI 證明可申請豁免）",
        frenchDetail: "全英文軌不要求法語",
        documents: "CV、成績單、動機信、推薦信、線上面試"
      },
      scholarships: [
        "Early Bird Discount（早鳥錄取與繳費最高可減免 €3,500）",
        "Excellence Scholarships（依學業表現最高 €4,000）",
        "Shape the Future / Welcome to France 獎學金（約 €2,000 – €4,000）"
      ],
      summary: "由漢斯與魯昂兩所百年高商合併而成，近年 SIGEM 排名表現強勁。漢斯校區搭高鐵 45 分鐘即達巴黎，卻享有實惠的香檳區生活成本與極豐富的早鳥及入學獎學金。",
      coords: { lat: 49.239, lng: 4.003 },
      svgPos: { x: 382, y: 152 },
      housing: {
        hasDorm: "無校內自營宿舍（官方合作平台）",
        dormType: "partner",
        detail: "未設校內自營宿舍，提供專屬 NEOMA-Studapart 平台媒合漢斯、魯昂與巴黎之合作學生公寓與認證房源，並可由平台擔任國際生租屋保證人。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "€0｜無減免（全額學費）", type: "fixed", value: 0 },
        { label: "-€3,500｜NEOMA Early Bird 早鳥優惠（最高 €3,500）", type: "fixed", value: 3500 },
        { label: "-€4,000｜NEOMA Excellence 獎學金（最高 €4,000）", type: "fixed", value: 4000 },
        { label: "-€7,500｜Early Bird + Excellence/Welcome 疊加參考", type: "fixed", value: 7500 }
      ],
      applicationLinks: [
        { label: "NEOMA Apply 線上申請系統", url: "https://apply.neoma-bs.fr/" },
        { label: "NEOMA MiM 官方簡章", url: "https://neoma-bs.com/programmes/master-in-management-grande-ecole/" }
      ],
      website: "https://neoma-bs.com"
    },
    {
      id: "audencia",
      name: "Audencia Business School",
      zhName: "南特高等商學院",
      sigemRank: 8,
      tier: "top10",
      tierLabel: "Top 6–10 強校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1900,
      primaryCityId: "nantes",
      campusLabel: "Nantes（南特主校區）／ Paris",
      franceCampuses: ["Nantes（羅亞爾河大區）", "Paris", "La Vendée"],
      globalCampuses: ["北京 / 深圳（合作學院）"],
      strengths: ["企業社會責任（CSR）與永續", "供應鏈管理", "文化藝術與媒體管理"],
      applicationRoute: "join-france",
      applicationRouteLabel: "Join a School in France 聯招或官網直申",
      tuition: {
        mimTotalMin: 34000,
        mimTotalMax: 40000,
        mimDisplay: "2 年 MiM 約 €34,000 – €40,000（約 €15,000–€17,000/年 + 行政費約 €500/年）",
        mimAnnualAvg: 16500,
        mscDisplay: "約 €18,000 – €35,000",
        appFee: "約 €100（直申）",
        alternance: "支援南特及巴黎地區學徒制"
      },
      admission: {
        degree: "3 年或 4 年制大學學士學位（不限科系）",
        gmatRequired: "選修 / 非強制（聯招除外）",
        gmatDetail: "透過校方直申時 GMAT/GRE 為加分選交項目；若走 Join a School in France 聯招則須提交",
        englishDetail: "IELTS 6.0+、TOEFL iBT 84+、TOEIC 655+ 或 Duolingo 100+（全英學位可豁免）",
        frenchDetail: "全英文軌不要求法語",
        documents: "CV、成績單、動機信、推薦信、線上面試"
      },
      scholarships: [
        "Early Application Waiver（早鳥申請學費減免）",
        "Merit-Based & Diversity Scholarships（依背景與成績提供學費折扣）",
        "可申請校方提名 Eiffel 獎學金與 France Excellence"
      ],
      summary: "坐落於全法最適合學生居住的城市之一「南特」，以 ESG/永續發展與供應鏈聞名。校風友善、生活費用相較巴黎省下約 35%，且與多所法國工程學院有跨界雙聯資源。",
      coords: { lat: 47.245, lng: -1.553 },
      svgPos: { x: 145, y: 252 },
      housing: {
        hasDorm: "無校內自營宿舍（城市宿舍網＋平台）",
        dormType: "partner",
        detail: "南特主校區無自有宿舍大樓，但周邊緊鄰南特大學城多處民間學生公寓與公立 CROUS 宿舍，學校亦提供租屋平台與國際辦公室協助預訂。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Application 早鳥減免", type: "percent", value: 0.1 },
        { label: "20%｜Audencia Merit / Diversity 獎學金", type: "percent", value: 0.2 },
        { label: "30%｜頂尖優秀獎學金預估", type: "percent", value: 0.3 }
      ],
      applicationLinks: [
        { label: "Join a School in France 聯招系統", url: "https://www.joinaschoolinfrance.com/" },
        { label: "Audencia 線上申請系統", url: "https://apply.audencia.com/" },
        { label: "Audencia MiM 招生頁", url: "https://www.audencia.com/en/programmes/master-in-management-grande-ecole" }
      ],
      website: "https://www.audencia.com"
    },
    {
      id: "gem",
      name: "Grenoble École de Management (GEM)",
      zhName: "格勒諾布爾高等商學院",
      sigemRank: 9,
      tier: "top10",
      tierLabel: "Top 6–10 強校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1984,
      primaryCityId: "grenoble",
      campusLabel: "Grenoble（格勒諾布爾）／ Paris",
      franceCampuses: ["Grenoble（阿爾卑斯科技聚落）", "Paris"],
      globalCampuses: ["全球合作授課據點（含新加坡等）"],
      strengths: ["科技管理（MOT）", "創新與深科技商業化", "數位與永續商業"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 34000,
        mimTotalMax: 36500,
        mimDisplay: "2 年 MiM 約 €34,000 – €36,500（約 €16,000–€18,000/年）",
        mimAnnualAvg: 17200,
        mscDisplay: "約 €20,000 – €36,000",
        appFee: "約 €100",
        alternance: "支援企業學徒制"
      },
      admission: {
        degree: "3 年至 4 年制大學學士學位",
        gmatRequired: "建議提交（非強制）",
        gmatDetail: "GMAT、GRE 或 CAT 非硬性門檻，但有助於量化能力審查與獎學金評定",
        englishDetail: "IELTS 6.0+、TOEFL iBT 80+ 或 Duolingo 100+（全英文授課學士可豁免）",
        frenchDetail: "全英文軌不要求法語",
        documents: "CV、成績單、動機問答、2 封推薦信、線上結構化面試"
      },
      scholarships: [
        "Merit-Based Tuition Reductions（優秀學生學費減免）",
        "Early Bird Discounts（早鳥申請折扣）",
        "科技背景或合作院校獎學金方案"
      ],
      summary: "位於「法國矽谷」格勒諾布爾，被阿爾卑斯山脈環繞，極適合理工轉商或想進入科技業、半導體與新創領域的學生；冬季滑雪與戶外運動風氣極盛。",
      coords: { lat: 45.190, lng: 5.714 },
      svgPos: { x: 455, y: 380 },
      housing: {
        hasDorm: "無校內自營宿舍（鄰近學生公寓/CROUS）",
        dormType: "partner",
        detail: "格勒諾布爾市中心校區無校內封閉宿舍，學生主要居住於電車沿線之民間學生公寓或透過學校租屋指南申請當地 CROUS 與私人租屋，5–7 月為黃金申請期。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Bird 早鳥折扣", type: "percent", value: 0.1 },
        { label: "20%｜GEM Merit-Based 優秀減免", type: "percent", value: 0.2 },
        { label: "30%｜科技背景／合作院校頂尖減免", type: "percent", value: 0.3 }
      ],
      applicationLinks: [
        { label: "GEM 線上申請系統", url: "https://candidature.grenoble-em.com/" },
        { label: "GEM MiM 官方招生頁", url: "https://www.grenoble-em.com/en/programmes/master-management-grande-ecole" }
      ],
      website: "https://www.grenoble-em.com"
    },
    {
      id: "kedge",
      name: "KEDGE Business School",
      zhName: "凱致商學院",
      sigemRank: 10,
      tier: "top10",
      tierLabel: "Top 6–10 強校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 2013,
      primaryCityId: "bordeaux",
      campusLabel: "Bordeaux（波爾多）／ Marseille（馬賽）／ Toulon ／ Paris",
      franceCampuses: ["Bordeaux（新阿基坦大區）", "Marseille（PACA 大區）", "Toulon", "Paris"],
      globalCampuses: ["上海（合作）", "達喀爾（塞內加爾）"],
      strengths: ["全球供應鏈與海運物流", "葡萄酒與烈酒管理", "創意產業與行銷"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 34000,
        mimTotalMax: 37500,
        mimDisplay: "2 年 MiM 約 €34,000 – €37,500（約 €16,000–€18,000/年）",
        mimAnnualAvg: 17500,
        mscDisplay: "約 €18,000 – €37,000（依 1 年或 2 年項目）",
        appFee: "約 €100 – €120",
        alternance: "學徒制極度發達，配合眾多法國跨國企業"
      },
      admission: {
        degree: "國際大學學士學位（4 年制可直申 Short Track；3 年制銜接 2 年完整軌）",
        gmatRequired: "選交 / 接受多元測驗",
        gmatDetail: "可提交 GMAT、GRE、GAT 或 TAGE MAGE 作為綜合評估依據，部分項目非強制",
        englishDetail: "IELTS 6.0+、TOEFL iBT 79+ 或 TOEIC 785+",
        frenchDetail: "全英文軌不要求法語",
        documents: "CV、成績單、動機信、推薦信、線上面試"
      },
      scholarships: [
        "Early Bird & Academic Excellence Waivers（早鳥與學術優秀減免）",
        "International Student Scholarships（國際生專屬獎學金）",
        "Social / Need-Based Grants（經濟需求補助）"
      ],
      summary: "由波爾多高商與馬賽高商合併，供應鏈（Supply Chain）與葡萄酒管理在全法數一數二。波爾多與馬賽雙主校區皆陽光充足、生活品質極佳。",
      coords: { lat: 44.789, lng: -0.610 },
      svgPos: { x: 185, y: 388 },
      housing: {
        hasDorm: "無校內自營宿舍（官方合作平台）",
        dormType: "partner",
        detail: "波爾多（Talence 大學城）與馬賽校區皆不設自營宿舍，校方與 Studapart 合作提供遠端看房、認證民間學生公寓配額與租屋保證人服務。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Bird 早鳥減免", type: "percent", value: 0.1 },
        { label: "20%｜KEDGE Academic Excellence 獎學金", type: "percent", value: 0.2 },
        { label: "35%｜國際生優秀／經濟需求綜合減免", type: "percent", value: 0.35 }
      ],
      applicationLinks: [
        { label: "KEDGE 國際生申請入口", url: "https://student.kedge.edu/" }
      ],
      website: "https://student.kedge.edu"
    },
    {
      id: "tbs",
      name: "TBS Education",
      zhName: "圖盧茲高等商學院",
      sigemRank: 11,
      tier: "top15",
      tierLabel: "Top 11–16 特色名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1903,
      primaryCityId: "toulouse",
      campusLabel: "Toulouse（圖盧茲主校區）／ Paris",
      franceCampuses: ["Toulouse（奧克西塔尼大區）", "Paris"],
      globalCampuses: ["巴塞隆納（西班牙）", "卡薩布蘭卡（摩洛哥）"],
      strengths: ["航空航太管理（Airbus 聚落）", "數據科學與 AI", "數位行銷"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 32000,
        mimTotalMax: 36000,
        mimDisplay: "2 年 MiM 約 €32,000 – €36,000（約 €15,000–€17,000/年）",
        mimAnnualAvg: 16500,
        mscDisplay: "約 €18,000 – €30,000",
        appFee: "約 €100",
        alternance: "支援法語學徒制"
      },
      admission: {
        degree: "大學學士學位（180 ECTS 以上），PGE 傳統年齡限制通常為 28 歲以下",
        gmatRequired: "建議提交（非強制）",
        gmatDetail: "非強制但強烈推薦（參考基準 GMAT 500+ 或 GRE 303+ 具參考價值）",
        englishDetail: "IELTS 6.5+、TOEFL iBT 90+、TOEIC 800+、Duolingo 100–125+ 或通過 TBS 免費內部英檢",
        frenchDetail: "全英文軌不要求法語",
        documents: "CV、動機信、成績單、線上面試"
      },
      scholarships: [
        "Academic Excellence Awards（學術優秀獎學金）",
        "Early Bird Incentives（早鳥申請折扣）",
        "國際交換/校區移動補助"
      ],
      summary: "坐落於「歐洲航太之都」圖盧茲，擁有全球獨家的航空與太空管理資源，交通月票與日常物價比巴黎便宜許多，還能選擇前往巴塞隆納校區就讀。",
      coords: { lat: 43.609, lng: 1.433 },
      svgPos: { x: 268, y: 472 },
      housing: {
        hasDorm: "無校內自營宿舍（官方合作平台）",
        dormType: "partner",
        detail: "圖盧茲與巴黎校區無自有宿舍，全面採用專屬 TBS-Studapart 平台對接周邊民間學生公寓與合租房源，建議 5–7 月即提前鎖定。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Bird 早鳥優惠", type: "percent", value: 0.1 },
        { label: "20%｜TBS Academic Excellence 獎學金", type: "percent", value: 0.2 },
        { label: "30%｜頂尖優秀減免預估", type: "percent", value: 0.3 }
      ],
      applicationLinks: [
        { label: "TBS 線上申請系統", url: "https://apply.tbs-education.fr/" },
        { label: "TBS MiM 官方招生頁", url: "https://www.tbs-education.com/program/master-in-management/" }
      ],
      website: "https://www.tbs-education.com"
    },
    {
      id: "rennes",
      name: "Rennes School of Business",
      zhName: "雷恩商學院",
      sigemRank: 12,
      tier: "top15",
      tierLabel: "Top 11–16 特色名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1990,
      primaryCityId: "rennes",
      campusLabel: "Rennes（雷恩主校區）／ Paris",
      franceCampuses: ["Rennes（布列塔尼大區）", "Paris"],
      globalCampuses: [],
      strengths: ["全英語極高國際化比例", "供應鏈與採購", "國際金融與地緣商業"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 33000,
        mimTotalMax: 35000,
        mimDisplay: "2 年 MiM 約 €34,000（M1 約 €16,500 + M2 約 €17,500；Pre-Master 約 €16,000）",
        mimAnnualAvg: 17000,
        mscDisplay: "約 €18,000 – €29,000（MSc 完整學程）",
        appFee: "約 €90",
        alternance: "支援企業學徒制"
      },
      admission: {
        degree: "認可之大學學士學位",
        gmatRequired: "選修（或用校內測驗替代）",
        gmatDetail: "可選交 GMAT/GRE，或直接參加雷恩校方內部管理性向測驗",
        englishDetail: "入學可接受 IELTS 6.0+ / TOEFL 80+ / TOEIC 750+（畢業前常要求達 IELTS 6.5 / TOEIC 800 水準；兩年以上全英授課可豁免）",
        frenchDetail: "全校 90% 以上師生為國際背景，全英文環境極友善，不強制法語",
        documents: "CV、成績單、動機說明、線上 AI/真人面試"
      },
      scholarships: [
        "Talent / Merit-Based International Scholarships（依成績與背景給予減免）",
        "Early Application Tuition Reductions（早鳥折扣）",
        "合作大學雙聯專屬減免（台灣多所名校有姊妹校協議）"
      ],
      summary: "全法國最國際化的高商之一（外籍教授與外籍生比例極高），對台灣學生非常友善且與多所台灣大學簽有交換/雙聯協議，雷恩生活費低且交通往返巴黎只需 1.5 小時。",
      coords: { lat: 48.128, lng: -1.692 },
      svgPos: { x: 135, y: 192 },
      housing: {
        hasDorm: "無校內自營宿舍（合作公寓＋CROUS）",
        dormType: "partner",
        detail: "雷恩校區本身無校內宿舍，但與 Studapart 及當地民間學生公寓密切合作，亦可依條件嘗試申請雷恩區域 CROUS 公立學生宿舍。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Application 早鳥減免", type: "percent", value: 0.1 },
        { label: "20%｜Talent / Merit 國際生獎學金", type: "percent", value: 0.2 },
        { label: "30%｜台灣合作姊妹校雙聯／頂尖減免", type: "percent", value: 0.3 }
      ],
      applicationLinks: [
        { label: "Rennes SB MiM 招生與申請頁", url: "https://www.rennes-sb.com/programmes/master/master-in-management/" }
      ],
      website: "https://www.rennes-sb.com"
    },
    {
      id: "ieseg",
      name: "IÉSEG School of Management",
      zhName: "IÉSEG 管理學院",
      sigemRank: 12,
      tier: "top15",
      tierLabel: "Top 11–16 特色名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1964,
      primaryCityId: "lille",
      campusLabel: "Lille（里爾主校區）／ Paris-La Défense（巴黎商業區）",
      franceCampuses: ["Lille（上法蘭西大區）", "Paris-La Défense"],
      globalCampuses: [],
      strengths: ["巴黎商業區實習便利", "國際商業與談判", "數位行銷與大數據"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請（多為高中後五年一貫制 + 碩士直申）",
      tuition: {
        mimTotalMin: 30000,
        mimTotalMax: 35000,
        mimDisplay: "2 年 MiM 約 €30,000 – €34,000（約 €15,000–€17,000/年，許多項目採歐盟與國際生同價）",
        mimAnnualAvg: 16000,
        mscDisplay: "約 €18,000 – €32,000",
        appFee: "約 €100",
        alternance: "支援法國校區學徒制"
      },
      admission: {
        degree: "認可之大學學士學位（不限商管背景）",
        gmatRequired: "建議提交（視背景而定）",
        gmatDetail: "國際 MSc/MiM 軌道建議提供 GMAT/GRE 加分，商管/量化背景優異者部分項目可免",
        englishDetail: "IELTS 6.5+ 或 TOEFL iBT 85+（全英學位可豁免）",
        frenchDetail: "全英文授課，無強制法語門檻",
        documents: "CV、成績單、動機信、推薦信、面試"
      },
      scholarships: [
        "IÉSEG International Scholarships（依綜合表現提供 10% – 50% 學費減免）",
        "Early Bird 優惠與合作院校夥伴折扣"
      ],
      summary: "雖不參與部分傳統聯招排名表，但在 FT 管理碩士全球排名前段班表現亮眼，巴黎校區位於新凱旋門 La Défense 金融核心，企業實習近在咫尺，且對國際生學費與獎學金相當透明。",
      coords: { lat: 50.633, lng: 3.046 },
      svgPos: { x: 322, y: 74 },
      housing: {
        hasDorm: "無校內自營宿舍（官方合作平台）",
        dormType: "partner",
        detail: "里爾與巴黎 La Défense 校區皆無校內宿舍，透過專屬 IÉSEG-Studapart 平台媒合民間學生公寓與認證租屋；La Défense 周邊房源競爭激烈須及早預訂。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜IÉSEG International Scholarship（起跳 10%）", type: "percent", value: 0.1 },
        { label: "25%｜IÉSEG International Scholarship（中階 25%）", type: "percent", value: 0.25 },
        { label: "50%｜IÉSEG International Scholarship（最高 50%）", type: "percent", value: 0.5 }
      ],
      applicationLinks: [
        { label: "IÉSEG PGE / MiM 招生與申請頁", url: "https://www.ieseg.fr/en/programs/grande-ecole-program/" }
      ],
      website: "https://www.ieseg.fr"
    },
    {
      id: "mbs",
      name: "Montpellier Business School (MBS)",
      zhName: "蒙佩利爾高商",
      sigemRank: 13,
      tier: "top15",
      tierLabel: "Top 11–16 特色名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1897,
      primaryCityId: "montpellier",
      campusLabel: "Montpellier（蒙佩利爾，南法地中海）",
      franceCampuses: ["Montpellier（奧克西塔尼大區）"],
      globalCampuses: [],
      strengths: ["高比例學徒制（Alternance）", "包容與多元社會創新", "旅遊與數位管理"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 31500,
        mimTotalMax: 35000,
        mimDisplay: "2 年 Master 階段約 €31,500 – €33,000（Y1 約 €15,000 + Y2 約 €16,500）",
        mimAnnualAvg: 15750,
        mscDisplay: "約 €16,000 – €20,000",
        appFee: "約 €90",
        alternance: "全法學徒制比例最高的高商之一（企業全額支應學費並領薪）"
      },
      admission: {
        degree: "認可之大學學士學位",
        gmatRequired: "非強制（選交）",
        gmatDetail: "可選交 GMAT/GRE 或依校方線上能力測驗審核",
        englishDetail: "IELTS 6.0+ / TOEFL iBT 80+ / TOEIC 785+",
        frenchDetail: "全英文軌不要求法語；法文或學徒軌需 B2 法語",
        documents: "CV、成績單、動機信、錄影/線上面試"
      },
      scholarships: [
        "International Admissions Scholarships（依表現減免最高 €2,000）",
        "MBS Foundation Grants（競爭型基金會補助，優秀國際生最高可獲 €9,000/年生活/差旅補助）",
        "極具優勢的 Alternance 企業帶薪學徒機會"
      ],
      summary: "全法國最早創辦的商學院之一，位於陽光充沛的大學城蒙佩利爾，以高比例學徒制與基金會助學制度著稱，整體留學性價比非常高。",
      coords: { lat: 43.621, lng: 3.822 },
      svgPos: { x: 365, y: 478 },
      housing: {
        hasDorm: "無校內自營宿舍（合作公寓＋CROUS）",
        dormType: "partner",
        detail: "無校內自營宿舍，校方提供合作租屋平台對接蒙佩利爾當地民間學生公寓與公立 CROUS 資訊，當地租屋成本明顯低於巴黎。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "€0｜無減免（全額學費）", type: "fixed", value: 0 },
        { label: "-€2,000｜MBS International Admissions 獎學金（最高 €2,000）", type: "fixed", value: 2000 },
        { label: "-€9,000｜MBS Foundation 競爭型優秀補助（約 €9,000/年）", type: "fixed", value: 9000 }
      ],
      applicationLinks: [
        { label: "MBS Grande École / MiM 招生與申請", url: "https://www.mbs-education.com/programmes/grande-ecole-programme/" }
      ],
      website: "https://www.montpellier-bs.com"
    },
    {
      id: "bsb",
      name: "BSB (Burgundy School of Business)",
      zhName: "勃艮第高等商學院",
      sigemRank: 14,
      tier: "top15",
      tierLabel: "Top 11–16 特色名校",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1899,
      primaryCityId: "dijon",
      campusLabel: "Dijon（第戎主校區）／ Lyon ／ Paris",
      franceCampuses: ["Dijon（勃艮第-法蘭琪-康堤）", "Lyon", "Paris"],
      globalCampuses: [],
      strengths: ["全球領先葡萄酒與烈酒管理", "文化藝術管理", "企業金融與諮詢"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網獨立申請",
      tuition: {
        mimTotalMin: 25000,
        mimTotalMax: 34000,
        mimDisplay: "2 年 MiM 約 €25,000 – €34,000（PGE 年均約 €12,500–€15,000）",
        mimAnnualAvg: 13500,
        mscDisplay: "約 €15,000 – €22,000（如 MSc Wine Management）",
        appFee: "約 €100",
        alternance: "支援企業學徒制"
      },
      admission: {
        degree: "認可之大學學士學位",
        gmatRequired: "非強制",
        gmatDetail: "不強制要求 GMAT/GRE，重視面試動機與個人經歷",
        englishDetail: "IELTS 6.0+ / TOEFL iBT 80+ / Duolingo 100+",
        frenchDetail: "全英文軌不要求法語",
        documents: "CV、成績單、動機信、1 封推薦信、線上面試"
      },
      scholarships: [
        "Future Leaders Merit Scholarships（每年提供多達百名國際生 10%–25%、最高達 50% 第一年學費減免）",
        "Early Bird Discounts（早鳥錄取約 10% 學費折扣）"
      ],
      summary: "擁有世界知名的葡萄酒與烈酒學院（School of Wine & Spirits Business），主校區第戎生活費在法國大城市中非常親民，且提供多達百個國際生獎學金名額。",
      coords: { lat: 47.326, lng: 5.048 },
      svgPos: { x: 420, y: 255 },
      housing: {
        hasDorm: "無校內自營宿舍（官方合作平台）",
        dormType: "partner",
        detail: "第戎與里昂校區未設自營宿舍，透過專屬 BSB-Studapart 平台協助國際生預訂認證民間學生公寓與處理法國保證人需求。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "0%｜無減免（全額學費）", type: "percent", value: 0 },
        { label: "10%｜Early Bird 早鳥優惠（約 10%）", type: "percent", value: 0.1 },
        { label: "20%｜Future Leaders Merit（首年 25% 折算總學費約 12.5%–20%）", type: "percent", value: 0.2 },
        { label: "25%｜Future Leaders 最高減免＋早鳥疊加參考", type: "percent", value: 0.25 }
      ],
      applicationLinks: [
        { label: "BSB 國際生線上申請系統", url: "https://study.bsb-international.com/" }
      ],
      website: "https://www.bsb-education.com"
    },
    {
      id: "emstrasbourg",
      name: "EM Strasbourg Business School",
      zhName: "史特拉斯堡管理學院",
      sigemRank: 16,
      tier: "top15",
      tierLabel: "Top 11–16 特色名校（公立大學體系）",
      accreditations: ["AACSB", "EQUIS", "AMBA"],
      founded: 1919,
      primaryCityId: "strasbourg",
      campusLabel: "Strasbourg（史特拉斯堡，大東部法德邊境）",
      franceCampuses: ["Strasbourg（隸屬公立史特拉斯堡大學）"],
      globalCampuses: [],
      strengths: ["全法唯一隸屬公立大學的三認證高商", "歐盟政策與跨國供應鏈", "極高性價比"],
      applicationRoute: "direct",
      applicationRouteLabel: "校方官網或 Études en France 申請",
      tuition: {
        mimTotalMin: 21000,
        mimTotalMax: 24000,
        mimDisplay: "2 年 MiM 約 €21,000 – €23,000（約 €10,500/年 + 公立大學註冊與 CVEC）",
        mimAnnualAvg: 10800,
        mscDisplay: "約 €11,000 – €16,000",
        appFee: "低於 €100（部分免申請費或公立規範）",
        alternance: "支援法德邊境及全法企業學徒制"
      },
      admission: {
        degree: "認可之大學學士學位",
        gmatRequired: "非強制",
        gmatDetail: "無強制 GMAT 門檻，看重學業成績、跨文化經驗與面試表現",
        englishDetail: "IELTS 6.0–6.5+ 或 TOEFL iBT 80+",
        frenchDetail: "提供全英文或雙語軌道，德語/法語背景在邊境就業極具優勢",
        documents: "CV、成績單、動機信、推薦信、線上面試"
      },
      scholarships: [
        "校內獎學金與經濟需求補助（如約 €2,500 專項補助）",
        "Studely 合作國際生住宿補助（約 €1,000）",
        "高度契合 France Excellence Eiffel 與 Europa 國家級獎學金"
      ],
      summary: "極罕見的「隸屬於公立綜合大學（Université de Strasbourg）卻同時保有高商三認證」的學院！學費幾乎只有私立名校的一半不到，並享有公立大學資源與歐盟心臟地帶的地理位置。",
      coords: { lat: 48.579, lng: 7.767 },
      svgPos: { x: 500, y: 185 },
      housing: {
        hasDorm: "鄰近公立大學 CROUS 宿舍＋合作公寓",
        dormType: "partner",
        detail: "因隸屬公立史特拉斯堡大學，校區緊鄰 Esplanade / Krutenau 學生區，除學校合作民間公寓外，較容易對接史特拉斯堡大學城之 CROUS 公立宿舍資源（仍須依名額申請）。"
      },
      alternanceSupported: true,
      waiverOptions: [
        { label: "€0｜無減免（公立體系 2 年學費已僅約 €22,500）", type: "fixed", value: 0 },
        { label: "-€1,000｜Studely 合作國際生住宿/安家補助（約 €1,000）", type: "fixed", value: 1000 },
        { label: "-€2,500｜校內優秀與經濟需求專項補助（約 €2,500）", type: "fixed", value: 2500 },
        { label: "-€3,500｜校內專項＋住宿補助疊加參考", type: "fixed", value: 3500 }
      ],
      applicationLinks: [
        { label: "EM Strasbourg PGE 招生與申請頁", url: "https://www.em-strasbourg.com/en/programmes/programme-grande-ecole-master-management" },
        { label: "Études en France 簽證／申請系統", url: "https://etudesenfrance.diplomatie.gouv.fr/" }
      ],
      website: "https://www.em-strasbourg.com"
    }
  ],

  /**
   * 獎學金總覽資料庫（台灣學生最常申請之項目）
   */
  scholarshipsGuide: [
    {
      id: "france-excellence-bft",
      category: "法國在台協會 / 台灣學生專屬",
      name: "France Excellence 留法精英獎學金（原傅立葉獎學金）",
      organizer: "法國在台協會（BFT）學術合作與文化處",
      benefit: "每月生活津貼（約 €860–€1,000/月，依年度公告）、免除 Campus France 面試費與留法學生簽證費、具 BGF 公費生身分（享社會保險與住宿優先權）。",
      timeline: "每年 2 月初開放、3 月底截止、5 月面試、6 月上旬放榜",
      eligibility: "具中華民國國籍，已取得或正申請法國碩士/高商碩士學程（特別鼓勵台法雙聯或全職碩士）。",
      tip: "拿到高商 Admission Letter 後即可遞件；不直接抵免私立高商學費，但與高商校內減免疊加效果極佳！"
    },
    {
      id: "eiffel",
      category: "法國政府最高榮譽",
      name: "法國艾菲爾優秀獎學金（France Excellence Eiffel）",
      organizer: "法國歐洲暨外交部（Ministère de l'Europe et des Affaires étrangères）",
      benefit: "碩士每月生活津貼約 €1,181–€1,200+、含來回國際機票與健康保險（不含私立高商學費，部分學校會額外搭配免學費或減免）。",
      timeline: "校內初選多在每年 10–12 月，學校統一於 1 月初遞件，4 月放榜",
      eligibility: "25–27 歲以下優秀國際碩士申請者（經濟與管理為核心領域之一）；須先錄取學校並由校方提名。",
      tip: "無法個人單獨申請！必須趕在各大高商的 Round 1 / Round 2（10–11 月）完成錄取，主動向國際處爭取提名。"
    },
    {
      id: "school-waivers",
      category: "高商校內學費減免",
      name: "各大高商校內獎學金與早鳥折扣（Merit / Early Bird）",
      organizer: "各法國高商招生委員會與校友基金會",
      benefit: "直接減免學費 10% 至 50%（少數頂尖者可達更高比例），早鳥優惠常可再省 €1,500–€3,500。",
      timeline: "隨入學申請（Round 1–Round 3）同步評估或錄取後兩週內申請",
      eligibility: "高 GPA、高 GMAT/GRE 成績、優秀實習經歷、早鳥遞件或特定女性/多元領導力背景。",
      tip: "法國高商採滾動制（Rolling Admission），越早申請（10 月–1 月）獎學金池越充裕，切勿拖到最後一輪。"
    },
    {
      id: "moe-tw",
      category: "台灣政府獎學金",
      name: "台灣教育部公費留學考試 / 與世界百大合作獎學金",
      organizer: "中華民國教育部（MOE）",
      benefit: "依學門與合作計畫提供學費與生活費補助（具體金額依當年簡章）。",
      timeline: "公費留學多於每年暑假報名、秋季筆試；合作獎學金依各校與教育部公告期程",
      eligibility: "具中華民國國籍並符合該年度簡章領域與學歷要求。",
      tip: "報名前先確認「教育部公費留學與各項獎學金報名資訊網」當年度是否納入特定商管學門或法國名校合作名額。"
    },
    {
      id: "alternance-caf",
      category: "法國本地工作與生活補助",
      name: "企業學徒制（Alternance）＆ CAF 房屋補助提醒",
      organizer: "法國企業 / 法國家庭補助局（CAF）",
      benefit: "Alternance 由法國企業負擔 100% 剩餘學費並提供每月薪資；CAF 每月約補助 €100–€250+ 房租。",
      timeline: "Alternance 多於入學後第一或第二年申請；CAF 入境開立法國銀行帳戶與租約後申請",
      eligibility: "⚠️ 重要新制提醒：非歐盟學生申請 CAF 須符合特定條件（如持有法國政府/Eiffel 等需求型獎學金、或於法國有合法打工/學徒薪資合約）；純自費無當地收入者可能不具資格。",
      tip: "若法語達 B2 以上，強烈建議評估 ESSEC、KEDGE、NEOMA、MBS 等學徒制資源極強的學校，實質省錢幅度最大！"
    }
  ],

  /**
   * 年度申請與留法時間軸（以隔年 9 月入學為例）
   */
  timeline: [
    {
      period: "前一年 6–9 月",
      title: "鎖定目標學校與衝刺標考",
      desc: "決定申請 Join a School in France 聯招（5 校一次申請）或獨立申請各校；完成 GMAT/GRE 與 IELTS/TOEFL 考試，同時規劃推薦人與實習履歷。"
    },
    {
      period: "前一年 10–12 月",
      title: "搶攻 Round 1 / Round 2 早鳥與 Eiffel 提名",
      desc: "這是最黃金的時段！盡早遞交申請可最大化錄取率、校內 Merit/Early Bird 獎學金，並趕上學校在 12 月底前挑選 Eiffel 艾菲爾獎學金提名名單的截止線。"
    },
    {
      period: "當年 1–3 月",
      title: "聯招梯次、面試與 France Excellence 申請",
      desc: "Join a School in France 第二/三輪陸續進行線上面試；2 月初至 3 月底備妥錄取信與讀書計畫，向法國在台協會申請「France Excellence 留法精英獎學金」。"
    },
    {
      period: "當年 4–6 月",
      title: "獎學金放榜、確認註冊與找房",
      desc: "Eiffel（4 月）與 France Excellence（5 月面試、6 月初放榜）陸續公布；繳交訂金確認入學席位，透過 Campus France / 學校平台或 Studapart 預訂學生宿舍。"
    },
    {
      period: "當年 6–8 月",
      title: "Campus France 面試與法國學生簽證",
      desc: "於 Études en France 系統完成學歷認證與法國教育中心面試（獲 France Excellence 公費生可免面試費與簽證費），並送交長期學生簽證（VLS-TS）。"
    },
    {
      period: "當年 9 月",
      title: "飛抵法國開學、辦理 CVEC 與銀行開戶",
      desc: "完成 CVEC 學生生活費繳納（約 €105）、線上啟用 VLS-TS 居留、開立銀行帳戶、註冊醫保（Ameli）並視資格評估 CAF 房補。"
    }
  ]
};
