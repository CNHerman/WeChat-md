/**
 * Content font choices backed by local font files.
 * @module display-fonts
 */

export const DEFAULT_DISPLAY_FONT = 'theme';
export const DEFAULT_MATH_FONT = 'math';

export const DISPLAY_FONT_OPTIONS = [
  {
    label: '跟随主题',
    value: DEFAULT_DISPLAY_FONT,
    meta: '默认字体',
    fontFamily: '',
    previewFamily: 'var(--font-sans)'
  },
  {
    label: '霞鹜文楷',
    value: 'lxgw-wenkai',
    meta: '正文阅读',
    fontFamily: '"LXGW WenKai", "PingFang SC", "Microsoft YaHei", sans-serif',
    previewFamily: '"LXGW WenKai", var(--font-sans)',
    fontFace: '@font-face { font-family: "LXGW WenKai"; src: url("assets/fonts/LXGWWenKai-Medium.ttf") format("truetype"); font-weight: 500; font-style: normal; font-display: swap; }'
  },
  {
    label: '漫语手写',
    value: 'aa-manyu',
    meta: '手写风格',
    fontFamily: '"AaManYu ShouXie", "PingFang SC", "Microsoft YaHei", sans-serif',
    previewFamily: '"AaManYu ShouXie", var(--font-sans)',
    fontFace: '@font-face { font-family: "AaManYu ShouXie"; src: url("assets/fonts/AaManYuShouXieTi%EF%BC%88JianFan%EF%BC%89-2.ttf") format("truetype"); font-weight: 400; font-style: normal; font-display: swap; }'
  }
];

export const MATH_FONT_OPTIONS = [
  {
    label: '公式默认',
    value: DEFAULT_MATH_FONT,
    meta: '数学字体',
    fontFamily: '',
    previewFamily: 'KaTeX_Main, "Times New Roman", serif'
  },
  {
    label: '跟随正文',
    value: 'body',
    meta: '正文同款',
    fontFamily: null,
    previewFamily: 'var(--font-sans)'
  },
  {
    label: '霞鹜文楷',
    value: 'lxgw-wenkai',
    meta: '公式文本',
    fontFamily: '"LXGW WenKai", "Times New Roman", serif',
    previewFamily: '"LXGW WenKai", var(--font-sans)'
  },
  {
    label: '漫语手写',
    value: 'aa-manyu',
    meta: '手写公式',
    fontFamily: '"AaManYu ShouXie", "Times New Roman", serif',
    previewFamily: '"AaManYu ShouXie", var(--font-sans)'
  }
];

export function getDisplayFontOption(value) {
  return DISPLAY_FONT_OPTIONS.find((option) => option.value === value) || DISPLAY_FONT_OPTIONS[0];
}

export function isDisplayFontValue(value) {
  return DISPLAY_FONT_OPTIONS.some((option) => option.value === value);
}

export function getDisplayFontFamily(value) {
  return getDisplayFontOption(value).fontFamily || '';
}

export function getDisplayFontFaceStyle(value) {
  return getDisplayFontOption(value).fontFace || '';
}

export function getMathFontOption(value) {
  return MATH_FONT_OPTIONS.find((option) => option.value === value) || MATH_FONT_OPTIONS[0];
}

export function isMathFontValue(value) {
  return MATH_FONT_OPTIONS.some((option) => option.value === value);
}

export function getMathFontFamily(mathFont, displayFont) {
  if (mathFont === 'body') return getDisplayFontFamily(displayFont);
  return getMathFontOption(mathFont).fontFamily || '';
}
