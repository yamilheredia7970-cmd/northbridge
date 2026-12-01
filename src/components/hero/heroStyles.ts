export const heroStyles = {
  section:
    'w-full min-h-screen flex items-center bg-[#F4F1EA] px-5 py-12 md:px-7 md:py-[72px] lg:px-8 lg:py-24 overflow-x-hidden',
  innerContainer:
    'mx-auto w-full max-w-[1200px] flex flex-col gap-8 md:grid md:grid-cols-[54fr_46fr] md:items-center md:gap-9 lg:grid-cols-[52fr_48fr] lg:gap-16',

  contentColumn: 'flex flex-col items-start min-w-0',
  accentRule: 'w-9 h-[2px] bg-[#B69A72] mb-3',
  eyebrow:
    'font-sans text-[11px] md:text-xs font-semibold uppercase tracking-[0.14em] leading-[1.4] text-[#17283D] mb-4',
  headline:
    'font-display text-[36px] md:text-[44px] lg:text-[56px] font-medium leading-[1.12] tracking-[-0.015em] text-[#17283D] [text-wrap:balance] mb-6',
  description:
    'font-sans text-[16px] md:text-[17px] lg:text-[18px] font-normal leading-[1.65] text-[#343B43] max-w-[52ch] mb-8',

  actionsGroup:
    'w-full flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 lg:gap-4',
  primaryAction:
    'inline-flex items-center justify-center min-h-[48px] px-7 py-[14px] md:px-[22px] lg:px-7 bg-[#17283D] text-[#FFFFFF] border border-[#17283D] rounded-[2px] font-sans text-[15px] font-medium tracking-[0.02em] leading-[1.2] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#1F3550] hover:border-[#B69A72] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#17283D] cursor-pointer',
  secondaryAction:
    'inline-flex items-center justify-center min-h-[48px] px-7 py-[14px] md:px-[22px] lg:px-7 bg-transparent text-[#17283D] border border-[#17283D] rounded-[2px] font-sans text-[15px] font-medium tracking-[0.02em] leading-[1.2] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#FFFFFF] hover:border-[#B69A72] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#17283D] cursor-pointer',

  pillarDivider: 'w-full h-px bg-[#DCD8D0] mt-8 md:mt-10 mb-4',
  supportingLabel:
    'font-sans text-[11px] lg:text-xs font-medium uppercase tracking-[0.16em] leading-[1.4] text-[#343B43]',

  mediaColumn: 'w-full min-w-0',
  mediaFrame:
    'w-full aspect-[4/3] md:aspect-[4/5] border border-[#DCD8D0] rounded-[2px] overflow-hidden bg-[#ECE8DF]',
  mediaImage:
    'w-full h-full object-cover object-[50%_58%] md:object-center block',
  mediaFallback:
    'w-full h-full flex flex-col justify-end p-8 bg-[#17283D] text-[#F4F1EA]',
} as const;
