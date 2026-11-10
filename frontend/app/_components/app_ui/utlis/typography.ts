export const variants = {
  // ─────────────────────────────────────────────
  // MARKETING
  // ─────────────────────────────────────────────

  hero: {
    tag: "h1",
    className:
      "font-heading font-bold text-[40px] leading-[1.05] tracking-[-0.03em] md:text-[52px] lg:text-[60px] xl:text-[64px]",
  },

  heading: {
    tag: "h2",
    className:
      "font-heading font-bold text-[32px] leading-[1.1] tracking-[-0.025em] md:text-[40px] lg:text-[44px]",
  },

  subheading: {
    tag: "h3",
    className:
      "font-heading font-semibold text-lg leading-[1.3] md:text-xl lg:text-[22px]",
  },

  cardTitle: {
    tag: "h4",
    className:
      "font-heading font-semibold text-lg leading-[1.3] text-foreground",
  },

  body: {
    tag: "p",
    className:
      "font-body text-base font-normal leading-[1.7] text-text-secondary lg:text-lg",
  },

  sectionTitle: {
    tag: "h2",
    className:
      "font-heading font-bold text-[28px] leading-[1.15] tracking-[-0.02em] md:text-[32px] lg:text-[36px]",
  },

  sectionSub: {
    tag: "h3",
    className: "font-heading font-semibold text-base leading-[1.4] md:text-lg",
  },

  cardText: {
    tag: "p",
    className:
      "font-body text-sm leading-[1.6] text-text-secondary md:text-base",
  },

  // ─────────────────────────────────────────────
  // DASHBOARD
  // ─────────────────────────────────────────────

  pageTitle: {
    tag: "h1",
    className:
      "font-heading font-bold text-[24px] leading-[1.2] tracking-[-0.02em] text-foreground md:text-[28px]",
  },

  pageSub: {
    tag: "p",
    className: "font-body text-sm font-normal leading-[1.5] text-text-muted",
  },

  sectionLabel: {
    tag: "p",
    className:
      "font-body text-xs font-medium leading-[1.4] tracking-[0.01em] text-text-muted",
  },

  cardHeading: {
    tag: "h3",
    className:
      "font-heading font-semibold text-base leading-[1.3] text-foreground",
  },

  statValue: {
    tag: "h2",
    className:
      "font-heading font-bold text-[28px] leading-none tracking-[-0.02em] text-foreground",
  },

  statLabel: {
    tag: "p",
    className:
      "font-body text-[13px] font-medium leading-[1.4] text-text-muted",
  },

  tableHeader: {
    tag: "p",
    className: "font-body text-xs font-semibold leading-[1.4] text-text-muted",
  },

  tableCell: {
    tag: "p",
    className: "font-body text-sm font-normal leading-[1.5] text-foreground",
  },

  tableCellMuted: {
    tag: "p",
    className: "font-body text-xs font-normal leading-[1.5] text-text-muted",
  },

  badge: {
    tag: "p",
    className: "font-body text-xs font-semibold leading-none",
  },
} as const;
