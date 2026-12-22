import type { ExpansionMeta, MainQuest } from '../types/quest'

/**
 * 対象となる 3 つの拡張パッケージ定義
 */
export const EXPANSIONS: readonly ExpansionMeta[] = [
  {
    id: 'shadowbringers',
    shortName: '漆黒',
    name: '漆黒のヴィランズ',
    patchRange: 'パッチ 5.0〜5.5',
    accentColor: '#a78bfa',
    sourceUrl: 'https://game8.jp/ff14/308959',
  },
  {
    id: 'endwalker',
    shortName: '暁月',
    name: '暁月のフィナーレ',
    patchRange: 'パッチ 6.0〜6.5',
    accentColor: '#60a5fa',
    sourceUrl: 'https://game8.jp/ff14/416665',
  },
  {
    id: 'dawntrail',
    shortName: '黄金',
    name: '黄金のレガシー',
    patchRange: 'パッチ 7.0〜7.56',
    accentColor: '#eab308',
    sourceUrl: 'https://game8.jp/ff14/621422',
  },
] as const

/**
 * 漆黒・暁月・黄金のメインクエスト全件データ（計 455 件）
 * 参照元: Game8 各拡張メインクエスト攻略一覧
 */
export const MAIN_QUESTS: readonly MainQuest[] = [
  {
    "id": "shb-001",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 1,
    "level": 70,
    "name": "予感",
    "unlock": ""
  },
  {
    "id": "shb-002",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 2,
    "level": 70,
    "name": "第一世界の街",
    "unlock": ""
  },
  {
    "id": "shb-003",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 3,
    "level": 70,
    "name": "ノルヴラントを渡る者たち",
    "unlock": ""
  },
  {
    "id": "shb-004",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 4,
    "level": 70,
    "name": "アルフィノを探して",
    "unlock": ""
  },
  {
    "id": "shb-005",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 5,
    "level": 70,
    "name": "動かない潮",
    "unlock": ""
  },
  {
    "id": "shb-006",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 6,
    "level": 70,
    "name": "歓迎の門",
    "unlock": ""
  },
  {
    "id": "shb-007",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 7,
    "level": 70,
    "name": "たゆたう暮らし",
    "unlock": ""
  },
  {
    "id": "shb-008",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 8,
    "level": 70,
    "name": "最後の歓楽都市",
    "unlock": ""
  },
  {
    "id": "shb-009",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 9,
    "level": 70,
    "name": "ユールモア見学",
    "unlock": ""
  },
  {
    "id": "shb-010",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 10,
    "level": 70,
    "name": "迫り来る誘惑",
    "unlock": ""
  },
  {
    "id": "shb-011",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 11,
    "level": 70,
    "name": "喜びに満ちた人々",
    "unlock": ""
  },
  {
    "id": "shb-012",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 12,
    "level": 70,
    "name": "樹葉に射す天光",
    "unlock": ""
  },
  {
    "id": "shb-013",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 13,
    "level": 70,
    "name": "アリゼーを探して",
    "unlock": ""
  },
  {
    "id": "shb-014",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 14,
    "level": 70,
    "name": "モルドの市",
    "unlock": ""
  },
  {
    "id": "shb-015",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 15,
    "level": 70,
    "name": "多分それは腹ごなし",
    "unlock": ""
  },
  {
    "id": "shb-016",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 16,
    "level": 70,
    "name": "琥珀の砂漠を行く",
    "unlock": ""
  },
  {
    "id": "shb-017",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 17,
    "level": 70,
    "name": "あの娘の足跡",
    "unlock": ""
  },
  {
    "id": "shb-018",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 18,
    "level": 70,
    "name": "罪喰い狩り",
    "unlock": ""
  },
  {
    "id": "shb-019",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 19,
    "level": 70,
    "name": "宿を発つなら",
    "unlock": ""
  },
  {
    "id": "shb-020",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 20,
    "level": 70,
    "name": "いらないもの",
    "unlock": ""
  },
  {
    "id": "shb-021",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 21,
    "level": 70,
    "name": "空知らぬ雨",
    "unlock": ""
  },
  {
    "id": "shb-022",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 22,
    "level": 71,
    "name": "大罪喰い",
    "unlock": "Lv71ID"
  },
  {
    "id": "shb-023",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 23,
    "level": 71,
    "name": "闇の戦士",
    "unlock": "ロールクエスト4種"
  },
  {
    "id": "shb-024",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 24,
    "level": 72,
    "name": "招かれざる客",
    "unlock": ""
  },
  {
    "id": "shb-025",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 25,
    "level": 72,
    "name": "クリスタリウムの意気",
    "unlock": ""
  },
  {
    "id": "shb-026",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 26,
    "level": 72,
    "name": "帯の道を進め！",
    "unlock": ""
  },
  {
    "id": "shb-027",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 27,
    "level": 72,
    "name": "ミンフィリア救出作戦",
    "unlock": ""
  },
  {
    "id": "shb-028",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 28,
    "level": 72,
    "name": "妖精郷イル・メグ",
    "unlock": ""
  },
  {
    "id": "shb-029",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 29,
    "level": 72,
    "name": "スール=ウィンのお願い",
    "unlock": ""
  },
  {
    "id": "shb-030",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 30,
    "level": 72,
    "name": "イス=ヤラの呻き",
    "unlock": ""
  },
  {
    "id": "shb-031",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 31,
    "level": 72,
    "name": "オール=シグンのお仕事",
    "unlock": ""
  },
  {
    "id": "shb-032",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 32,
    "level": 72,
    "name": "真実を顕すは",
    "unlock": ""
  },
  {
    "id": "shb-033",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 33,
    "level": 72,
    "name": "篤学者は問う",
    "unlock": ""
  },
  {
    "id": "shb-034",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 34,
    "level": 73,
    "name": "封印の鍵",
    "unlock": "Lv73ID"
  },
  {
    "id": "shb-035",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 35,
    "level": 73,
    "name": "3つ目の宝を求めて",
    "unlock": ""
  },
  {
    "id": "shb-036",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 36,
    "level": 73,
    "name": "仕事には対価を",
    "unlock": ""
  },
  {
    "id": "shb-037",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 37,
    "level": 73,
    "name": "だってここは茸窟",
    "unlock": ""
  },
  {
    "id": "shb-038",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 38,
    "level": 73,
    "name": "アンチロウ",
    "unlock": ""
  },
  {
    "id": "shb-039",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 39,
    "level": 73,
    "name": "長老の言うことには",
    "unlock": ""
  },
  {
    "id": "shb-040",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 40,
    "level": 73,
    "name": "咆哮を響かせて",
    "unlock": ""
  },
  {
    "id": "shb-041",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 41,
    "level": 73,
    "name": "セトのトモダチ",
    "unlock": ""
  },
  {
    "id": "shb-042",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 42,
    "level": 73,
    "name": "アクトラ・オルワ・イン",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "ティターニア討滅戦"
  },
  {
    "id": "shb-043",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 43,
    "level": 73,
    "name": "運命はまた廻る",
    "unlock": "蛮族デイリークエスト：ピクシー族"
  },
  {
    "id": "shb-044",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 44,
    "level": 74,
    "name": "それぞれの行く先",
    "unlock": ""
  },
  {
    "id": "shb-045",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 45,
    "level": 74,
    "name": "光耀の陰り",
    "unlock": ""
  },
  {
    "id": "shb-046",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 46,
    "level": 74,
    "name": "ラケティカ大森林",
    "unlock": ""
  },
  {
    "id": "shb-047",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 47,
    "level": 74,
    "name": "スリザーバウの営み",
    "unlock": ""
  },
  {
    "id": "shb-048",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 48,
    "level": 74,
    "name": "生きる糧",
    "unlock": ""
  },
  {
    "id": "shb-049",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 49,
    "level": 74,
    "name": "石は転がる",
    "unlock": ""
  },
  {
    "id": "shb-050",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 50,
    "level": 74,
    "name": "天の暗き海",
    "unlock": ""
  },
  {
    "id": "shb-051",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 51,
    "level": 74,
    "name": "常闇に潜みて",
    "unlock": ""
  },
  {
    "id": "shb-052",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 52,
    "level": 74,
    "name": "過日との対話",
    "unlock": ""
  },
  {
    "id": "shb-053",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 53,
    "level": 74,
    "name": "問いと答え",
    "unlock": ""
  },
  {
    "id": "shb-054",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 54,
    "level": 74,
    "name": "蛇の水場",
    "unlock": ""
  },
  {
    "id": "shb-055",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 55,
    "level": 75,
    "name": "イキス・マヤエの森",
    "unlock": ""
  },
  {
    "id": "shb-056",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 56,
    "level": 75,
    "name": "護り手の里",
    "unlock": ""
  },
  {
    "id": "shb-057",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 57,
    "level": 75,
    "name": "明星に導かれ",
    "unlock": ""
  },
  {
    "id": "shb-058",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 58,
    "level": 75,
    "name": "よろずなる神の御殿",
    "unlock": ""
  },
  {
    "id": "shb-059",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 59,
    "level": 75,
    "name": "仕掛けと呪いと毒と",
    "unlock": ""
  },
  {
    "id": "shb-060",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 60,
    "level": 75,
    "name": "魔女の護ったもの",
    "unlock": ""
  },
  {
    "id": "shb-061",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 61,
    "level": 75,
    "name": "揺らめく灯火",
    "unlock": ""
  },
  {
    "id": "shb-062",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 62,
    "level": 75,
    "name": "キタンナ神影洞",
    "unlock": "Lv75ID"
  },
  {
    "id": "shb-063",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 63,
    "level": 75,
    "name": "穏やかな静けさ",
    "unlock": ""
  },
  {
    "id": "shb-064",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 64,
    "level": 76,
    "name": "彼方へと祈って",
    "unlock": ""
  },
  {
    "id": "shb-065",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 65,
    "level": 76,
    "name": "激動のレイクランド",
    "unlock": ""
  },
  {
    "id": "shb-066",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 66,
    "level": 76,
    "name": "地は冷たく、空は遠く",
    "unlock": ""
  },
  {
    "id": "shb-067",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 67,
    "level": 76,
    "name": "自分にできること",
    "unlock": ""
  },
  {
    "id": "shb-068",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 68,
    "level": 76,
    "name": "秘めた覚悟",
    "unlock": ""
  },
  {
    "id": "shb-069",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 69,
    "level": 76,
    "name": "賑わいの跡",
    "unlock": ""
  },
  {
    "id": "shb-070",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 70,
    "level": 76,
    "name": "トロッコ復古",
    "unlock": ""
  },
  {
    "id": "shb-071",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 71,
    "level": 76,
    "name": "トゥワインへ",
    "unlock": ""
  },
  {
    "id": "shb-072",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 72,
    "level": 76,
    "name": "枕木の上にて弾む",
    "unlock": ""
  },
  {
    "id": "shb-073",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 73,
    "level": 76,
    "name": "タロースは今",
    "unlock": ""
  },
  {
    "id": "shb-074",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 74,
    "level": 76,
    "name": "家族を負う背中",
    "unlock": ""
  },
  {
    "id": "shb-075",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 75,
    "level": 77,
    "name": "暗がりの運試し",
    "unlock": ""
  },
  {
    "id": "shb-076",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 76,
    "level": 77,
    "name": "どうか見つけて",
    "unlock": ""
  },
  {
    "id": "shb-077",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 77,
    "level": 77,
    "name": "生きるに足る理由",
    "unlock": ""
  },
  {
    "id": "shb-078",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 78,
    "level": 77,
    "name": "廃都ナバスアレン",
    "unlock": ""
  },
  {
    "id": "shb-079",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 79,
    "level": 77,
    "name": "光の巫女",
    "unlock": ""
  },
  {
    "id": "shb-080",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 80,
    "level": 77,
    "name": "私はここに眠る",
    "unlock": "Lv77ID"
  },
  {
    "id": "shb-081",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 81,
    "level": 77,
    "name": "君を救う痛み",
    "unlock": ""
  },
  {
    "id": "shb-082",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 82,
    "level": 77,
    "name": "コルシア島の決戦",
    "unlock": ""
  },
  {
    "id": "shb-083",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 83,
    "level": 77,
    "name": "膨らんだ嘘",
    "unlock": ""
  },
  {
    "id": "shb-084",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 84,
    "level": 77,
    "name": "失われた楽園の夢",
    "unlock": ""
  },
  {
    "id": "shb-085",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 85,
    "level": 78,
    "name": "ラダー大昇降機",
    "unlock": ""
  },
  {
    "id": "shb-086",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 86,
    "level": 78,
    "name": "高き場所より見る景色",
    "unlock": ""
  },
  {
    "id": "shb-087",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 87,
    "level": 78,
    "name": "クイックウェイを遡って",
    "unlock": ""
  },
  {
    "id": "shb-088",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 88,
    "level": 78,
    "name": "難題を穿つ理想",
    "unlock": ""
  },
  {
    "id": "shb-089",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 89,
    "level": 78,
    "name": "トルだせ大作戦！",
    "unlock": ""
  },
  {
    "id": "shb-090",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 90,
    "level": 78,
    "name": "採掘と破砕",
    "unlock": ""
  },
  {
    "id": "shb-091",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 91,
    "level": 78,
    "name": "ドヴェルグの煙突",
    "unlock": ""
  },
  {
    "id": "shb-092",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 92,
    "level": 78,
    "name": "萌芽のとき",
    "unlock": ""
  },
  {
    "id": "shb-093",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 93,
    "level": 78,
    "name": "これが最後の",
    "unlock": ""
  },
  {
    "id": "shb-094",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 94,
    "level": 78,
    "name": "目覚めたら",
    "unlock": ""
  },
  {
    "id": "shb-095",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 95,
    "level": 79,
    "name": "光りをもたらす者",
    "unlock": "Lv79ID ？？？討滅戦",
    "unlockRevealed": "Lv79ID イノセンス討滅戦"
  },
  {
    "id": "shb-096",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 96,
    "level": 79,
    "name": "舞台上で最も哀れな役者",
    "unlock": ""
  },
  {
    "id": "shb-097",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 97,
    "level": 79,
    "name": "最果てに並ぶ",
    "unlock": ""
  },
  {
    "id": "shb-098",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 98,
    "level": 79,
    "name": "消えることなき希望の唄",
    "unlock": ""
  },
  {
    "id": "shb-099",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 99,
    "level": 79,
    "name": "嵐多き海へ",
    "unlock": ""
  },
  {
    "id": "shb-100",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 100,
    "level": 79,
    "name": "海底で待つは",
    "unlock": ""
  },
  {
    "id": "shb-101",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 101,
    "level": 79,
    "name": "彼らの都",
    "unlock": ""
  },
  {
    "id": "shb-102",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 102,
    "level": 79,
    "name": "輝きは不滅なりて",
    "unlock": ""
  },
  {
    "id": "shb-103",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 103,
    "level": 80,
    "name": "明かりの灯りし地",
    "unlock": ""
  },
  {
    "id": "shb-104",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 104,
    "level": 80,
    "name": "ある世界の終末",
    "unlock": ""
  },
  {
    "id": "shb-105",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 105,
    "level": 80,
    "name": "その者の結末",
    "unlock": ""
  },
  {
    "id": "shb-106",
    "expansionId": "shadowbringers",
    "patch": "5.0",
    "patchTitle": "パッチ5.0：漆黒のヴィランズ",
    "order": 106,
    "level": 80,
    "name": "漆黒のヴィランズ",
    "unlock": "Lv80ID ？？？討滅戦",
    "unlockRevealed": "Lv80ID ハーデス討滅戦"
  },
  {
    "id": "shb-107",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 107,
    "level": 80,
    "name": "生命力の揺らぎ",
    "unlock": ""
  },
  {
    "id": "shb-108",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 108,
    "level": 80,
    "name": "宮殿に住まいし隠者",
    "unlock": "Lv80ID"
  },
  {
    "id": "shb-109",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 109,
    "level": 80,
    "name": "ベーグラグの見立て",
    "unlock": ""
  },
  {
    "id": "shb-110",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 110,
    "level": 80,
    "name": "大切なもの",
    "unlock": ""
  },
  {
    "id": "shb-111",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 111,
    "level": 80,
    "name": "ドゥリア夫人の要請",
    "unlock": ""
  },
  {
    "id": "shb-112",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 112,
    "level": 80,
    "name": "男を探せ",
    "unlock": ""
  },
  {
    "id": "shb-113",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 113,
    "level": 80,
    "name": "君の話をしてくれないか",
    "unlock": ""
  },
  {
    "id": "shb-114",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 114,
    "level": 80,
    "name": "タロースを確保せよ！",
    "unlock": ""
  },
  {
    "id": "shb-115",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 115,
    "level": 80,
    "name": "ユールモアの新たな誓い",
    "unlock": "お得意様「カイ・シル」"
  },
  {
    "id": "shb-116",
    "expansionId": "shadowbringers",
    "patch": "5.1",
    "patchTitle": "パッチ5.1：白き契約、黒き密約",
    "order": 116,
    "level": 80,
    "name": "白き契約、黒き密約",
    "unlock": ""
  },
  {
    "id": "shb-117",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 117,
    "level": 80,
    "name": "新たな脅威",
    "unlock": ""
  },
  {
    "id": "shb-118",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 118,
    "level": 80,
    "name": "ソウル・サイフォン",
    "unlock": ""
  },
  {
    "id": "shb-119",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 119,
    "level": 80,
    "name": "ライナの頼みごと",
    "unlock": ""
  },
  {
    "id": "shb-120",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 120,
    "level": 80,
    "name": "語られし真実",
    "unlock": ""
  },
  {
    "id": "shb-121",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 121,
    "level": 80,
    "name": "汝、英雄の眠り妨げるは",
    "unlock": ""
  },
  {
    "id": "shb-122",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 122,
    "level": 80,
    "name": "嗤うアルバート",
    "unlock": ""
  },
  {
    "id": "shb-123",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 123,
    "level": 80,
    "name": "フラウンダーの野望",
    "unlock": ""
  },
  {
    "id": "shb-124",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 124,
    "level": 80,
    "name": "ビスマルク、あるいはケンの島",
    "unlock": ""
  },
  {
    "id": "shb-125",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 125,
    "level": 80,
    "name": "深く潜れ",
    "unlock": "Lv80ID"
  },
  {
    "id": "shb-126",
    "expansionId": "shadowbringers",
    "patch": "5.2",
    "patchTitle": "パッチ5.2：追憶の凶星",
    "order": 126,
    "level": 80,
    "name": "追憶の凶星",
    "unlock": ""
  },
  {
    "id": "shb-127",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 127,
    "level": 80,
    "name": "光の戦士の物語",
    "unlock": ""
  },
  {
    "id": "shb-128",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 128,
    "level": 80,
    "name": "遠い憧れ",
    "unlock": ""
  },
  {
    "id": "shb-129",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 129,
    "level": 80,
    "name": "消えゆく鼓動",
    "unlock": ""
  },
  {
    "id": "shb-130",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 130,
    "level": 80,
    "name": "此方と彼方",
    "unlock": ""
  },
  {
    "id": "shb-131",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 131,
    "level": 80,
    "name": "色あせた記憶",
    "unlock": ""
  },
  {
    "id": "shb-132",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 132,
    "level": 80,
    "name": "黄道航行",
    "unlock": ""
  },
  {
    "id": "shb-133",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 133,
    "level": 80,
    "name": "稀なるつわもの",
    "unlock": "Lv80ID"
  },
  {
    "id": "shb-134",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 134,
    "level": 80,
    "name": "始まりと終わりの光",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "ウォーリア・オブ・ライト討滅戦"
  },
  {
    "id": "shb-135",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 135,
    "level": 80,
    "name": "そして幕は下りれども",
    "unlock": ""
  },
  {
    "id": "shb-136",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 136,
    "level": 80,
    "name": "冒険は続いていく",
    "unlock": ""
  },
  {
    "id": "shb-137",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 137,
    "level": 80,
    "name": "君を明日へと導くは",
    "unlock": ""
  },
  {
    "id": "shb-138",
    "expansionId": "shadowbringers",
    "patch": "5.3",
    "patchTitle": "パッチ5.3：クリスタルの残光",
    "order": 138,
    "level": 80,
    "name": "クリスタルの残光",
    "unlock": ""
  },
  {
    "id": "shb-139",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 139,
    "level": 80,
    "name": "アリゼーの志",
    "unlock": ""
  },
  {
    "id": "shb-140",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 140,
    "level": 80,
    "name": "アラグの研究者",
    "unlock": ""
  },
  {
    "id": "shb-141",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 141,
    "level": 80,
    "name": "ノアの仲間たち",
    "unlock": ""
  },
  {
    "id": "shb-142",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 142,
    "level": 80,
    "name": "想いよ届け",
    "unlock": ""
  },
  {
    "id": "shb-143",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 143,
    "level": 80,
    "name": "仲睦まじき師弟",
    "unlock": "Lv80ID"
  },
  {
    "id": "shb-144",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 144,
    "level": 80,
    "name": "提督の決意",
    "unlock": ""
  },
  {
    "id": "shb-145",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 145,
    "level": 80,
    "name": "首領代行シカルド",
    "unlock": ""
  },
  {
    "id": "shb-146",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 146,
    "level": 80,
    "name": "荒波を撃ち抜く弾丸",
    "unlock": ""
  },
  {
    "id": "shb-147",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 147,
    "level": 80,
    "name": "バイルブランドの船出",
    "unlock": ""
  },
  {
    "id": "shb-148",
    "expansionId": "shadowbringers",
    "patch": "5.4",
    "patchTitle": "パッチ5.4：もうひとつの未来",
    "order": 148,
    "level": 80,
    "name": "もうひとつの未来",
    "unlock": ""
  },
  {
    "id": "shb-149",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 149,
    "level": 80,
    "name": "決意の旅路へ",
    "unlock": ""
  },
  {
    "id": "shb-150",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 150,
    "level": 80,
    "name": "竜への追想",
    "unlock": ""
  },
  {
    "id": "shb-151",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 151,
    "level": 80,
    "name": "嘆きの咆哮",
    "unlock": ""
  },
  {
    "id": "shb-152",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 152,
    "level": 80,
    "name": "解き放ち、空へ",
    "unlock": ""
  },
  {
    "id": "shb-153",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 153,
    "level": 80,
    "name": "草原に燃ゆる",
    "unlock": "Lv80ID"
  },
  {
    "id": "shb-154",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 154,
    "level": 80,
    "name": "戦いと犠牲",
    "unlock": ""
  },
  {
    "id": "shb-155",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 155,
    "level": 80,
    "name": "エオルゼアの名の下に",
    "unlock": ""
  },
  {
    "id": "shb-156",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 156,
    "level": 80,
    "name": "知の集積者",
    "unlock": ""
  },
  {
    "id": "shb-157",
    "expansionId": "shadowbringers",
    "patch": "5.5",
    "patchTitle": "パッチ5.5：黎明の死闘",
    "order": 157,
    "level": 80,
    "name": "黎明の死闘",
    "unlock": ""
  },
  {
    "id": "ew-001",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 1,
    "level": 80,
    "name": "やがて流れは海へと注ぐ",
    "unlock": ""
  },
  {
    "id": "ew-002",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 2,
    "level": 80,
    "name": "オールド・シャーレアン",
    "unlock": ""
  },
  {
    "id": "ew-003",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 3,
    "level": 80,
    "name": "知の都に学ぶ",
    "unlock": ""
  },
  {
    "id": "ew-004",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 4,
    "level": 80,
    "name": "ひと息ついたら",
    "unlock": ""
  },
  {
    "id": "ew-005",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 5,
    "level": 80,
    "name": "謎多きラヴィリンソス",
    "unlock": ""
  },
  {
    "id": "ew-006",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 6,
    "level": 80,
    "name": "運ぶもの、運ばれるもの",
    "unlock": ""
  },
  {
    "id": "ew-007",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 7,
    "level": 80,
    "name": "上から下へ",
    "unlock": ""
  },
  {
    "id": "ew-008",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 8,
    "level": 80,
    "name": "ミディアルサーキット",
    "unlock": ""
  },
  {
    "id": "ew-009",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 9,
    "level": 80,
    "name": "使い魔とシャーレアン人",
    "unlock": ""
  },
  {
    "id": "ew-010",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 10,
    "level": 80,
    "name": "幽けき道標",
    "unlock": ""
  },
  {
    "id": "ew-011",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 11,
    "level": 80,
    "name": "真に賢き者",
    "unlock": ""
  },
  {
    "id": "ew-012",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 12,
    "level": 80,
    "name": "ぐらりサベネア旅情",
    "unlock": ""
  },
  {
    "id": "ew-013",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 13,
    "level": 80,
    "name": "微風の浜",
    "unlock": ""
  },
  {
    "id": "ew-014",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 14,
    "level": 80,
    "name": "とにかく魚を買ってくれ",
    "unlock": ""
  },
  {
    "id": "ew-015",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 15,
    "level": 80,
    "name": "神々が住まう館",
    "unlock": ""
  },
  {
    "id": "ew-016",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 16,
    "level": 80,
    "name": "デミールの遺烈郷",
    "unlock": ""
  },
  {
    "id": "ew-017",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 17,
    "level": 80,
    "name": "ラザハンに差す影",
    "unlock": ""
  },
  {
    "id": "ew-018",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 18,
    "level": 80,
    "name": "巨人石と少年",
    "unlock": ""
  },
  {
    "id": "ew-019",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 19,
    "level": 80,
    "name": "護魂の霊鱗",
    "unlock": ""
  },
  {
    "id": "ew-020",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 20,
    "level": 80,
    "name": "太守の判断",
    "unlock": ""
  },
  {
    "id": "ew-021",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 21,
    "level": 81,
    "name": "「暁」が征く",
    "unlock": "Lv81ID"
  },
  {
    "id": "ew-022",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 22,
    "level": 81,
    "name": "竜騎士は迷い、竜は語る",
    "unlock": ""
  },
  {
    "id": "ew-023",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 23,
    "level": 81,
    "name": "君が抱く歓びの色",
    "unlock": ""
  },
  {
    "id": "ew-024",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 24,
    "level": 82,
    "name": "シャーレアン魔法大学",
    "unlock": "シャーレアン魔法大学"
  },
  {
    "id": "ew-025",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 25,
    "level": 82,
    "name": "志ある者たち",
    "unlock": ""
  },
  {
    "id": "ew-026",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 26,
    "level": 82,
    "name": "イルサバード派遣団",
    "unlock": ""
  },
  {
    "id": "ew-027",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 27,
    "level": 82,
    "name": "霜雪を踏みしめて",
    "unlock": ""
  },
  {
    "id": "ew-028",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 28,
    "level": 82,
    "name": "エブラーナ氷原",
    "unlock": ""
  },
  {
    "id": "ew-029",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 29,
    "level": 82,
    "name": "帰らん、地平の彼方へ",
    "unlock": ""
  },
  {
    "id": "ew-030",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 30,
    "level": 82,
    "name": "高潔なガレアン",
    "unlock": ""
  },
  {
    "id": "ew-031",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 31,
    "level": 82,
    "name": "凍れる拒絶",
    "unlock": ""
  },
  {
    "id": "ew-032",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 32,
    "level": 82,
    "name": "廃線の先に",
    "unlock": ""
  },
  {
    "id": "ew-033",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 33,
    "level": 82,
    "name": "冷え切った灰色の駅",
    "unlock": ""
  },
  {
    "id": "ew-034",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 34,
    "level": 83,
    "name": "あたたかな日々は遠く",
    "unlock": ""
  },
  {
    "id": "ew-035",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 35,
    "level": 83,
    "name": "手を震わせて",
    "unlock": ""
  },
  {
    "id": "ew-036",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 36,
    "level": 83,
    "name": "かけがえのないもの",
    "unlock": ""
  },
  {
    "id": "ew-037",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 37,
    "level": 83,
    "name": "冬はまだ続けども",
    "unlock": ""
  },
  {
    "id": "ew-038",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 38,
    "level": 83,
    "name": "寒夜のこと",
    "unlock": ""
  },
  {
    "id": "ew-039",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 39,
    "level": 83,
    "name": "神の門",
    "unlock": "Lv83ID"
  },
  {
    "id": "ew-040",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 40,
    "level": 83,
    "name": "月という檻",
    "unlock": ""
  },
  {
    "id": "ew-041",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 41,
    "level": 83,
    "name": "泡沫は嘆きて",
    "unlock": ""
  },
  {
    "id": "ew-042",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 42,
    "level": 83,
    "name": "星を救った英雄",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "ゾディアーク討滅戦"
  },
  {
    "id": "ew-043",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 43,
    "level": 84,
    "name": "長き時の記録",
    "unlock": ""
  },
  {
    "id": "ew-044",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 44,
    "level": 84,
    "name": "月を繰る者たち",
    "unlock": ""
  },
  {
    "id": "ew-045",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 45,
    "level": 84,
    "name": "いろいろレポリット",
    "unlock": ""
  },
  {
    "id": "ew-046",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 46,
    "level": 84,
    "name": "好きも嫌いもありゃしない",
    "unlock": ""
  },
  {
    "id": "ew-047",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 47,
    "level": 84,
    "name": "異文化最先端",
    "unlock": ""
  },
  {
    "id": "ew-048",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 48,
    "level": 84,
    "name": "あなたと散歩を",
    "unlock": ""
  },
  {
    "id": "ew-049",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 49,
    "level": 84,
    "name": "薄情なヒト",
    "unlock": ""
  },
  {
    "id": "ew-050",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 50,
    "level": 84,
    "name": "想い想われ、すれ違い",
    "unlock": ""
  },
  {
    "id": "ew-051",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 51,
    "level": 84,
    "name": "青き星の君たちへ",
    "unlock": ""
  },
  {
    "id": "ew-052",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 52,
    "level": 84,
    "name": "アーテリスの明日",
    "unlock": ""
  },
  {
    "id": "ew-053",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 53,
    "level": 85,
    "name": "燃える空",
    "unlock": "Lv85ID"
  },
  {
    "id": "ew-054",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 54,
    "level": 85,
    "name": "偽神獣の真相",
    "unlock": ""
  },
  {
    "id": "ew-055",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 55,
    "level": 85,
    "name": "災厄の渦中で",
    "unlock": ""
  },
  {
    "id": "ew-056",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 56,
    "level": 85,
    "name": "絶望は貪り喰らう",
    "unlock": ""
  },
  {
    "id": "ew-057",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 57,
    "level": 85,
    "name": "生きていてほしいだけ",
    "unlock": ""
  },
  {
    "id": "ew-058",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 58,
    "level": 85,
    "name": "焼けた道と傍らの死",
    "unlock": ""
  },
  {
    "id": "ew-059",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 59,
    "level": 85,
    "name": "君を護る者",
    "unlock": ""
  },
  {
    "id": "ew-060",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 60,
    "level": 85,
    "name": "ちっぽけな日常",
    "unlock": ""
  },
  {
    "id": "ew-061",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 61,
    "level": 85,
    "name": "暗闇を彩りながら",
    "unlock": ""
  },
  {
    "id": "ew-062",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 62,
    "level": 85,
    "name": "この世界の終末",
    "unlock": "ロールクエスト5種"
  },
  {
    "id": "ew-063",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 63,
    "level": 86,
    "name": "闇の戦士の再訪",
    "unlock": ""
  },
  {
    "id": "ew-064",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 64,
    "level": 86,
    "name": "指し示されたエルピス",
    "unlock": ""
  },
  {
    "id": "ew-065",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 65,
    "level": 86,
    "name": "ペタルダは翻る",
    "unlock": ""
  },
  {
    "id": "ew-066",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 66,
    "level": 86,
    "name": "アナグノリシス天測園",
    "unlock": ""
  },
  {
    "id": "ew-067",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 67,
    "level": 86,
    "name": "深くにある想い",
    "unlock": ""
  },
  {
    "id": "ew-068",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 68,
    "level": 86,
    "name": "定義は生命を分かつ",
    "unlock": ""
  },
  {
    "id": "ew-069",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 69,
    "level": 86,
    "name": "最良の貢献",
    "unlock": ""
  },
  {
    "id": "ew-070",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 70,
    "level": 86,
    "name": "炎狼リュカオン",
    "unlock": ""
  },
  {
    "id": "ew-071",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 71,
    "level": 86,
    "name": "伝えたい気持ち",
    "unlock": ""
  },
  {
    "id": "ew-072",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 72,
    "level": 86,
    "name": "結論と責任",
    "unlock": ""
  },
  {
    "id": "ew-073",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 73,
    "level": 87,
    "name": "巡り合う旅人たち",
    "unlock": ""
  },
  {
    "id": "ew-074",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 74,
    "level": 87,
    "name": "未だ訪れぬ過去",
    "unlock": ""
  },
  {
    "id": "ew-075",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 75,
    "level": 87,
    "name": "掛けられた問い",
    "unlock": ""
  },
  {
    "id": "ew-076",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 76,
    "level": 87,
    "name": "前代アゼムの手ほどき",
    "unlock": ""
  },
  {
    "id": "ew-077",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 77,
    "level": 87,
    "name": "いつの日か、君に花を",
    "unlock": ""
  },
  {
    "id": "ew-078",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 78,
    "level": 87,
    "name": "エウロスの冷笑",
    "unlock": ""
  },
  {
    "id": "ew-079",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 79,
    "level": 87,
    "name": "音なき言葉",
    "unlock": ""
  },
  {
    "id": "ew-080",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 80,
    "level": 87,
    "name": "声を追い、彷徨っては躓く",
    "unlock": ""
  },
  {
    "id": "ew-081",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 81,
    "level": 87,
    "name": "幸せを運ぶ鳥",
    "unlock": "Lv87ID"
  },
  {
    "id": "ew-082",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 82,
    "level": 87,
    "name": "生まれ死んで答を得る",
    "unlock": ""
  },
  {
    "id": "ew-083",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 83,
    "level": 88,
    "name": "拡がる終末",
    "unlock": ""
  },
  {
    "id": "ew-084",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 84,
    "level": 88,
    "name": "きっかけと提案",
    "unlock": ""
  },
  {
    "id": "ew-085",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 85,
    "level": 88,
    "name": "入口前に僕らは集った",
    "unlock": ""
  },
  {
    "id": "ew-086",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 86,
    "level": 88,
    "name": "大撤収に臨む人々",
    "unlock": ""
  },
  {
    "id": "ew-087",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 87,
    "level": 88,
    "name": "不安定なこの宇宙で",
    "unlock": ""
  },
  {
    "id": "ew-088",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 88,
    "level": 88,
    "name": "パーフェクトキャロット",
    "unlock": ""
  },
  {
    "id": "ew-089",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 89,
    "level": 88,
    "name": "結び繋ぎて",
    "unlock": ""
  },
  {
    "id": "ew-090",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 90,
    "level": 88,
    "name": "右往左往そして･･････",
    "unlock": ""
  },
  {
    "id": "ew-091",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 91,
    "level": 88,
    "name": "エクスアダマント",
    "unlock": ""
  },
  {
    "id": "ew-092",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 92,
    "level": 88,
    "name": "刻んだ足跡",
    "unlock": ""
  },
  {
    "id": "ew-093",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 93,
    "level": 89,
    "name": "すべての子らよ",
    "unlock": "Lv89ID ？？？討滅戦",
    "unlockRevealed": "Lv89ID ハイデリン討滅戦"
  },
  {
    "id": "ew-094",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 94,
    "level": 89,
    "name": "流星と陽の軌跡",
    "unlock": ""
  },
  {
    "id": "ew-095",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 95,
    "level": 89,
    "name": "最後の休息",
    "unlock": ""
  },
  {
    "id": "ew-096",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 96,
    "level": 89,
    "name": "天の彼方へ",
    "unlock": ""
  },
  {
    "id": "ew-097",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 97,
    "level": 89,
    "name": "■と敗北■侵さ■■星",
    "unlock": ""
  },
  {
    "id": "ew-098",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 98,
    "level": 89,
    "name": "あらゆる■は淀み腐って",
    "unlock": ""
  },
  {
    "id": "ew-099",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 99,
    "level": 89,
    "name": "尊厳と平和",
    "unlock": ""
  },
  {
    "id": "ew-100",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 100,
    "level": 89,
    "name": "●の限界●●明し●星",
    "unlock": ""
  },
  {
    "id": "ew-101",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 101,
    "level": 89,
    "name": "●●を捨てて久しく",
    "unlock": ""
  },
  {
    "id": "ew-102",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 102,
    "level": 89,
    "name": "文明の発展",
    "unlock": ""
  },
  {
    "id": "ew-103",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 103,
    "level": 90,
    "name": "戦争＊＊＊を＊＊た星",
    "unlock": ""
  },
  {
    "id": "ew-104",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 104,
    "level": 90,
    "name": "見つからない＊＊",
    "unlock": ""
  },
  {
    "id": "ew-105",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 105,
    "level": 90,
    "name": "ハロー・ワールド",
    "unlock": ""
  },
  {
    "id": "ew-106",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 106,
    "level": 90,
    "name": "前へ進め",
    "unlock": ""
  },
  {
    "id": "ew-107",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 107,
    "level": 90,
    "name": "君は決して",
    "unlock": ""
  },
  {
    "id": "ew-108",
    "expansionId": "endwalker",
    "patch": "6.0",
    "patchTitle": "パッチ6.0：暁月のフィナーレ",
    "order": 108,
    "level": 90,
    "name": "暁月のフィナーレ",
    "unlock": "Lv90ID 終焉の戦い お得意様「アメリアンス」"
  },
  {
    "id": "ew-109",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 109,
    "level": 90,
    "name": "新たなる冒険",
    "unlock": "愛用の見聞録"
  },
  {
    "id": "ew-110",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 110,
    "level": 90,
    "name": "豊穣海に眠る神秘",
    "unlock": ""
  },
  {
    "id": "ew-111",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 111,
    "level": 90,
    "name": "旅の仲間を求めて",
    "unlock": ""
  },
  {
    "id": "ew-112",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 112,
    "level": 90,
    "name": "アルザダール海底遺跡群",
    "unlock": "Lv90ID"
  },
  {
    "id": "ew-113",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 113,
    "level": 90,
    "name": "姉と弟",
    "unlock": "暁月アライアンスレイド"
  },
  {
    "id": "ew-114",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 114,
    "level": 90,
    "name": "サベネア島の今",
    "unlock": ""
  },
  {
    "id": "ew-115",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 115,
    "level": 90,
    "name": "世界を飛び越える術",
    "unlock": ""
  },
  {
    "id": "ew-116",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 116,
    "level": 90,
    "name": "禁忌の扉",
    "unlock": ""
  },
  {
    "id": "ew-117",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 117,
    "level": 90,
    "name": "ヤ・シュトラの実験",
    "unlock": ""
  },
  {
    "id": "ew-118",
    "expansionId": "endwalker",
    "patch": "6.1",
    "patchTitle": "パッチ6.1：新たなる冒険",
    "order": 118,
    "level": 90,
    "name": "ヴリトラの覚悟",
    "unlock": ""
  },
  {
    "id": "ew-119",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 119,
    "level": 90,
    "name": "翼を追って",
    "unlock": "Lv90ID"
  },
  {
    "id": "ew-120",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 120,
    "level": 90,
    "name": "闇の残滓",
    "unlock": ""
  },
  {
    "id": "ew-121",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 121,
    "level": 90,
    "name": "失われた力",
    "unlock": ""
  },
  {
    "id": "ew-122",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 122,
    "level": 90,
    "name": "誰かの憧憬",
    "unlock": ""
  },
  {
    "id": "ew-123",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 123,
    "level": 90,
    "name": "逃避の果て",
    "unlock": ""
  },
  {
    "id": "ew-124",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 124,
    "level": 90,
    "name": "風の領域",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "バルバリシア討滅戦"
  },
  {
    "id": "ew-125",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 125,
    "level": 90,
    "name": "ヴォイドからの帰還",
    "unlock": ""
  },
  {
    "id": "ew-126",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 126,
    "level": 90,
    "name": "光ある世界",
    "unlock": ""
  },
  {
    "id": "ew-127",
    "expansionId": "endwalker",
    "patch": "6.2",
    "patchTitle": "パッチ6.2：禁断の記憶",
    "order": 127,
    "level": 90,
    "name": "禁断の記憶",
    "unlock": ""
  },
  {
    "id": "ew-128",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 128,
    "level": 90,
    "name": "今再び、ヴォイドへ",
    "unlock": ""
  },
  {
    "id": "ew-129",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 129,
    "level": 90,
    "name": "北での再会",
    "unlock": ""
  },
  {
    "id": "ew-130",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 130,
    "level": 90,
    "name": "あたたかい家",
    "unlock": ""
  },
  {
    "id": "ew-131",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 131,
    "level": 90,
    "name": "パンひとつと引き換えに",
    "unlock": ""
  },
  {
    "id": "ew-132",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 132,
    "level": 90,
    "name": "気配の正体",
    "unlock": "Lv90ID"
  },
  {
    "id": "ew-133",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 133,
    "level": 90,
    "name": "ヴリトラの想い",
    "unlock": ""
  },
  {
    "id": "ew-134",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 134,
    "level": 90,
    "name": "阻む光",
    "unlock": ""
  },
  {
    "id": "ew-135",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 135,
    "level": 90,
    "name": "ゴルベーザの思惑",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "ルビカンテ討滅戦"
  },
  {
    "id": "ew-136",
    "expansionId": "endwalker",
    "patch": "6.3",
    "patchTitle": "パッチ6.3：天の祝祭、地の鳴動",
    "order": 136,
    "level": 90,
    "name": "天の祝祭、地の鳴動",
    "unlock": ""
  },
  {
    "id": "ew-137",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 137,
    "level": 90,
    "name": "ラザハンで腹ごしらえ",
    "unlock": ""
  },
  {
    "id": "ew-138",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 138,
    "level": 90,
    "name": "冥き門を開くには",
    "unlock": "Lv90ID"
  },
  {
    "id": "ew-139",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 139,
    "level": 90,
    "name": "エーテル供給計画",
    "unlock": ""
  },
  {
    "id": "ew-140",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 140,
    "level": 90,
    "name": "ガレマルドの今",
    "unlock": ""
  },
  {
    "id": "ew-141",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 141,
    "level": 90,
    "name": "歩み寄る先に",
    "unlock": ""
  },
  {
    "id": "ew-142",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 142,
    "level": 90,
    "name": "月の「剣」",
    "unlock": ""
  },
  {
    "id": "ew-143",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 143,
    "level": 90,
    "name": "ヴォイドの月",
    "unlock": ""
  },
  {
    "id": "ew-144",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 144,
    "level": 90,
    "name": "落ちゆくもの",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "ゴルベーザ討滅戦"
  },
  {
    "id": "ew-145",
    "expansionId": "endwalker",
    "patch": "6.4",
    "patchTitle": "パッチ6.4：玉座の咎人",
    "order": 145,
    "level": 90,
    "name": "玉座の咎人",
    "unlock": ""
  },
  {
    "id": "ew-146",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 146,
    "level": 90,
    "name": "闇を掃う光",
    "unlock": ""
  },
  {
    "id": "ew-147",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 147,
    "level": 90,
    "name": "英雄は奔走する",
    "unlock": ""
  },
  {
    "id": "ew-148",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 148,
    "level": 90,
    "name": "運命への反逆者",
    "unlock": ""
  },
  {
    "id": "ew-149",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 149,
    "level": 90,
    "name": "想い、次元を超えて",
    "unlock": ""
  },
  {
    "id": "ew-150",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 150,
    "level": 90,
    "name": "ヴォイドの英雄",
    "unlock": "Lv90ID ？？？討滅戦",
    "unlockRevealed": "Lv90ID ゼロムス討滅戦"
  },
  {
    "id": "ew-151",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 151,
    "level": 90,
    "name": "月竜の帰還",
    "unlock": ""
  },
  {
    "id": "ew-152",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 152,
    "level": 90,
    "name": "光明の起点",
    "unlock": ""
  },
  {
    "id": "ew-153",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 153,
    "level": 90,
    "name": "冒険の兆しは突然に",
    "unlock": ""
  },
  {
    "id": "ew-154",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 154,
    "level": 90,
    "name": "その瞳が見据えるもの",
    "unlock": ""
  },
  {
    "id": "ew-155",
    "expansionId": "endwalker",
    "patch": "6.5",
    "patchTitle": "パッチ6.5：光明の起点",
    "order": 155,
    "level": 90,
    "name": "明日への一歩",
    "unlock": ""
  },
  {
    "id": "dt-001",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 1,
    "level": 90,
    "name": "未知なる冒険へ",
    "unlock": ""
  },
  {
    "id": "dt-002",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 2,
    "level": 90,
    "name": "トライヨラ連王国",
    "unlock": ""
  },
  {
    "id": "dt-003",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 3,
    "level": 90,
    "name": "王都遊覧",
    "unlock": ""
  },
  {
    "id": "dt-004",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 4,
    "level": 90,
    "name": "王が歩んだ旅路",
    "unlock": ""
  },
  {
    "id": "dt-005",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 5,
    "level": 90,
    "name": "継承の儀",
    "unlock": ""
  },
  {
    "id": "dt-006",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 6,
    "level": 90,
    "name": "オルコ・パチャ",
    "unlock": ""
  },
  {
    "id": "dt-007",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 7,
    "level": 90,
    "name": "行商の民、ペルペル族",
    "unlock": ""
  },
  {
    "id": "dt-008",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 8,
    "level": 90,
    "name": "金の試練",
    "unlock": ""
  },
  {
    "id": "dt-009",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 9,
    "level": 90,
    "name": "マーブルの夢",
    "unlock": ""
  },
  {
    "id": "dt-010",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 10,
    "level": 90,
    "name": "最高の取引",
    "unlock": ""
  },
  {
    "id": "dt-011",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 11,
    "level": 90,
    "name": "ウクラマトとアルパカ",
    "unlock": ""
  },
  {
    "id": "dt-012",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 12,
    "level": 90,
    "name": "ペルペル族を知る",
    "unlock": ""
  },
  {
    "id": "dt-013",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 13,
    "level": 90,
    "name": "コザマル・カ",
    "unlock": ""
  },
  {
    "id": "dt-014",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 14,
    "level": 90,
    "name": "祭祀の民、ハヌハヌ族",
    "unlock": ""
  },
  {
    "id": "dt-015",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 15,
    "level": 90,
    "name": "葦の試練",
    "unlock": ""
  },
  {
    "id": "dt-016",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 16,
    "level": 90,
    "name": "船大工のウケブ",
    "unlock": ""
  },
  {
    "id": "dt-017",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 17,
    "level": 90,
    "name": "イヒーハナ祭",
    "unlock": ""
  },
  {
    "id": "dt-018",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 18,
    "level": 90,
    "name": "ハヌハヌ族を知る",
    "unlock": ""
  },
  {
    "id": "dt-019",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 19,
    "level": 91,
    "name": "本当の自分",
    "unlock": ""
  },
  {
    "id": "dt-020",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 20,
    "level": 91,
    "name": "みんなのために",
    "unlock": "Lv91ID"
  },
  {
    "id": "dt-021",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 21,
    "level": 92,
    "name": "補集の民、モブリン族",
    "unlock": ""
  },
  {
    "id": "dt-022",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 22,
    "level": 92,
    "name": "壺匠の世話人",
    "unlock": ""
  },
  {
    "id": "dt-023",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 23,
    "level": 92,
    "name": "壺の試練",
    "unlock": "ワチュメキメキ万貨街取引"
  },
  {
    "id": "dt-024",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 24,
    "level": 92,
    "name": "王として、父として",
    "unlock": ""
  },
  {
    "id": "dt-025",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 25,
    "level": 92,
    "name": "望んだ平和の形",
    "unlock": ""
  },
  {
    "id": "dt-026",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 26,
    "level": 92,
    "name": "消えた王女",
    "unlock": ""
  },
  {
    "id": "dt-027",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 27,
    "level": 92,
    "name": "兄として",
    "unlock": ""
  },
  {
    "id": "dt-028",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 28,
    "level": 92,
    "name": "エレンヴィルとプヌティー",
    "unlock": ""
  },
  {
    "id": "dt-029",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 29,
    "level": 92,
    "name": "ウクラマトを救え",
    "unlock": ""
  },
  {
    "id": "dt-030",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 30,
    "level": 93,
    "name": "記憶の民、ヨカフイ族",
    "unlock": ""
  },
  {
    "id": "dt-031",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 31,
    "level": 93,
    "name": "墓の試練",
    "unlock": ""
  },
  {
    "id": "dt-032",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 32,
    "level": 93,
    "name": "祭司長グーフールー",
    "unlock": "Lv93ID"
  },
  {
    "id": "dt-033",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 33,
    "level": 93,
    "name": "騒乱の残響",
    "unlock": ""
  },
  {
    "id": "dt-034",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 34,
    "level": 93,
    "name": "追跡！エーテルシーカー",
    "unlock": ""
  },
  {
    "id": "dt-035",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 35,
    "level": 93,
    "name": "最強のトラルヴィドラール",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "ヴァリガルマンダ討滅戦"
  },
  {
    "id": "dt-036",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 36,
    "level": 93,
    "name": "封の試練",
    "unlock": ""
  },
  {
    "id": "dt-037",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 37,
    "level": 93,
    "name": "ウクラマトの平和",
    "unlock": ""
  },
  {
    "id": "dt-038",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 38,
    "level": 94,
    "name": "ヤクテル樹海に翔べ！",
    "unlock": ""
  },
  {
    "id": "dt-039",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 39,
    "level": 94,
    "name": "森の狩人、シュバラール族",
    "unlock": ""
  },
  {
    "id": "dt-040",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 40,
    "level": 94,
    "name": "無知ゆえに争い、知りて絆を結ぶ",
    "unlock": ""
  },
  {
    "id": "dt-041",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 41,
    "level": 94,
    "name": "食の試練",
    "unlock": ""
  },
  {
    "id": "dt-042",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 42,
    "level": 94,
    "name": "ふたりの父",
    "unlock": ""
  },
  {
    "id": "dt-043",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 43,
    "level": 94,
    "name": "笑顔を護るための戦い",
    "unlock": ""
  },
  {
    "id": "dt-044",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 44,
    "level": 94,
    "name": "ティーンベク洞道を抜けて",
    "unlock": ""
  },
  {
    "id": "dt-045",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 45,
    "level": 94,
    "name": "樹海の民、マムージャ族",
    "unlock": ""
  },
  {
    "id": "dt-046",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 46,
    "level": 94,
    "name": "双血の教え",
    "unlock": ""
  },
  {
    "id": "dt-047",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 47,
    "level": 94,
    "name": "託された絆",
    "unlock": ""
  },
  {
    "id": "dt-048",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 48,
    "level": 95,
    "name": "星の欠片を集めて",
    "unlock": ""
  },
  {
    "id": "dt-049",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 49,
    "level": 95,
    "name": "友の試練",
    "unlock": ""
  },
  {
    "id": "dt-050",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 50,
    "level": 95,
    "name": "黄金郷に至る路",
    "unlock": "Lv95ID"
  },
  {
    "id": "dt-051",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 51,
    "level": 95,
    "name": "新たなる夜明け",
    "unlock": ""
  },
  {
    "id": "dt-052",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 52,
    "level": 95,
    "name": "すべての路は希望とともに",
    "unlock": ""
  },
  {
    "id": "dt-053",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 53,
    "level": 95,
    "name": "サカ・トラルへ",
    "unlock": ""
  },
  {
    "id": "dt-054",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 54,
    "level": 95,
    "name": "ロネークの背に揺られて",
    "unlock": ""
  },
  {
    "id": "dt-055",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 55,
    "level": 95,
    "name": "腕輪を取り戻せ！",
    "unlock": ""
  },
  {
    "id": "dt-056",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 56,
    "level": 95,
    "name": "エヘヘケヤー作戦",
    "unlock": ""
  },
  {
    "id": "dt-057",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 57,
    "level": 95,
    "name": "荒野の掟",
    "unlock": ""
  },
  {
    "id": "dt-058",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 58,
    "level": 95,
    "name": "サカ・トラル・レールロード",
    "unlock": ""
  },
  {
    "id": "dt-059",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 59,
    "level": 96,
    "name": "自然に導かれし人々",
    "unlock": ""
  },
  {
    "id": "dt-060",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 60,
    "level": 96,
    "name": "大地が鳴いた日",
    "unlock": ""
  },
  {
    "id": "dt-061",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 61,
    "level": 96,
    "name": "血の涙を拭って",
    "unlock": ""
  },
  {
    "id": "dt-062",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 62,
    "level": 96,
    "name": "頼れる仲間と共に",
    "unlock": ""
  },
  {
    "id": "dt-063",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 63,
    "level": 96,
    "name": "心をひとつに",
    "unlock": ""
  },
  {
    "id": "dt-064",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 64,
    "level": 96,
    "name": "荒野に落ちる影",
    "unlock": ""
  },
  {
    "id": "dt-065",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 65,
    "level": 96,
    "name": "路を拓くために",
    "unlock": ""
  },
  {
    "id": "dt-066",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 66,
    "level": 96,
    "name": "トライヨラが好きだから",
    "unlock": ""
  },
  {
    "id": "dt-067",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 67,
    "level": 97,
    "name": "ドーンブレイザー",
    "unlock": "Lv97ID"
  },
  {
    "id": "dt-068",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 68,
    "level": 97,
    "name": "雷雲に覆われた地",
    "unlock": ""
  },
  {
    "id": "dt-069",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 69,
    "level": 97,
    "name": "理王スフェーン",
    "unlock": ""
  },
  {
    "id": "dt-070",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 70,
    "level": 97,
    "name": "人を知り、国を知る",
    "unlock": ""
  },
  {
    "id": "dt-071",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 71,
    "level": 97,
    "name": "雲の上へ",
    "unlock": ""
  },
  {
    "id": "dt-072",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 72,
    "level": 97,
    "name": "魂を扱う者たち",
    "unlock": ""
  },
  {
    "id": "dt-073",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 73,
    "level": 97,
    "name": "手を取り合うという路",
    "unlock": ""
  },
  {
    "id": "dt-074",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 74,
    "level": 97,
    "name": "ソリューション・ナイン",
    "unlock": ""
  },
  {
    "id": "dt-075",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 75,
    "level": 97,
    "name": "理王のガイドツアー",
    "unlock": ""
  },
  {
    "id": "dt-076",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 76,
    "level": 98,
    "name": "護るべき家族たち",
    "unlock": ""
  },
  {
    "id": "dt-077",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 77,
    "level": 98,
    "name": "青いフビゴ族",
    "unlock": ""
  },
  {
    "id": "dt-078",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 78,
    "level": 98,
    "name": "エナジードリンクでガウガウ元気に",
    "unlock": ""
  },
  {
    "id": "dt-079",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 79,
    "level": 98,
    "name": "小さな君を探して",
    "unlock": ""
  },
  {
    "id": "dt-080",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 80,
    "level": 98,
    "name": "水没した街",
    "unlock": ""
  },
  {
    "id": "dt-081",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 81,
    "level": 98,
    "name": "古を知る騎士",
    "unlock": ""
  },
  {
    "id": "dt-082",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 82,
    "level": 98,
    "name": "路を違えたのは",
    "unlock": ""
  },
  {
    "id": "dt-083",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 83,
    "level": 98,
    "name": "護る者、壊す者",
    "unlock": ""
  },
  {
    "id": "dt-084",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 84,
    "level": 99,
    "name": "痛みに手を重ねて",
    "unlock": ""
  },
  {
    "id": "dt-085",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 85,
    "level": 99,
    "name": "エバーキープ最上層へ",
    "unlock": ""
  },
  {
    "id": "dt-086",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 86,
    "level": 99,
    "name": "奇跡の子",
    "unlock": "Lv99ID ？？？討滅戦",
    "unlockRevealed": "Lv99ID ゾラージャ討滅戦"
  },
  {
    "id": "dt-087",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 87,
    "level": 99,
    "name": "新たな家族を迎えて",
    "unlock": ""
  },
  {
    "id": "dt-088",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 88,
    "level": 99,
    "name": "彼女を追うために",
    "unlock": "AF装備"
  },
  {
    "id": "dt-089",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 89,
    "level": 99,
    "name": "黄金の扉の先へ",
    "unlock": ""
  },
  {
    "id": "dt-090",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 90,
    "level": 99,
    "name": "永久に生きる者たち",
    "unlock": ""
  },
  {
    "id": "dt-091",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 91,
    "level": 99,
    "name": "優しくて残酷な世界",
    "unlock": ""
  },
  {
    "id": "dt-092",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 92,
    "level": 99,
    "name": "希望のテーマパーク",
    "unlock": ""
  },
  {
    "id": "dt-093",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 93,
    "level": 99,
    "name": "アレクサンドリアの王国騎士",
    "unlock": ""
  },
  {
    "id": "dt-094",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 94,
    "level": 100,
    "name": "ヴォルケーノアサイラム",
    "unlock": ""
  },
  {
    "id": "dt-095",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 95,
    "level": 100,
    "name": "味がしなくたって、あなたがいれば",
    "unlock": ""
  },
  {
    "id": "dt-096",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 96,
    "level": 100,
    "name": "三つ葉の耳飾り",
    "unlock": ""
  },
  {
    "id": "dt-097",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 97,
    "level": 100,
    "name": "探求者たちの庭",
    "unlock": ""
  },
  {
    "id": "dt-098",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 98,
    "level": 100,
    "name": "未知を追い求めて",
    "unlock": ""
  },
  {
    "id": "dt-099",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 99,
    "level": 100,
    "name": "終わらない旅路を",
    "unlock": ""
  },
  {
    "id": "dt-100",
    "expansionId": "dawntrail",
    "patch": "7.0",
    "patchTitle": "パッチ7.0：黄金のレガシー",
    "order": 100,
    "level": 100,
    "name": "黄金のレガシー",
    "unlock": "Lv100ID ？？？討滅戦",
    "unlockRevealed": "Lv100ID エターナルクイーン討滅戦"
  },
  {
    "id": "dt-101",
    "expansionId": "dawntrail",
    "patch": "7.1",
    "patchTitle": "パッチ7.1：未知との邂逅",
    "order": 101,
    "level": 100,
    "name": "アレクサンドリアからの報せ",
    "unlock": ""
  },
  {
    "id": "dt-102",
    "expansionId": "dawntrail",
    "patch": "7.1",
    "patchTitle": "パッチ7.1：未知との邂逅",
    "order": 102,
    "level": 100,
    "name": "惑う人々",
    "unlock": ""
  },
  {
    "id": "dt-103",
    "expansionId": "dawntrail",
    "patch": "7.1",
    "patchTitle": "パッチ7.1：未知との邂逅",
    "order": 103,
    "level": 100,
    "name": "グルージャの冒険",
    "unlock": "lv100ID"
  },
  {
    "id": "dt-104",
    "expansionId": "dawntrail",
    "patch": "7.1",
    "patchTitle": "パッチ7.1：未知との邂逅",
    "order": 104,
    "level": 100,
    "name": "放棄された施設にて",
    "unlock": ""
  },
  {
    "id": "dt-105",
    "expansionId": "dawntrail",
    "patch": "7.1",
    "patchTitle": "パッチ7.1：未知との邂逅",
    "order": 105,
    "level": 100,
    "name": "ヘイゾを知る",
    "unlock": ""
  },
  {
    "id": "dt-106",
    "expansionId": "dawntrail",
    "patch": "7.1",
    "patchTitle": "パッチ7.1：未知との邂逅",
    "order": 106,
    "level": 100,
    "name": "王の家族",
    "unlock": ""
  },
  {
    "id": "dt-107",
    "expansionId": "dawntrail",
    "patch": "7.1",
    "patchTitle": "パッチ7.1：未知との邂逅",
    "order": 107,
    "level": 100,
    "name": "未知との邂逅",
    "unlock": ""
  },
  {
    "id": "dt-108",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 108,
    "level": 100,
    "name": "過去より届いた輝き",
    "unlock": ""
  },
  {
    "id": "dt-109",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 109,
    "level": 100,
    "name": "遠ざかる思い出",
    "unlock": ""
  },
  {
    "id": "dt-110",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 110,
    "level": 100,
    "name": "今ここに在る意味",
    "unlock": ""
  },
  {
    "id": "dt-111",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 111,
    "level": 100,
    "name": "砕かれた輝石",
    "unlock": ""
  },
  {
    "id": "dt-112",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 112,
    "level": 100,
    "name": "作戦会議",
    "unlock": ""
  },
  {
    "id": "dt-113",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 113,
    "level": 100,
    "name": "決行",
    "unlock": "lv100ID ？？？討滅戦",
    "unlockRevealed": "Lv100ID ゼレニア討滅戦"
  },
  {
    "id": "dt-114",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 114,
    "level": 100,
    "name": "ふたりが繋ぐ軌跡",
    "unlock": ""
  },
  {
    "id": "dt-115",
    "expansionId": "dawntrail",
    "patch": "7.2",
    "patchTitle": "パッチ7.2：永久の探求者",
    "order": 115,
    "level": 100,
    "name": "永久の探究者",
    "unlock": ""
  },
  {
    "id": "dt-116",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 116,
    "level": 100,
    "name": "闇夜の誘い",
    "unlock": ""
  },
  {
    "id": "dt-117",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 117,
    "level": 100,
    "name": "未来の選択肢",
    "unlock": ""
  },
  {
    "id": "dt-118",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 118,
    "level": 100,
    "name": "君と僕の記憶",
    "unlock": ""
  },
  {
    "id": "dt-119",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 119,
    "level": 100,
    "name": "心を這うもの",
    "unlock": ""
  },
  {
    "id": "dt-120",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 120,
    "level": 100,
    "name": "保存する者たち",
    "unlock": ""
  },
  {
    "id": "dt-121",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 121,
    "level": 100,
    "name": "進化の方程式",
    "unlock": ""
  },
  {
    "id": "dt-122",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 122,
    "level": 100,
    "name": "この国で生きるために",
    "unlock": ""
  },
  {
    "id": "dt-123",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 123,
    "level": 100,
    "name": "約束のとき",
    "unlock": "LV100ID ？？？討滅戦",
    "unlockRevealed": "Lv100ID 永遠の闇討滅戦"
  },
  {
    "id": "dt-124",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 124,
    "level": 100,
    "name": "ふたりの剣",
    "unlock": ""
  },
  {
    "id": "dt-125",
    "expansionId": "dawntrail",
    "patch": "7.3",
    "patchTitle": "パッチ7.3：明日への道標",
    "order": 125,
    "level": 100,
    "name": "明日への道標",
    "unlock": ""
  },
  {
    "id": "dt-126",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 126,
    "level": 100,
    "name": "羅針盤が示す先へ",
    "unlock": ""
  },
  {
    "id": "dt-127",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 127,
    "level": 100,
    "name": "黒雲を突き抜けて",
    "unlock": ""
  },
  {
    "id": "dt-128",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 128,
    "level": 100,
    "name": "霧の大陸",
    "unlock": "LV100ID"
  },
  {
    "id": "dt-129",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 129,
    "level": 100,
    "name": "トレノの暮らし",
    "unlock": ""
  },
  {
    "id": "dt-130",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 130,
    "level": 100,
    "name": "ルムルとエヤネ",
    "unlock": ""
  },
  {
    "id": "dt-131",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 131,
    "level": 100,
    "name": "大地に根づく花のように",
    "unlock": ""
  },
  {
    "id": "dt-132",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 132,
    "level": 100,
    "name": "苦難の中にあろうとも",
    "unlock": ""
  },
  {
    "id": "dt-133",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 133,
    "level": 100,
    "name": "隣人と手を取り合いて",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "グラシャラボラス討滅戦"
  },
  {
    "id": "dt-134",
    "expansionId": "dawntrail",
    "patch": "7.4",
    "patchTitle": "パッチ7.4：霧の中の理想郷",
    "order": 134,
    "level": 100,
    "name": "霧の中の理想郷",
    "unlock": ""
  },
  {
    "id": "dt-135",
    "expansionId": "dawntrail",
    "patch": "7.5",
    "patchTitle": "パッチ7.5：彼方に至る路",
    "order": 135,
    "level": 100,
    "name": "縁を辿りて",
    "unlock": ""
  },
  {
    "id": "dt-136",
    "expansionId": "dawntrail",
    "patch": "7.5",
    "patchTitle": "パッチ7.5：彼方に至る路",
    "order": 136,
    "level": 100,
    "name": "隣り合う世界",
    "unlock": "LV100ID"
  },
  {
    "id": "dt-137",
    "expansionId": "dawntrail",
    "patch": "7.5",
    "patchTitle": "パッチ7.5：彼方に至る路",
    "order": 137,
    "level": 100,
    "name": "発動",
    "unlock": "？？？討滅戦",
    "unlockRevealed": "エヌオー討滅戦"
  },
  {
    "id": "dt-138",
    "expansionId": "dawntrail",
    "patch": "7.5",
    "patchTitle": "パッチ7.5：彼方に至る路",
    "order": 138,
    "level": 100,
    "name": "伝播する光",
    "unlock": ""
  },
  {
    "id": "dt-139",
    "expansionId": "dawntrail",
    "patch": "7.5",
    "patchTitle": "パッチ7.5：彼方に至る路",
    "order": 139,
    "level": 100,
    "name": "彼方に至る路",
    "unlock": ""
  },
  {
    "id": "dt-140",
    "expansionId": "dawntrail",
    "patch": "7.56",
    "patchTitle": "パッチ7.56：いつかの雪景色",
    "order": 140,
    "level": 100,
    "name": "いつかの雪景色",
    "unlock": ""
  },
  {
    "id": "dt-141",
    "expansionId": "dawntrail",
    "patch": "7.56",
    "patchTitle": "パッチ7.56：いつかの雪景色",
    "order": 141,
    "level": 100,
    "name": "寒風の吹くとき",
    "unlock": ""
  },
  {
    "id": "dt-142",
    "expansionId": "dawntrail",
    "patch": "7.56",
    "patchTitle": "パッチ7.56：いつかの雪景色",
    "order": 142,
    "level": 100,
    "name": "凍てついた世界",
    "unlock": ""
  },
  {
    "id": "dt-143",
    "expansionId": "dawntrail",
    "patch": "7.56",
    "patchTitle": "パッチ7.56：いつかの雪景色",
    "order": 143,
    "level": 100,
    "name": "風の向かう先へ",
    "unlock": ""
  }
]
