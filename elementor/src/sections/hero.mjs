// Hero section → Elementor container tree.
// Text comes from src/content/heroContent.ts (single source of truth shared with the React version).

import { HERO_CONTENT } from '../../../src/content/heroContent.ts';
import { colors, fonts, layout } from '../tokens.mjs';
import {
  box,
  container,
  gap,
  marginBottom,
  responsive,
  size,
  typography,
  widget,
} from '../helpers.mjs';

const k = (name) => `hero:${name}`;

/** Shared look for both CTAs; `variant` swaps the fill. */
const ctaButton = (name, title, action, variant) => {
  const solid = variant === 'primary';
  return widget(k(name), 'button', title, {
    text: action.label,
    link: { url: action.href, is_external: '', nofollow: '', custom_attributes: '' },
    _css_classes: `nb-hero__cta nb-hero__cta--${variant}`,

    ...typography({ family: fonts.sans, fontSize: 15, weight: 500, lineHeight: 1.2, letterSpacing: 0.02 }),

    button_text_color: solid ? colors.white : colors.navy,
    background_background: 'classic',
    background_color: solid ? colors.navy : 'rgba(0,0,0,0)',

    hover_color: solid ? colors.white : colors.navy,
    button_background_hover_background: 'classic',
    button_background_hover_color: solid ? colors.navyHover : colors.white,
    button_hover_border_color: colors.gold,

    border_border: 'solid',
    border_width: box(1),
    border_color: colors.navy,
    border_radius: box(2),

    ...responsive('text_padding', { desktop: box(14, 28), tablet: box(14, 22), mobile: box(14, 28) }),
    align_mobile: 'justify', // full-width buttons on phones
  });
};

