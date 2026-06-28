export const sector33Values = [
  "水産・農林業",
  "鉱業",
  "建設業",
  "食料品",
  "繊維製品",
  "パルプ・紙",
  "化学",
  "医薬品",
  "石油・石炭製品",
  "ゴム製品",
  "ガラス・土石製品",
  "鉄鋼",
  "非鉄金属",
  "金属製品",
  "機械",
  "電気機器",
  "輸送用機器",
  "精密機器",
  "その他製品",
  "電気・ガス業",
  "陸運業",
  "海運業",
  "空運業",
  "倉庫・運輸関連業",
  "情報・通信業",
  "卸売業",
  "小売業",
  "銀行業",
  "証券、商品先物取引業",
  "保険業",
  "その他金融業",
  "不動産業",
  "サービス業",
] as const;

export type Sector33 = (typeof sector33Values)[number];

export const sector17Values = [
  "食品",
  "エネルギー資源",
  "建設・資材",
  "素材・化学",
  "医薬品・バイオ",
  "自動車・輸送機",
  "鉄鋼・非鉄",
  "機械",
  "電機・精密",
  "情報通信・サービスその他",
  "電力・ガス",
  "運輸・物流",
  "商社・卸売",
  "小売",
  "銀行",
  "金融（除く銀行）",
  "不動産",
] as const;

export type Sector17 = (typeof sector17Values)[number];

export const scaleCategoryValues = [
  "TOPIX Core30",
  "TOPIX Large70",
  "TOPIX Mid400",
  "TOPIX Small 1",
  "TOPIX Small 2",
  "その他",
  "-",
] as const;

export type ScaleCategory = (typeof scaleCategoryValues)[number];

export type CompanyRecord = {
  businessHint: string;
  code: string;
  enName: string;
  jaName: string;
  scaleCategory: ScaleCategory;
  sector17: Sector17;
  sector33: Sector33;
};
