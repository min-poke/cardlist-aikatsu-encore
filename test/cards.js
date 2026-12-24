/**
 * アイカツ！アンコール カードデータ
 *
 * IMPORTANT:
 * CARDS の並び順は共有URLのカードindexとして使用します。
 *
 * 基本ルール：
 *   E1 → E2 → E3 → ... → promo
 *
 * 一度公開した後は、既存カードの
 *   - 並び順変更
 *   - 削除
 *   - 途中への新規カード挿入
 * をしないでください。
 *
 * 新しいシリーズは、既存のEシリーズの後ろ、
 * promoの前に追加します。
 *
 * id       : カード識別子
 * rarity   : N / R / PR / ER
 * series   : "1" = 1弾, "2" = 2弾, ... "promo" = プロモーション
 * image    : images/cards/ フォルダに置く画像パス
 * parallel : true = パラレルカード
 *
 * パラレルカードについて：
 *
 *   通常カード
 *     E1-01_PR
 *
 *   パラレルカード
 *     E1-01_PR_p1
 *
 * パラレルカードは共有URLの既存indexを壊さないため、
 * 通常カードの直後には配列上では挿入しない。
 *
 * 表示時にJavaScript側で
 *
 *   E1-01_PR
 *   E1-01_PR_p1
 *   E1-02_PR
 *   E1-02_PR_p1
 *
 * のように並べる。
 */

