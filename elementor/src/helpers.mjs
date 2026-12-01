// Small factories that emit Elementor's JSON shapes (Flexbox Containers + core widgets).
// Only free Elementor widgets are used: container, heading, button, divider, image.

import { createHash } from 'node:crypto';

/** Deterministic 7-char ID so rebuilds produce stable, diffable JSON. */
export const makeId = (key) => createHash('sha1').update(key).digest('hex').slice(0, 7);

/** Slider value: { unit, size, sizes } */
export const size = (value, unit = 'px') => ({ unit, size: value, sizes: [] });

/** Dimensions value (padding, margin, border width, radius). */
export const box = (top, right = top, bottom = top, left = right, unit = 'px') => ({
  unit,
  top: String(top),
  right: String(right),
  bottom: String(bottom),
  left: String(left),
  isLinked: top === right && right === bottom && bottom === left,
});

/** Container gap value. */
export const gap = (column, row = column) => ({
  unit: 'px',
  size: column,
  column: String(column),
  row: String(row),
  isLinked: column === row,
});

/**
 * Expands a responsive value into Elementor keys.
 * responsive('padding', { desktop: a, tablet: b, mobile: c }) → { padding: a, padding_tablet: b, padding_mobile: c }
 * A plain (non-object) value is treated as desktop-only.
 */
export const responsive = (key, value, wrap = (v) => v) => {
  const isResponsive =
    value && typeof value === 'object' && ('desktop' in value || 'tablet' in value || 'mobile' in value);
  if (!isResponsive) return { [key]: wrap(value) };
  const out = {};
  if (value.desktop !== undefined) out[key] = wrap(value.desktop);
  if (value.tablet !== undefined) out[`${key}_tablet`] = wrap(value.tablet);
  if (value.mobile !== undefined) out[`${key}_mobile`] = wrap(value.mobile);
  return out;
};

/** Typography group control. fontSize can be a number or { desktop, tablet, mobile }. */
export const typography = (
  { family, fontSize, weight, transform, lineHeight, letterSpacing },
  prefix = 'typography',
) => ({
  [`${prefix}_typography`]: 'custom',
  ...(family && { [`${prefix}_font_family`]: family }),
  ...(fontSize !== undefined && responsive(`${prefix}_font_size`, fontSize, (v) => size(v))),
  ...(weight && { [`${prefix}_font_weight`]: String(weight) }),
  ...(transform && { [`${prefix}_text_transform`]: transform }),
  ...(lineHeight !== undefined && { [`${prefix}_line_height`]: size(lineHeight, 'em') }),
  ...(letterSpacing !== undefined && { [`${prefix}_letter_spacing`]: size(letterSpacing, 'em') }),
});

/** Bottom-only margin (Elementor advanced tab `_margin`). */
export const marginBottom = (value) =>
  responsive('_margin', value, (v) => box(0, 0, v, 0));

/** Flexbox container. `key` seeds the ID; `title` is the label shown in Elementor's Navigator. */
export const container = (key, title, settings, elements = [], isInner = true) => ({
  id: makeId(key),
  elType: 'container',
  isInner,
  settings: { _title: title, ...settings },
  elements,
});

/** Widget. */
export const widget = (key, widgetType, title, settings) => ({
  id: makeId(key),
  elType: 'widget',
  widgetType,
  isInner: false,
  settings: { _title: title, ...settings },
  elements: [],
});

/** Wraps elements into an importable Elementor template file. */
export const template = ({ title, type = 'section', content, pageSettings = [] }) => ({
  version: '0.4',
  title,
  type,
  content,
  page_settings: pageSettings,
});