export function buildHero({ imageUrl = '', imageId = '' } = {}) {
  const c = HERO_CONTENT;

  // ── Left column: copy + CTAs ────────────────────────────────────────────
  const accentRule = widget(k('accent-rule'), 'divider', 'Línea dorada', {
    style: 'solid',
    weight: size(2),
    color: colors.gold,
    width: size(36),
    align: 'left',
    gap: size(0),
    _element_width: 'inherit',
    ...marginBottom(12),
  });

  const eyebrow = widget(k('eyebrow'), 'heading', 'Eyebrow', {
    title: c.eyebrow,
    header_size: 'p',
    title_color: colors.navy,
    ...typography({
      family: fonts.sans,
      fontSize: { desktop: 12, tablet: 12, mobile: 11 },
      weight: 600,
      transform: 'uppercase',
      lineHeight: 1.4,
      letterSpacing: 0.14,
    }),
    _element_width: 'inherit',
    _css_classes: 'nb-hero__eyebrow',
    ...marginBottom(16),
  });

  const headline = widget(k('headline'), 'heading', 'Titular (H1)', {
    title: c.headline,
    header_size: 'h1',
    title_color: colors.navy,
    ...typography({
      family: fonts.display,
      fontSize: { desktop: 56, tablet: 44, mobile: 36 },
      weight: 500,
      lineHeight: 1.12,
      letterSpacing: -0.015,
    }),
    _element_width: 'inherit',
    _css_classes: 'nb-hero__headline',
    ...marginBottom(24),
  });

  const description = widget(k('description'), 'heading', 'Descripción', {
    title: c.description,
    header_size: 'p',
    title_color: colors.charcoal,
    ...typography({
      family: fonts.sans,
      fontSize: { desktop: 18, tablet: 17, mobile: 16 },
      weight: 400,
      lineHeight: 1.65,
    }),
    // ≈ 52ch measure on desktop; full column width on smaller screens.
    _element_width: 'initial',
    _element_custom_width: size(90, '%'),
    _element_width_tablet: 'inherit',
    _element_width_mobile: 'inherit',
    _css_classes: 'nb-hero__description',
    ...marginBottom(32),
  });

  const actions = container(
    k('actions'),
    'Botones',
    {
      content_width: 'full',
      width: size(100, '%'),
      flex_direction: 'row',
      flex_direction_mobile: 'column',
      flex_wrap: 'wrap',
      flex_align_items: 'center',
      flex_align_items_mobile: 'stretch',
      ...responsive('flex_gap', { desktop: gap(16), tablet: gap(12), mobile: gap(12) }),
      padding: box(0),
      css_classes: 'nb-hero__actions',
    },
    [
      ctaButton('cta-primary', 'Botón principal', c.actions.primary, 'primary'),
      ctaButton('cta-secondary', 'Botón secundario', c.actions.secondary, 'secondary'),
    ],
  );

  const pillarDivider = widget(k('pillar-divider'), 'divider', 'Separador', {
    style: 'solid',
    weight: size(1),
    color: colors.stone,
    width: size(100, '%'),
    gap: size(0),
    _element_width: 'inherit',
    ...responsive('_margin', {
      desktop: box(40, 0, 16, 0),
      tablet: box(40, 0, 16, 0),
      mobile: box(32, 0, 16, 0),
    }),
  });

  const supportingLabel = widget(k('supporting-label'), 'heading', 'Etiqueta de pilares', {
    title: c.supportingLabel,
    header_size: 'p',
    title_color: colors.charcoal,
    ...typography({
      family: fonts.sans,
      fontSize: { desktop: 12, tablet: 11, mobile: 11 },
      weight: 500,
      transform: 'uppercase',
      lineHeight: 1.4,
      letterSpacing: 0.16,
    }),
    _element_width: 'inherit',
    _css_classes: 'nb-hero__label',
  });

  const contentColumn = container(
    k('content-column'),
    'Columna texto',
    {
      content_width: 'full',
      ...responsive('width', { desktop: size(52, '%'), tablet: size(54, '%'), mobile: size(100, '%') }),
      flex_direction: 'column',
      flex_align_items: 'flex-start',
      flex_gap: gap(0),
      padding: box(0),
      css_classes: 'nb-hero__content',
    },
    [accentRule, eyebrow, headline, description, actions, pillarDivider, supportingLabel],
  );

  // ── Right column: image ─────────────────────────────────────────────────
  const image = widget(k('image'), 'image', 'Imagen', {
    image: { url: imageUrl, id: imageId, size: '', alt: c.media.alt, source: 'library' },
    image_size: 'full',
    width: size(100, '%'),
    // Approximates the React aspect ratios (4/5 desktop & tablet, 4/3 mobile).
    ...responsive('height', { desktop: size(680), tablet: size(480), mobile: size(300) }),
    'object-fit': 'cover',
    image_border_border: 'solid',
    image_border_width: box(1),
    image_border_color: colors.stone,
    image_border_radius: box(2),
    _element_width: 'inherit',
    _background_background: 'classic',
    _background_color: colors.mediaBg,
    _css_classes: 'nb-hero__image',
  });

  const mediaColumn = container(
    k('media-column'),
    'Columna imagen',
    {
      content_width: 'full',
      ...responsive('width', { desktop: size(48, '%'), tablet: size(46, '%'), mobile: size(100, '%') }),
      flex_direction: 'column',
      flex_gap: gap(0),
      padding: box(0),
      css_classes: 'nb-hero__media',
    },
    [image],
  );

  // ── Outer section ───────────────────────────────────────────────────────
  return container(
    k('section'),
    'Hero',
    {
      html_tag: 'section',
      content_width: 'boxed',
      boxed_width: size(layout.boxedWidth),
      min_height: size(100, 'vh'),
      flex_direction: 'row',
      flex_direction_mobile: 'column',
      flex_align_items: 'center',
      flex_align_items_mobile: 'stretch',
      flex_wrap: 'nowrap',
      ...responsive('flex_gap', { desktop: gap(64), tablet: gap(36), mobile: gap(32) }),
      ...responsive('padding', {
        desktop: box(96, 32),
        tablet: box(72, 28),
        mobile: box(48, 20),
      }),
      background_background: 'classic',
      background_color: colors.ivory,
      overflow: 'hidden',
      css_classes: 'nb-hero',
      _element_id: 'hero',
    },
    [contentColumn, mediaColumn],
    false,
  );
}