const CARDS = [
  // ========================================
  // E1（通常カード 全85枚）
  // ========================================

  { id: "E1-01_PR", name: "E1-01 PR", rarity: "PR", series: "1", image: "images/cards/E1-01_PR.webp" },
  { id: "E1-02_PR", name: "E1-02 PR", rarity: "PR", series: "1", image: "images/cards/E1-02_PR.webp" },
  { id: "E1-03_PR", name: "E1-03 PR", rarity: "PR", series: "1", image: "images/cards/E1-03_PR.webp" },
  { id: "E1-04_PR", name: "E1-04 PR", rarity: "PR", series: "1", image: "images/cards/E1-04_PR.webp" },

  { id: "E1-05_R", name: "E1-05 R", rarity: "R", series: "1", image: "images/cards/E1-05_R.webp" },
  { id: "E1-06_R", name: "E1-06 R", rarity: "R", series: "1", image: "images/cards/E1-06_R.webp" },
  { id: "E1-07_R", name: "E1-07 R", rarity: "R", series: "1", image: "images/cards/E1-07_R.webp" },
  { id: "E1-08_R", name: "E1-08 R", rarity: "R", series: "1", image: "images/cards/E1-08_R.webp" },
  { id: "E1-09_R", name: "E1-09 R", rarity: "R", series: "1", image: "images/cards/E1-09_R.webp" },
  { id: "E1-10_R", name: "E1-10 R", rarity: "R", series: "1", image: "images/cards/E1-10_R.webp" },
  { id: "E1-11_R", name: "E1-11 R", rarity: "R", series: "1", image: "images/cards/E1-11_R.webp" },
  { id: "E1-12_R", name: "E1-12 R", rarity: "R", series: "1", image: "images/cards/E1-12_R.webp" },
  { id: "E1-13_R", name: "E1-13 R", rarity: "R", series: "1", image: "images/cards/E1-13_R.webp" },
  { id: "E1-14_R", name: "E1-14 R", rarity: "R", series: "1", image: "images/cards/E1-14_R.webp" },
  { id: "E1-15_R", name: "E1-15 R", rarity: "R", series: "1", image: "images/cards/E1-15_R.webp" },
  { id: "E1-16_R", name: "E1-16 R", rarity: "R", series: "1", image: "images/cards/E1-16_R.webp" },
  { id: "E1-17_R", name: "E1-17 R", rarity: "R", series: "1", image: "images/cards/E1-17_R.webp" },
  { id: "E1-18_R", name: "E1-18 R", rarity: "R", series: "1", image: "images/cards/E1-18_R.webp" },
  { id: "E1-19_R", name: "E1-19 R", rarity: "R", series: "1", image: "images/cards/E1-19_R.webp" },
  { id: "E1-20_R", name: "E1-20 R", rarity: "R", series: "1", image: "images/cards/E1-20_R.webp" },

  { id: "E1-21_N", name: "E1-21 N", rarity: "N", series: "1", image: "images/cards/E1-21_N.webp" },
  { id: "E1-22_N", name: "E1-22 N", rarity: "N", series: "1", image: "images/cards/E1-22_N.webp" },
  { id: "E1-23_N", name: "E1-23 N", rarity: "N", series: "1", image: "images/cards/E1-23_N.webp" },
  { id: "E1-24_N", name: "E1-24 N", rarity: "N", series: "1", image: "images/cards/E1-24_N.webp" },
  { id: "E1-25_N", name: "E1-25 N", rarity: "N", series: "1", image: "images/cards/E1-25_N.webp" },
  { id: "E1-26_N", name: "E1-26 N", rarity: "N", series: "1", image: "images/cards/E1-26_N.webp" },
  { id: "E1-27_N", name: "E1-27 N", rarity: "N", series: "1", image: "images/cards/E1-27_N.webp" },
  { id: "E1-28_N", name: "E1-28 N", rarity: "N", series: "1", image: "images/cards/E1-28_N.webp" },
  { id: "E1-29_N", name: "E1-29 N", rarity: "N", series: "1", image: "images/cards/E1-29_N.webp" },

  { id: "E1-30_ER", name: "E1-30 ER", rarity: "ER", series: "1", image: "images/cards/E1-30_ER.webp" },
  { id: "E1-31_ER", name: "E1-31 ER", rarity: "ER", series: "1", image: "images/cards/E1-31_ER.webp" },
  { id: "E1-32_ER", name: "E1-32 ER", rarity: "ER", series: "1", image: "images/cards/E1-32_ER.webp" },

  { id: "E1-33_PR", name: "E1-33 PR", rarity: "PR", series: "1", image: "images/cards/E1-33_PR.webp" },
  { id: "E1-34_PR", name: "E1-34 PR", rarity: "PR", series: "1", image: "images/cards/E1-34_PR.webp" },
  { id: "E1-35_PR", name: "E1-35 PR", rarity: "PR", series: "1", image: "images/cards/E1-35_PR.webp" },
  { id: "E1-36_PR", name: "E1-36 PR", rarity: "PR", series: "1", image: "images/cards/E1-36_PR.webp" },

  { id: "E1-37_R", name: "E1-37 R", rarity: "R", series: "1", image: "images/cards/E1-37_R.webp" },
  { id: "E1-38_R", name: "E1-38 R", rarity: "R", series: "1", image: "images/cards/E1-38_R.webp" },
  { id: "E1-39_R", name: "E1-39 R", rarity: "R", series: "1", image: "images/cards/E1-39_R.webp" },
  { id: "E1-40_R", name: "E1-40 R", rarity: "R", series: "1", image: "images/cards/E1-40_R.webp" },

  { id: "E1-41_N", name: "E1-41 N", rarity: "N", series: "1", image: "images/cards/E1-41_N.webp" },
  { id: "E1-42_N", name: "E1-42 N", rarity: "N", series: "1", image: "images/cards/E1-42_N.webp" },
  { id: "E1-43_N", name: "E1-43 N", rarity: "N", series: "1", image: "images/cards/E1-43_N.webp" },
  { id: "E1-44_N", name: "E1-44 N", rarity: "N", series: "1", image: "images/cards/E1-44_N.webp" },
  { id: "E1-45_N", name: "E1-45 N", rarity: "N", series: "1", image: "images/cards/E1-45_N.webp" },
  { id: "E1-46_N", name: "E1-46 N", rarity: "N", series: "1", image: "images/cards/E1-46_N.webp" },
  { id: "E1-47_N", name: "E1-47 N", rarity: "N", series: "1", image: "images/cards/E1-47_N.webp" },
  { id: "E1-48_N", name: "E1-48 N", rarity: "N", series: "1", image: "images/cards/E1-48_N.webp" },
  { id: "E1-49_N", name: "E1-49 N", rarity: "N", series: "1", image: "images/cards/E1-49_N.webp" },

  { id: "E1-50_ER", name: "E1-50 ER", rarity: "ER", series: "1", image: "images/cards/E1-50_ER.webp" },

  { id: "E1-51_PR", name: "E1-51 PR", rarity: "PR", series: "1", image: "images/cards/E1-51_PR.webp" },
  { id: "E1-52_PR", name: "E1-52 PR", rarity: "PR", series: "1", image: "images/cards/E1-52_PR.webp" },

  { id: "E1-53_R", name: "E1-53 R", rarity: "R", series: "1", image: "images/cards/E1-53_R.webp" },
  { id: "E1-54_R", name: "E1-54 R", rarity: "R", series: "1", image: "images/cards/E1-54_R.webp" },
  { id: "E1-55_R", name: "E1-55 R", rarity: "R", series: "1", image: "images/cards/E1-55_R.webp" },
  { id: "E1-56_R", name: "E1-56 R", rarity: "R", series: "1", image: "images/cards/E1-56_R.webp" },
  { id: "E1-57_R", name: "E1-57 R", rarity: "R", series: "1", image: "images/cards/E1-57_R.webp" },
  { id: "E1-58_R", name: "E1-58 R", rarity: "R", series: "1", image: "images/cards/E1-58_R.webp" },
  { id: "E1-59_R", name: "E1-59 R", rarity: "R", series: "1", image: "images/cards/E1-59_R.webp" },

  { id: "E1-60_N", name: "E1-60 N", rarity: "N", series: "1", image: "images/cards/E1-60_N.webp" },
  { id: "E1-61_N", name: "E1-61 N", rarity: "N", series: "1", image: "images/cards/E1-61_N.webp" },
  { id: "E1-62_N", name: "E1-62 N", rarity: "N", series: "1", image: "images/cards/E1-62_N.webp" },
  { id: "E1-63_N", name: "E1-63 N", rarity: "N", series: "1", image: "images/cards/E1-63_N.webp" },
  { id: "E1-64_N", name: "E1-64 N", rarity: "N", series: "1", image: "images/cards/E1-64_N.webp" },
  { id: "E1-65_N", name: "E1-65 N", rarity: "N", series: "1", image: "images/cards/E1-65_N.webp" },
  { id: "E1-66_N", name: "E1-66 N", rarity: "N", series: "1", image: "images/cards/E1-66_N.webp" },
  { id: "E1-67_N", name: "E1-67 N", rarity: "N", series: "1", image: "images/cards/E1-67_N.webp" },
  { id: "E1-68_N", name: "E1-68 N", rarity: "N", series: "1", image: "images/cards/E1-68_N.webp" },
  { id: "E1-69_N", name: "E1-69 N", rarity: "N", series: "1", image: "images/cards/E1-69_N.webp" },
  { id: "E1-70_N", name: "E1-70 N", rarity: "N", series: "1", image: "images/cards/E1-70_N.webp" },

  { id: "E1-71_PR", name: "E1-71 PR", rarity: "PR", series: "1", image: "images/cards/E1-71_PR.webp" },
  { id: "E1-72_PR", name: "E1-72 PR", rarity: "PR", series: "1", image: "images/cards/E1-72_PR.webp" },
  { id: "E1-73_PR", name: "E1-73 PR", rarity: "PR", series: "1", image: "images/cards/E1-73_PR.webp" },
  { id: "E1-74_PR", name: "E1-74 PR", rarity: "PR", series: "1", image: "images/cards/E1-74_PR.webp" },
  { id: "E1-75_PR", name: "E1-75 PR", rarity: "PR", series: "1", image: "images/cards/E1-75_PR.webp" },
  { id: "E1-76_PR", name: "E1-76 PR", rarity: "PR", series: "1", image: "images/cards/E1-76_PR.webp" },
  { id: "E1-77_PR", name: "E1-77 PR", rarity: "PR", series: "1", image: "images/cards/E1-77_PR.webp" },
  { id: "E1-78_PR", name: "E1-78 PR", rarity: "PR", series: "1", image: "images/cards/E1-78_PR.webp" },
  { id: "E1-79_PR", name: "E1-79 PR", rarity: "PR", series: "1", image: "images/cards/E1-79_PR.webp" },
  { id: "E1-80_PR", name: "E1-80 PR", rarity: "PR", series: "1", image: "images/cards/E1-80_PR.webp" },
  { id: "E1-81_PR", name: "E1-81 PR", rarity: "PR", series: "1", image: "images/cards/E1-81_PR.webp" },
  { id: "E1-82_PR", name: "E1-82 PR", rarity: "PR", series: "1", image: "images/cards/E1-82_PR.webp" },

  { id: "E1-83_N", name: "E1-83 N", rarity: "N", series: "1", image: "images/cards/E1-83_N.webp" },
  { id: "E1-84_N", name: "E1-84 N", rarity: "N", series: "1", image: "images/cards/E1-84_N.webp" },
  { id: "E1-85_N", name: "E1-85 N", rarity: "N", series: "1", image: "images/cards/E1-85_N.webp" },


  // ========================================
  // E2（通常カード 21枚）
  // ========================================
  { id: "E2-01_PR", name: "E2-01 PR", rarity: "PR", series: "2", image: "images/cards/E2-01_PR.webp" },
  { id: "E2-02_PR", name: "E2-02 PR", rarity: "PR", series: "2", image: "images/cards/E2-02_PR.webp" },
  { id: "E2-03_PR", name: "E2-03 PR", rarity: "PR", series: "2", image: "images/cards/E2-03_PR.webp" },

  { id: "E2-04_R", name: "E2-04 R", rarity: "R", series: "2", image: "images/cards/E2-04_R.webp" },
  { id: "E2-05_R", name: "E2-05 R", rarity: "R", series: "2", image: "images/cards/E2-05_R.webp" },
  { id: "E2-06_R", name: "E2-06 R", rarity: "R", series: "2", image: "images/cards/E2-06_R.webp" },
  { id: "E2-07_R", name: "E2-07 R", rarity: "R", series: "2", image: "images/cards/E2-07_R.webp" },
  { id: "E2-08_R", name: "E2-08 R", rarity: "R", series: "2", image: "images/cards/E2-08_R.webp" },
  { id: "E2-09_R", name: "E2-09 R", rarity: "R", series: "2", image: "images/cards/E2-09_R.webp" },
  { id: "E2-10_R", name: "E2-10 R", rarity: "R", series: "2", image: "images/cards/E2-10_R.webp" },
  { id: "E2-11_R", name: "E2-11 R", rarity: "R", series: "2", image: "images/cards/E2-11_R.webp" },
  { id: "E2-12_R", name: "E2-12 R", rarity: "R", series: "2", image: "images/cards/E2-12_R.webp" },

  { id: "E2-13_N", name: "E2-13 N", rarity: "N", series: "2", image: "images/cards/E2-13_N.webp" },
  { id: "E2-14_N", name: "E2-14 N", rarity: "N", series: "2", image: "images/cards/E2-14_N.webp" },
  { id: "E2-15_N", name: "E2-15 N", rarity: "N", series: "2", image: "images/cards/E2-15_N.webp" },
  { id: "E2-16_N", name: "E2-16 N", rarity: "N", series: "2", image: "images/cards/E2-16_N.webp" },
  { id: "E2-17_N", name: "E2-17 N", rarity: "N", series: "2", image: "images/cards/E2-17_N.webp" },

  { id: "E2-18_ER", name: "E2-18 ER", rarity: "ER", series: "2", image: "images/cards/E2-18_ER.webp" },

  { id: "E2-19_PR", name: "E2-19 PR", rarity: "PR", series: "2", image: "images/cards/E2-19_PR.webp" },
  { id: "E2-20_PR", name: "E2-20 PR", rarity: "PR", series: "2", image: "images/cards/E2-20_PR.webp" },

  { id: "E2-21_R", name: "E2-21 R", rarity: "R", series: "2", image: "images/cards/E2-21_R.webp" },
  { id: "E2-22_R", name: "E2-22 R", rarity: "R", series: "2", image: "images/cards/E2-22_R.webp" },
  { id: "E2-23_R", name: "E2-23 R", rarity: "R", series: "2", image: "images/cards/E2-23_R.webp" },
  { id: "E2-24_R", name: "E2-24 R", rarity: "R", series: "2", image: "images/cards/E2-24_R.webp" },
  { id: "E2-25_R", name: "E2-25 R", rarity: "R", series: "2", image: "images/cards/E2-25_R.webp" },
  { id: "E2-26_R", name: "E2-26 R", rarity: "R", series: "2", image: "images/cards/E2-26_R.webp" },
  { id: "E2-27_R", name: "E2-27 R", rarity: "R", series: "2", image: "images/cards/E2-27_R.webp" },
  { id: "E2-28_R", name: "E2-28 R", rarity: "R", series: "2", image: "images/cards/E2-28_R.webp" },
  { id: "E2-29_R", name: "E2-29 R", rarity: "R", series: "2", image: "images/cards/E2-29_R.webp" },
  { id: "E2-30_R", name: "E2-30 R", rarity: "R", series: "2", image: "images/cards/E2-30_R.webp" },

  { id: "E2-31_N", name: "E2-31 N", rarity: "N", series: "2", image: "images/cards/E2-31_N.webp" },
  { id: "E2-32_N", name: "E2-32 N", rarity: "N", series: "2", image: "images/cards/E2-32_N.webp" },
  { id: "E2-33_N", name: "E2-33 N", rarity: "N", series: "2", image: "images/cards/E2-33_N.webp" },
  { id: "E2-34_N", name: "E2-34 N", rarity: "N", series: "2", image: "images/cards/E2-34_N.webp" },
  { id: "E2-35_N", name: "E2-35 N", rarity: "N", series: "2", image: "images/cards/E2-35_N.webp" },
  { id: "E2-36_N", name: "E2-36 N", rarity: "N", series: "2", image: "images/cards/E2-36_N.webp" },
  { id: "E2-37_N", name: "E2-37 N", rarity: "N", series: "2", image: "images/cards/E2-37_N.webp" },
  { id: "E2-38_N", name: "E2-38 N", rarity: "N", series: "2", image: "images/cards/E2-38_N.webp" },
  { id: "E2-39_N", name: "E2-39 N", rarity: "N", series: "2", image: "images/cards/E2-39_N.webp" },

  { id: "E2-40_ER", name: "E2-40 ER", rarity: "ER", series: "2", image: "images/cards/E2-40_ER.webp" },
  { id: "E2-41_ER", name: "E2-41 ER", rarity: "ER", series: "2", image: "images/cards/E2-41_ER.webp" },

  { id: "E2-42_PR", name: "E2-42 PR", rarity: "PR", series: "2", image: "images/cards/E2-42_PR.webp" },
  { id: "E2-43_PR", name: "E2-43 PR", rarity: "PR", series: "2", image: "images/cards/E2-43_PR.webp" },
  { id: "E2-44_PR", name: "E2-44 PR", rarity: "PR", series: "2", image: "images/cards/E2-44_PR.webp" },
  { id: "E2-45_PR", name: "E2-45 PR", rarity: "PR", series: "2", image: "images/cards/E2-45_PR.webp" },
  { id: "E2-46_PR", name: "E2-46 PR", rarity: "PR", series: "2", image: "images/cards/E2-46_PR.webp" },
  { id: "E2-47_PR", name: "E2-47 PR", rarity: "PR", series: "2", image: "images/cards/E2-47_PR.webp" },
  { id: "E2-48_PR", name: "E2-48 PR", rarity: "PR", series: "2", image: "images/cards/E2-48_PR.webp" },

  { id: "E2-49_R", name: "E2-49 R", rarity: "R", series: "2", image: "images/cards/E2-49_R.webp" },
  { id: "E2-50_R", name: "E2-50 R", rarity: "R", series: "2", image: "images/cards/E2-50_R.webp" },
  { id: "E2-51_R", name: "E2-51 R", rarity: "R", series: "2", image: "images/cards/E2-51_R.webp" },
  { id: "E2-52_R", name: "E2-52 R", rarity: "R", series: "2", image: "images/cards/E2-52_R.webp" },
  { id: "E2-53_R", name: "E2-53 R", rarity: "R", series: "2", image: "images/cards/E2-53_R.webp" },
  { id: "E2-54_R", name: "E2-54 R", rarity: "R", series: "2", image: "images/cards/E2-54_R.webp" },

  { id: "E2-55_N", name: "E2-55 N", rarity: "N", series: "2", image: "images/cards/E2-55_N.webp" },
  { id: "E2-56_N", name: "E2-56 N", rarity: "N", series: "2", image: "images/cards/E2-56_N.webp" },
  { id: "E2-57_N", name: "E2-57 N", rarity: "N", series: "2", image: "images/cards/E2-57_N.webp" },
  { id: "E2-58_N", name: "E2-58 N", rarity: "N", series: "2", image: "images/cards/E2-58_N.webp" },
  { id: "E2-59_N", name: "E2-59 N", rarity: "N", series: "2", image: "images/cards/E2-59_N.webp" },
  { id: "E2-60_N", name: "E2-60 N", rarity: "N", series: "2", image: "images/cards/E2-60_N.webp" },
  { id: "E2-61_N", name: "E2-61 N", rarity: "N", series: "2", image: "images/cards/E2-61_N.webp" },
  { id: "E2-62_N", name: "E2-62 N", rarity: "N", series: "2", image: "images/cards/E2-62_N.webp" },
  { id: "E2-63_N", name: "E2-63 N", rarity: "N", series: "2", image: "images/cards/E2-63_N.webp" },

  { id: "E2-64_ER", name: "E2-64 ER", rarity: "ER", series: "2", image: "images/cards/E2-64_ER.webp" },
  { id: "E2-65_ER", name: "E2-65 ER", rarity: "ER", series: "2", image: "images/cards/E2-65_ER.webp" },

  { id: "E2-66_PR", name: "E2-66 PR", rarity: "PR", series: "2", image: "images/cards/E2-66_PR.webp" },
  { id: "E2-67_PR", name: "E2-67 PR", rarity: "PR", series: "2", image: "images/cards/E2-67_PR.webp" },
  { id: "E2-68_PR", name: "E2-68 PR", rarity: "PR", series: "2", image: "images/cards/E2-68_PR.webp" },
  { id: "E2-69_PR", name: "E2-69 PR", rarity: "PR", series: "2", image: "images/cards/E2-69_PR.webp" },
  { id: "E2-70_PR", name: "E2-70 PR", rarity: "PR", series: "2", image: "images/cards/E2-70_PR.webp" },
  { id: "E2-71_PR", name: "E2-71 PR", rarity: "PR", series: "2", image: "images/cards/E2-71_PR.webp" },
  { id: "E2-72_PR", name: "E2-72 PR", rarity: "PR", series: "2", image: "images/cards/E2-72_PR.webp" },

  { id: "E2-73_R", name: "E2-73 R", rarity: "R", series: "2", image: "images/cards/E2-73_R.webp" },
  { id: "E2-74_R", name: "E2-74 R", rarity: "R", series: "2", image: "images/cards/E2-74_R.webp" },
  { id: "E2-75_R", name: "E2-75 R", rarity: "R", series: "2", image: "images/cards/E2-75_R.webp" },
  { id: "E2-76_R", name: "E2-76 R", rarity: "R", series: "2", image: "images/cards/E2-76_R.webp" },
  { id: "E2-77_R", name: "E2-77 R", rarity: "R", series: "2", image: "images/cards/E2-77_R.webp" },
  { id: "E2-78_R", name: "E2-78 R", rarity: "R", series: "2", image: "images/cards/E2-78_R.webp" },

  { id: "E2-79_N", name: "E2-79 N", rarity: "N", series: "2", image: "images/cards/E2-79_N.webp" },
  { id: "E2-80_N", name: "E2-80 N", rarity: "N", series: "2", image: "images/cards/E2-80_N.webp" },
  { id: "E2-81_N", name: "E2-81 N", rarity: "N", series: "2", image: "images/cards/E2-81_N.webp" },
  { id: "E2-82_N", name: "E2-82 N", rarity: "N", series: "2", image: "images/cards/E2-82_N.webp" },
  { id: "E2-83_N", name: "E2-83 N", rarity: "N", series: "2", image: "images/cards/E2-83_N.webp" },
  { id: "E2-84_N", name: "E2-84 N", rarity: "N", series: "2", image: "images/cards/E2-84_N.webp" },

  { id: "E2-85_ER", name: "E2-85 ER", rarity: "ER", series: "2", image: "images/cards/E2-85_ER.webp" },

  // ========================================
  // E3
  // ========================================
  // ここにE3のカードを追加

  // ========================================
  // E4
  // ========================================
  // ここにE4のカードを追加

  // ========================================
  // E5以降
  // ========================================
  // E6, E7 ... も同じ形式でここに追加

  // ========================================
  // プロモーション
  // ========================================

  { id: "EP-001_N", name: "EP-001 N", rarity: "N", series: "promo", image: "images/cards/EP-001_N.webp" },
  { id: "EP-002_PR", name: "EP-002 PR", rarity: "PR", series: "promo", image: "images/cards/EP-002_PR.webp" },
  { id: "EP-003_N", name: "EP-003 N", rarity: "N", series: "promo", image: "images/cards/EP-003_N.webp" },
  { id: "EP-004_N", name: "EP-004 N", rarity: "N", series: "promo", image: "images/cards/EP-004_N.webp" },
  { id: "EP-005_N", name: "EP-005 N", rarity: "N", series: "promo", image: "images/cards/EP-005_N.webp" },
  { id: "EP-006_N", name: "EP-006 N", rarity: "N", series: "promo", image: "images/cards/EP-006_N.webp" },
  { id: "EP-007_N", name: "EP-007 N", rarity: "N", series: "promo", image: "images/cards/EP-007_N.webp" },
  { id: "EP-008_N", name: "EP-008 N", rarity: "N", series: "promo", image: "images/cards/EP-008_N.webp" },
  { id: "EP-009_N", name: "EP-009 N", rarity: "N", series: "promo", image: "images/cards/EP-009_N.webp" },
  { id: "EP-010_N", name: "EP-010 N", rarity: "N", series: "promo", image: "images/cards/EP-010_N.webp" },
  { id: "EP-011_N", name: "EP-011 N", rarity: "N", series: "promo", image: "images/cards/EP-011_N.webp" },
  { id: "EP-012_N", name: "EP-012 N", rarity: "N", series: "promo", image: "images/cards/EP-012_N.webp" },
  { id: "EP-013_N", name: "EP-013 N", rarity: "N", series: "promo", image: "images/cards/EP-013_N.webp" },
  { id: "EP-014_N", name: "EP-014 N", rarity: "N", series: "promo", image: "images/cards/EP-014_N.webp" },
  { id: "EP-015_N", name: "EP-015 N", rarity: "N", series: "promo", image: "images/cards/EP-015_N.webp" },
  { id: "EP-016_N", name: "EP-016 N", rarity: "N", series: "promo", image: "images/cards/EP-016_N.webp" },
  { id: "EP-017_N", name: "EP-017 N", rarity: "N", series: "promo", image: "images/cards/EP-017_N.webp" },
  { id: "EP-018_N", name: "EP-018 N", rarity: "N", series: "promo", image: "images/cards/EP-018_N.webp" },
  { id: "EP-019_N", name: "EP-019 N", rarity: "N", series: "promo", image: "images/cards/EP-019_N.webp" },
  { id: "EP-020_N", name: "EP-020 N", rarity: "N", series: "promo", image: "images/cards/EP-020_N.webp" },
  { id: "EP-021_N", name: "EP-021 N", rarity: "N", series: "promo", image: "images/cards/EP-021_N.webp" },
  { id: "EP-022_N", name: "EP-022 N", rarity: "N", series: "promo", image: "images/cards/EP-022_N.webp" },
  { id: "EP-023_N", name: "EP-023 N", rarity: "N", series: "promo", image: "images/cards/EP-023_N.webp" },
  { id: "EP-024_N", name: "EP-024 N", rarity: "N", series: "promo", image: "images/cards/EP-024_N.webp" },
  { id: "EP-025_N", name: "EP-025 N", rarity: "N", series: "promo", image: "images/cards/EP-025_N.webp" },
  { id: "EP-026_N", name: "EP-026 N", rarity: "N", series: "promo", image: "images/cards/EP-026_N.webp" },
  { id: "EP-027_N", name: "EP-027 N", rarity: "N", series: "promo", image: "images/cards/EP-027_N.webp" },
  { id: "EP-028_N", name: "EP-028 N", rarity: "N", series: "promo", image: "images/cards/EP-028_N.webp" },
  { id: "EP-029_R", name: "EP-029 R", rarity: "R", series: "promo", image: "images/cards/EP-029_R.webp" },
  { id: "EP-030_R", name: "EP-030 R", rarity: "R", series: "promo", image: "images/cards/EP-030_R.webp" },
  { id: "EP-031_R", name: "EP-031 R", rarity: "R", series: "promo", image: "images/cards/EP-031_R.webp" },
  { id: "EP-032_R", name: "EP-032 R", rarity: "R", series: "promo", image: "images/cards/EP-032_R.webp" },
  { id: "EP-033_R", name: "EP-033 R", rarity: "R", series: "promo", image: "images/cards/EP-033_R.webp" },
  { id: "EP-034_R", name: "EP-034 R", rarity: "R", series: "promo", image: "images/cards/EP-034_R.webp" },
  { id: "EP-035_R", name: "EP-035 R", rarity: "R", series: "promo", image: "images/cards/EP-035_R.webp" },
  { id: "EP-036_R", name: "EP-036 R", rarity: "R", series: "promo", image: "images/cards/EP-036_R.webp" },
  { id: "EP-037_N", name: "EP-037 N", rarity: "N", series: "promo", image: "images/cards/EP-037_N.webp" },
  { id: "EP-038_N", name: "EP-038 N", rarity: "N", series: "promo", image: "images/cards/EP-038_N.webp" },
  { id: "EP-039_R", name: "EP-039 R", rarity: "R", series: "promo", image: "images/cards/EP-039_R.webp" },
  { id: "EP-040_R", name: "EP-040 R", rarity: "R", series: "promo", image: "images/cards/EP-040_R.webp" },
  { id: "EP-041_R", name: "EP-041 R", rarity: "R", series: "promo", image: "images/cards/EP-041_R.webp" },
  { id: "EP-042_PR", name: "EP-042 PR", rarity: "PR", series: "promo", image: "images/cards/EP-042_PR.webp" },
  { id: "EP-050_N", name: "EP-050 N", rarity: "N", series: "promo", image: "images/cards/EP-050_N.webp" },
  { id: "EP-051_N", name: "EP-051 N", rarity: "N", series: "promo", image: "images/cards/EP-051_N.webp" },
  { id: "EP-052_N", name: "EP-052 N", rarity: "N", series: "promo", image: "images/cards/EP-052_N.webp" },
  { id: "EP-076_N", name: "EP-076 N", rarity: "N", series: "promo", image: "images/cards/EP-076_N.webp" },
  // ========================================
  // パラレルカード
  //
  // 注意：
  // 既存カードの共有URL indexを壊さないため、
  // ここでは通常カードとは分離して登録する。
  //
  // 表示時に通常カードの直後へ挿入する。
  // ========================================

  { id: "E1-01_PR_p1", name: "E1-01 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-01_PR_p1.webp", parallel: true },
  { id: "E1-02_PR_p1", name: "E1-02 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-02_PR_p1.webp", parallel: true },
  { id: "E1-03_PR_p1", name: "E1-03 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-03_PR_p1.webp", parallel: true },
  { id: "E1-04_PR_p1", name: "E1-04 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-04_PR_p1.webp", parallel: true },

  { id: "E1-30_ER_p1", name: "E1-30 ER パラレル", rarity: "ER", series: "1", image: "images/cards/E1-30_ER_p1.webp", parallel: true },
  { id: "E1-31_ER_p1", name: "E1-31 ER パラレル", rarity: "ER", series: "1", image: "images/cards/E1-31_ER_p1.webp", parallel: true },
  { id: "E1-32_ER_p1", name: "E1-32 ER パラレル", rarity: "ER", series: "1", image: "images/cards/E1-32_ER_p1.webp", parallel: true },
  { id: "E1-33_PR_p1", name: "E1-33 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-33_PR_p1.webp", parallel: true },
  { id: "E1-34_PR_p1", name: "E1-34 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-34_PR_p1.webp", parallel: true },
  { id: "E1-35_PR_p1", name: "E1-35 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-35_PR_p1.webp", parallel: true },
  { id: "E1-36_PR_p1", name: "E1-36 PR パラレル", rarity: "PR", series: "1", image: "images/cards/E1-36_PR_p1.webp", parallel: true },

  { id: "E1-50_ER_p1", name: "E1-50 ER パラレル", rarity: "ER", series: "1", image: "images/cards/E1-50_ER_p1.webp", parallel: true },

  
  // E2 パラレル
  { id: "E2-18_ER_p1", name: "E2-18 ER パラレル", rarity: "ER", series: "2", image: "images/cards/E2-18_ER_p1.webp", parallel: true },
  { id: "E2-40_ER_p1", name: "E2-40 ER パラレル", rarity: "ER", series: "2", image: "images/cards/E2-40_ER_p1.webp", parallel: true },
  { id: "E2-41_ER_p1", name: "E2-41 ER パラレル", rarity: "ER", series: "2", image: "images/cards/E2-41_ER_p1.webp", parallel: true },
  { id: "E2-42_PR_p1", name: "E2-42 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-42_PR_p1.webp", parallel: true },
  { id: "E2-43_PR_p1", name: "E2-43 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-43_PR_p1.webp", parallel: true },
  { id: "E2-44_PR_p1", name: "E2-44 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-44_PR_p1.webp", parallel: true },
  { id: "E2-45_PR_p1", name: "E2-45 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-45_PR_p1.webp", parallel: true },
  { id: "E2-64_ER_p1", name: "E2-64 ER パラレル", rarity: "ER", series: "2", image: "images/cards/E2-64_ER_p1.webp", parallel: true },
  { id: "E2-65_ER_p1", name: "E2-65 ER パラレル", rarity: "ER", series: "2", image: "images/cards/E2-65_ER_p1.webp", parallel: true },
  { id: "E2-66_PR_p1", name: "E2-66 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-66_PR_p1.webp", parallel: true },
  { id: "E2-67_PR_p1", name: "E2-67 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-67_PR_p1.webp", parallel: true },
  { id: "E2-68_PR_p1", name: "E2-68 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-68_PR_p1.webp", parallel: true },
  { id: "E2-69_PR_p1", name: "E2-69 PR パラレル", rarity: "PR", series: "2", image: "images/cards/E2-69_PR_p1.webp", parallel: true },
  { id: "E2-85_ER_p1", name: "E2-85 ER パラレル", rarity: "ER", series: "2", image: "images/cards/E2-85_ER_p1.webp", parallel: true },

];
