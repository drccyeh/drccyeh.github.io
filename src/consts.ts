// 網站基本資料。改這裡，全站會一起更新。
export const SITE = {
  url: 'https://drccyeh.com',
  name: "Dr. Livia's Memos 嘉琪醫師隨手記",
  enName: "Dr. Livia's Memos",
  zhName: '嘉琪醫師隨手記',
  description: '家庭醫學科專科醫師葉嘉琪的部落格，分享健康檢查、預防保健、職場健康與日常保健的衛教文章。',
  lang: 'zh-Hant-TW',
};

// 作者資料：只放葉嘉琪醫師提供的學經歷圖上的內容
export const AUTHOR = {
  name: '葉嘉琪',
  alternateNames: ['嘉琪醫師', '家庭醫學科嘉琪醫師', 'Dr. Livia'],
  vocusName: '家庭醫學科嘉琪醫師',
  jobTitle: '家庭醫學科專科醫師',
  image: '/images/portrait.jpg',
  current: [
    '台北醫學大學附設醫院預防醫學暨社區醫學部兼任主治醫師',
    '中華職業醫學會合作臨場服務醫師／多家企業臨場服務醫師',
  ],
  specialties: ['健康檢查與預防保健', '一般急慢性疾病診治', '長期照護與整合醫療', '安寧緩和醫療', '旅遊醫學', '戒菸門診'],
  education: ['台北醫學大學醫學系畢業'],
  experience: ['台北慈濟醫院家庭醫學科主治醫師、總醫師及住院醫師', '馬偕紀念醫院住院醫師', '台大醫院實習醫師'],
  boardCertifications: ['家庭醫學科專科醫師', '安寧緩和醫學科專科醫師'],
  // 證書字號與發證單位：使用者給的（2026-12-21）
  credentialDetails: [
    { name: '家庭醫學科專科醫師', number: '家專醫字 006756 號', issuer: '衛生福利部' },
    { name: '安寧緩和醫學科專科醫師', number: '安醫專字九五二號', issuer: '台灣安寧緩和醫學學會' },
  ],
  // 社醫部介紹網頁：使用者給的（2026-12-21）
  departmentUrl: 'https://www.tmuh.org.tw/team/medical/99/740',
  otherTraining: [
    '健檢醫師與勞工健康服務醫師訓練',
    '外國人健檢漢生病篩檢診斷訓練',
    '糖尿病共同照護網',
    '戒菸治療',
    '健保氣喘慢性照護',
    '兒童發展與健康篩檢',
    '骨質疏鬆症專科醫師學分班',
    '長照 Level I、II',
    '病人為中心門診整合照護',
    '預立醫療照護諮商',
    '一般醫學研習',
  ],
  orcid: '0000-0002-8960-0461', // 使用者給的 ORCID iD
};

// 社群連結：網址照使用者給的（2026-12-15）。icon 對應 /links/ 頁面的圖示
export const SOCIAL = [
  { key: 'facebook', label: 'Facebook', name: '麻醫家醫的健康小窩', url: 'https://www.facebook.com/share/17W55nDYmK/?mibextid=wwXIfr' },
  { key: 'instagram', label: 'Instagram', name: '@dr_ccyeh', url: 'https://www.instagram.com/dr_ccyeh/' },
  { key: 'threads', label: 'Threads', name: '@dr_ccyeh', url: 'https://www.threads.com/@dr_ccyeh' },
  { key: 'vocus', label: 'vocus', name: '家庭醫學科嘉琪醫師', url: 'https://vocus.cc/salon/drliviasmemos' },
] as const;

// vocus 沙龍、社群帳號、ORCID 等外部個人頁（給 schema.org sameAs）
export const SAME_AS: string[] = [...SOCIAL.map((s) => s.url), `https://orcid.org/${AUTHOR.orcid}`];

// 文章分類：key 用在網址，label 是顯示的中文名稱
export const CATEGORIES = [
  { key: 'health-check', label: '健康檢查', note: '看懂健檢報告與預防保健' },
  { key: 'workplace', label: '職場健康', note: '上班族與企業的健康議題' },
  { key: 'daily-care', label: '日常保健', note: '生活中的保健知識' },
  { key: 'notes', label: '網站公告', note: '網站更新與其他消息' },
] as const;

export type CategoryKey = (typeof CATEGORIES)[number]['key'];
export const categoryLabel = (k: string) => CATEGORIES.find((c) => c.key === k)?.label ?? k;
export const BYLINE = `${AUTHOR.name}醫師（${AUTHOR.jobTitle}）`;
