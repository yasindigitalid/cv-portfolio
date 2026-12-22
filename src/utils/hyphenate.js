// Chrome belum bisa memenggal kata bahasa Indonesia secara otomatis, sehingga
// teks justify di layar kecil jadi renggang. Fungsi ini menyisipkan soft hyphen
// (tanda hubung yang hanya terlihat jika kata terpotong di ujung baris).
const SOFT_HYPHEN = '\u00AD';
const MIN_WORD_LENGTH = 6;

// Nama produk dan kata asing yang tidak mengikuti suku kata Indonesia
const SKIP =
  /^(website|facebook|instagram|google|wordpress|linkedin|tiktok|marketing|advertiser|online|freelance)/i;

// Satu bunyi konsonan; ng, ny, sy, dan kh tidak boleh dipisah
const CONSONANT = '(?:ng|ny|sy|kh|n(?![gy])|s(?!y)|k(?!h)|[bcdfghjlmpqrtvwxyz])';
const SYLLABLE_END = new RegExp(
  `[aiueo]${CONSONANT}?(?=${CONSONANT}[aiueo])`,
  'gi',
);

function hyphenateWord(word) {
  if (word.length < MIN_WORD_LENGTH || SKIP.test(word)) return word;
  return word.replace(SYLLABLE_END, (match, offset) => {
    const end = offset + match.length;
    const canBreak = end >= 3 && word.length - end >= 3;
    return canBreak ? match + SOFT_HYPHEN : match;
  });
}

export default function hyphenate(text) {
  return text.replace(/[a-z]+/gi, hyphenateWord);
}
