/* @ds-bundle: {"format":4,"namespace":"AvantirWellnessDesignSystem_9bd7ef","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"FaqItem","sourcePath":"components/core/FaqItem.jsx"},{"name":"Field","sourcePath":"components/core/Field.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"StepItem","sourcePath":"components/core/StepItem.jsx"},{"name":"ArticleCard","sourcePath":"components/signature/ArticleCard.jsx"},{"name":"BenefitCard","sourcePath":"components/signature/BenefitCard.jsx"},{"name":"DualColorCard","sourcePath":"components/signature/DualColorCard.jsx"}],"sourceHashes":{"components/core/Button.jsx":"dbd87804da7d","components/core/Card.jsx":"644dafa79b38","components/core/Eyebrow.jsx":"cb237435c537","components/core/FaqItem.jsx":"8fb6cd3aaad8","components/core/Field.jsx":"7f81476003a0","components/core/Icon.jsx":"f5e4d8a9713b","components/core/StepItem.jsx":"cf66983e0481","components/signature/ArticleCard.jsx":"5f33be0e1a79","components/signature/BenefitCard.jsx":"d86dfa88ab6f","components/signature/DualColorCard.jsx":"0584cd6ee0cf","ui_kits/website/App.jsx":"3d5a818101d0","ui_kits/website/BookingForm.jsx":"653e1895fbcc","ui_kits/website/Home.jsx":"170af26470ee","ui_kits/website/Nav.jsx":"5fdbdfa1c8af","ui_kits/website/NovoThor.jsx":"24387c296a83","ui_kits/website/kit.jsx":"403ddb89fa87"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.AvantirWellnessDesignSystem_9bd7ef = window.AvantirWellnessDesignSystem_9bd7ef || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const VARIANTS = {
  primary: {
    background: 'var(--accent)',
    color: 'var(--text-on-accent)',
    border: '1.5px solid var(--accent)',
    borderRadius: 'var(--radius-button)',
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-cta)',
    '--hoverBg': 'var(--accent-hover)',
    '--hoverBorder': 'var(--accent-hover)',
    '--hoverColor': 'var(--text-on-accent)'
  },
  secondary: {
    background: 'var(--white)',
    color: 'var(--accent)',
    border: '1.5px solid var(--accent)',
    borderRadius: 'var(--radius-button)',
    textTransform: 'uppercase',
    letterSpacing: 'var(--tracking-eyebrow)',
    '--hoverBg': 'var(--powder)',
    '--hoverBorder': 'var(--accent)',
    '--hoverColor': 'var(--accent)'
  },
  dark: {
    background: 'var(--navy)',
    color: 'var(--white)',
    border: '1.5px solid var(--navy)',
    borderRadius: 'var(--radius-chip)',
    '--hoverBg': '#000',
    '--hoverBorder': '#000',
    '--hoverColor': 'var(--white)'
  },
  whatsapp: {
    background: '#25D366',
    color: 'var(--white)',
    border: '1.5px solid #25D366',
    borderRadius: 'var(--radius-chip)',
    '--hoverBg': '#1ea855',
    '--hoverBorder': '#1ea855',
    '--hoverColor': 'var(--white)'
  },
  link: {
    background: 'transparent',
    color: 'var(--link)',
    border: 'none',
    borderRadius: '0',
    padding: '0',
    fontFamily: 'var(--font-body)',
    textTransform: 'none',
    letterSpacing: '0',
    fontWeight: 'var(--weight-semibold)',
    '--hoverColor': 'var(--link-hover)'
  }
};
const SIZES = {
  sm: {
    padding: '10px 18px',
    fontSize: '13px'
  },
  md: {
    padding: '14px 24px',
    fontSize: '14px'
  },
  lg: {
    padding: '16px 32px',
    fontSize: '15px'
  }
};

/**
 * Avantir button. Filled rose is the primary action; outlined is secondary.
 * Buttons are gently rounded rectangles (6px) — WhatsApp/dark use pills.
 */
function Button({
  variant = 'primary',
  size = 'md',
  as,
  href,
  iconLeft,
  iconRight,
  fullWidth = false,
  disabled = false,
  style,
  children,
  ...rest
}) {
  const Tag = as || (href ? 'a' : 'button');
  const v = VARIANTS[variant] || VARIANTS.primary;
  const sz = variant === 'link' ? {} : SIZES[size] || SIZES.md;
  const base = {
    display: fullWidth ? 'flex' : 'inline-flex',
    width: fullWidth ? '100%' : 'auto',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    fontFamily: 'var(--font-ui)',
    fontWeight: 'var(--weight-semibold)',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    textDecoration: 'none',
    transition: 'background var(--dur-fast), color var(--dur-fast), border-color var(--dur-fast), transform var(--dur-fast)',
    ...v,
    ...sz,
    ...style
  };
  const onEnter = e => {
    const s = e.currentTarget.style;
    if (v['--hoverBg']) s.background = v['--hoverBg'];
    if (v['--hoverBorder']) s.borderColor = v['--hoverBorder'];
    if (v['--hoverColor']) s.color = v['--hoverColor'];
    if (variant === 'link') s.textDecoration = 'underline', s.textUnderlineOffset = '4px';
  };
  const onLeave = e => {
    const s = e.currentTarget.style;
    s.background = v.background;
    s.borderColor = (v.border || '').includes('solid') ? '' : s.borderColor;
    s.color = v.color;
    s.textDecoration = variant === 'link' ? 'none' : s.textDecoration;
    Object.assign(s, {
      background: v.background,
      color: v.color
    });
    if (v.border) s.border = v.border;
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    disabled: Tag === 'button' ? disabled : undefined,
    style: base,
    onMouseEnter: disabled ? undefined : onEnter,
    onMouseLeave: disabled ? undefined : onLeave,
    onMouseDown: e => !disabled && variant !== 'link' && (e.currentTarget.style.transform = 'translateY(1px)'),
    onMouseUp: e => e.currentTarget.style.transform = 'none'
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const ELEV = {
  none: 'none',
  card: 'var(--shadow-card)',
  xl: 'var(--shadow-xl)'
};

/**
 * Surface card. White by default with a soft shadow and 16px radius.
 * Use variant="bordered" for the low-key cream card with a hairline edge.
 */
function Card({
  as = 'div',
  elevation = 'xl',
  variant = 'surface',
  padding = 'var(--card-padding)',
  radius = 'var(--radius-card)',
  style,
  children,
  ...rest
}) {
  const Tag = as;
  const bordered = variant === 'bordered';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      background: bordered ? 'var(--surface-alt)' : 'var(--surface-card)',
      border: bordered ? '1px solid var(--border-hairline)' : 'none',
      boxShadow: bordered ? 'none' : ELEV[elevation] || ELEV.xl,
      borderRadius: radius,
      padding,
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: '11px',
  md: '13px',
  lg: '14px'
};

/**
 * Eyebrow chip / date stamp. Poppins, uppercase, rose, wide tracking.
 * Free-floating above headlines and used for blog date stamps.
 */
function Eyebrow({
  as = 'span',
  size = 'md',
  tone = 'accent',
  style,
  children,
  ...rest
}) {
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      fontFamily: 'var(--font-eyebrow)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: SIZES[size] || SIZES.md,
      textTransform: 'uppercase',
      letterSpacing: 'var(--tracking-eyebrow)',
      lineHeight: 1.4,
      color: tone === 'muted' ? 'var(--text-faint)' : 'var(--accent)',
      display: 'inline-block',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/FaqItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FAQ accordion item — native <details>/<summary>. Hairline bottom border,
 * rose "+" marker that rotates to "×" when open. Answer set in Nunito.
 * Reuse this pattern rather than reinventing an accordion.
 */
function FaqItem({
  question,
  defaultOpen = false,
  style,
  children,
  ...rest
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return /*#__PURE__*/React.createElement("details", _extends({
    open: open,
    onToggle: e => setOpen(e.currentTarget.open),
    style: {
      borderBottom: '1px solid var(--border-hairline)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("summary", {
    style: {
      listStyle: 'none',
      cursor: 'pointer',
      padding: '22px 8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '16px',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-medium)',
      fontSize: '19px',
      color: open ? 'var(--accent)' : 'var(--text-strong)',
      lineHeight: 1.4,
      transition: 'color var(--dur-fast)'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--accent)',
    onMouseLeave: e => e.currentTarget.style.color = open ? 'var(--accent)' : 'var(--text-strong)'
  }, /*#__PURE__*/React.createElement("span", null, question), /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      width: '28px',
      height: '28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--accent)',
      fontFamily: 'var(--font-display)',
      fontWeight: 400,
      fontSize: '28px',
      lineHeight: 1,
      transform: open ? 'rotate(45deg)' : 'none',
      transition: 'transform .25s var(--ease-standard)'
    }
  }, "+")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 8px 24px',
      fontFamily: 'var(--font-body)',
      fontSize: '16px',
      lineHeight: 'var(--leading-body)',
      color: 'var(--text-body)',
      maxWidth: '680px'
    }
  }, children));
}
Object.assign(__ds_scope, { FaqItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/FaqItem.jsx", error: String((e && e.message) || e) }); }

// components/core/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Form field — label + input (or textarea). Rose focus ring, 8px radius,
 * hairline border. Body copy uses Nunito; the field text uses the body font.
 */
function Field({
  label,
  id,
  as = 'input',
  type = 'text',
  placeholder,
  hint,
  error,
  value,
  onChange,
  style,
  ...rest
}) {
  const Tag = as === 'textarea' ? 'textarea' : 'input';
  const [focused, setFocused] = React.useState(false);
  const fieldId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: fieldId,
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '13px',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-strong)'
    }
  }, label), /*#__PURE__*/React.createElement(Tag, _extends({
    id: fieldId,
    type: as === 'textarea' ? undefined : type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      width: '100%',
      boxSizing: 'border-box',
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      color: 'var(--text-body)',
      background: 'var(--white)',
      padding: '13px 16px',
      border: `1px solid ${error ? 'var(--accent)' : focused ? 'var(--accent)' : 'var(--border-hairline)'}`,
      borderRadius: 'var(--radius-input)',
      outline: 'none',
      boxShadow: focused ? 'var(--shadow-focus)' : 'none',
      minHeight: as === 'textarea' ? '104px' : undefined,
      resize: as === 'textarea' ? 'vertical' : undefined,
      transition: 'border-color var(--dur-fast), box-shadow var(--dur-fast)'
    }
  }, rest)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '12px',
      color: error ? 'var(--accent)' : 'var(--text-faint)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Field.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Icon — thin wrapper over Lucide (line icons, ~1.6px stroke) to match the
 * brand's white-line-on-periwinkle and rose-stroke iconography.
 * Requires the Lucide UMD script (loaded from CDN) on the page.
 * Set circle to render the icon inside a filled/soft accent disc.
 */
function Icon({
  name = 'sparkles',
  size = 22,
  stroke = 1.8,
  color = 'currentColor',
  circle = false,
  circleSize = 44,
  tone = 'soft',
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.lucide && ref.current) {
      try {
        window.lucide.createIcons({
          nameAttr: 'data-lucide',
          root: ref.current
        });
      } catch (e) {}
    }
  }, [name, size, stroke]);
  const glyph = /*#__PURE__*/React.createElement("i", _extends({
    ref: ref,
    "data-lucide": name,
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      color,
      strokeWidth: stroke,
      ...(circle ? {} : style)
    }
  }, circle ? {} : rest));
  if (!circle) return glyph;
  const tones = {
    soft: {
      background: 'var(--accent-soft)',
      color: 'var(--accent)'
    },
    solid: {
      background: 'var(--accent)',
      color: 'var(--text-on-accent)'
    },
    peri: {
      background: 'var(--periwinkle)',
      color: 'var(--white)'
    }
  };
  const t = tones[tone] || tones.soft;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: circleSize,
      height: circleSize,
      borderRadius: 'var(--radius-chip)',
      flexShrink: 0,
      ...t,
      ...style
    }
  }, rest), React.cloneElement(glyph, {
    style: {
      display: 'inline-flex',
      width: size,
      height: size,
      color: t.color,
      strokeWidth: stroke
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/StepItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Numbered process step — rose numeral chip, Poppins title, Nunito description.
 * Used in "How it works" and the NovoTHOR session timeline.
 */
function StepItem({
  number,
  title,
  align = 'left',
  style,
  children,
  ...rest
}) {
  const centered = align === 'center';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      textAlign: centered ? 'center' : 'left',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '48px',
      height: '48px',
      borderRadius: 'var(--radius-chip)',
      background: 'var(--accent)',
      color: 'var(--text-on-accent)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: '20px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: centered ? '0 auto' : '0'
    }
  }, number), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: '20px',
      letterSpacing: 'var(--tracking-subheading)',
      color: 'var(--text-strong)',
      margin: '20px 0 0',
      lineHeight: 1.2
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '15px',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-muted)',
      margin: '12px 0 0'
    }
  }, children));
}
Object.assign(__ds_scope, { StepItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/StepItem.jsx", error: String((e && e.message) || e) }); }

// components/signature/ArticleCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Blog / journal article preview card. Image on top (16px radius, 16:10),
 * rose uppercase date stamp, Poppins title, and a "READ MORE" primary CTA.
 */
function ArticleCard({
  image,
  imageAlt = '',
  date,
  title,
  href = '#',
  cta = 'Read More',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("article", _extends({
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-card)',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: '12px',
      overflow: 'hidden',
      aspectRatio: '16 / 10',
      background: 'var(--cream)'
    }
  }, image && /*#__PURE__*/React.createElement("img", {
    src: image,
    alt: imageAlt,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      padding: '0 4px'
    }
  }, date && /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, {
    size: "sm"
  }, date), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: '18px',
      letterSpacing: 'var(--tracking-subheading)',
      lineHeight: 1.3,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, title)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '4px 4px 4px',
      marginTop: 'auto'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    href: href,
    variant: "primary",
    size: "sm"
  }, cta)));
}
Object.assign(__ds_scope, { ArticleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/signature/ArticleCard.jsx", error: String((e && e.message) || e) }); }

// components/signature/BenefitCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Compact benefit card — small rose line icon, Poppins title, Nunito body.
 * Used in evidence / "Why NovoTHOR?" grids (4-up on desktop).
 */
function BenefitCard({
  icon = 'sparkles',
  iconNode,
  title,
  style,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-card)',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      ...style
    }
  }, rest), iconNode || /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 28,
    stroke: 1.8,
    color: "var(--accent)"
  }), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: '18px',
      letterSpacing: 'var(--tracking-subheading)',
      lineHeight: 1.25,
      color: 'var(--text-strong)',
      margin: 0
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: '14px',
      lineHeight: 'var(--leading-relaxed)',
      color: 'var(--text-muted)',
      margin: 0
    }
  }, children));
}
Object.assign(__ds_scope, { BenefitCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/signature/BenefitCard.jsx", error: String((e && e.message) || e) }); }

// components/signature/DualColorCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * The signature Avantir dual-color benefit card. Solid periwinkle top half
 * (white line icon + title-case label) over a solid coral bottom half
 * (white body copy). 50/50 split, 24px radius. Do NOT flip the order or
 * recolor — this is the brand's most recognizable component.
 */
function DualColorCard({
  icon = 'activity',
  iconNode,
  label,
  style,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      borderRadius: 'var(--radius-card-lg)',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--periwinkle)',
      color: 'var(--white)',
      padding: '32px 24px',
      minHeight: '200px',
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '18px'
    }
  }, iconNode || /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 56,
    stroke: 1.5,
    color: "var(--white)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--weight-semibold)',
      fontSize: '20px',
      letterSpacing: 'var(--tracking-subheading)',
      lineHeight: 1.25,
      maxWidth: '260px'
    }
  }, label)), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--coral)',
      color: 'var(--white)',
      flex: 1,
      padding: '24px',
      textAlign: 'center',
      fontFamily: 'var(--font-body)',
      fontSize: '16px',
      lineHeight: 1.5,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, children));
}
Object.assign(__ds_scope, { DualColorCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/signature/DualColorCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
function App() {
  const {
    Nav,
    Home,
    NovoThor,
    BookingForm
  } = window;
  const [page, setPage] = React.useState('home');
  const [booking, setBooking] = React.useState(false);
  const go = p => {
    setPage(p);
    window.scrollTo({
      top: 0
    });
  };
  const openBook = () => setBooking(true);
  React.useEffect(() => {
    if (window.lucide) {
      try {
        window.lucide.createIcons();
      } catch (e) {}
    }
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Nav, {
    onNavigate: go,
    onBook: openBook,
    current: page
  }), page === 'home' ? /*#__PURE__*/React.createElement(Home, {
    onBook: openBook
  }) : /*#__PURE__*/React.createElement(NovoThor, {
    onBook: openBook
  }), booking && /*#__PURE__*/React.createElement("div", {
    onClick: () => setBooking(false),
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 60,
      background: 'rgba(26,26,46,0.45)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      padding: '48px 24px',
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: 720,
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setBooking(false),
    "aria-label": "Close",
    style: {
      position: 'absolute',
      top: -12,
      right: -12,
      zIndex: 2,
      width: 36,
      height: 36,
      borderRadius: 999,
      border: 'none',
      background: 'var(--navy)',
      color: '#fff',
      fontSize: 18,
      cursor: 'pointer'
    }
  }, "\xD7"), /*#__PURE__*/React.createElement(BookingForm, null))));
}
window.App = App;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/BookingForm.jsx
try { (() => {
// Booking form card + the lavender-wave footer (a flagged legacy brand signature).
function BookingForm({
  compact
}) {
  const {
    Card,
    Eyebrow,
    Field,
    Button
  } = window;
  const [sent, setSent] = React.useState(false);
  return /*#__PURE__*/React.createElement(Card, {
    elevation: "xl",
    padding: "48px",
    style: {
      maxWidth: 720,
      margin: '0 auto',
      gap: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Book an appointment"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 30,
      letterSpacing: '-0.02em',
      color: 'var(--navy)',
      margin: '10px 0 0'
    }
  }, "Start with a ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--rose)'
    }
  }, "discovery call"), ".")), sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '24px 0',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--navy)'
    }
  }, "Thank you. Our team will WhatsApp you shortly to arrange your session.") : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "First Name",
    placeholder: "Jane"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Last Name",
    placeholder: "Doe"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Email",
    type: "email",
    placeholder: "jane@email.com"
  }), /*#__PURE__*/React.createElement(Field, {
    label: "Phone",
    type: "tel",
    placeholder: "+65 8852 0279"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16
    }
  }, /*#__PURE__*/React.createElement(Field, {
    label: "What would you like help with?",
    as: "textarea",
    placeholder: "A few words on what\u2019s going on."
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    fullWidth: true,
    as: "button",
    type: "submit"
  }, "Send"))));
}
window.BookingForm = BookingForm;
function Footer() {
  const {
    Container,
    Icon
  } = window;
  const links = ['Home', 'About Us', 'Our Services', 'FAQ', 'Shop', 'Find Your Health Coach', 'Why Coaching', 'Blog', 'Contact Us'];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      position: 'relative',
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 1440 90",
    preserveAspectRatio: "none",
    style: {
      display: 'block',
      width: '100%',
      height: 70
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M0,90 L0,40 C240,0 480,80 720,50 C960,20 1200,70 1440,35 L1440,90 Z",
    fill: "var(--lavender)"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--gradient-lavender-wave)',
      paddingBottom: 40
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: 'grid',
      gridTemplateColumns: '1.3fr 1fr 1fr',
      gap: 40,
      paddingTop: 8
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 24,
      color: 'var(--navy)'
    }
  }, "Avantir"), /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 13,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--navy)',
      margin: '18px 0 10px'
    }
  }, "Get in touch with us"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      lineHeight: 1.7,
      color: 'var(--navy)',
      margin: 0
    }
  }, "451 Joo Chiat Rd, #02-13", /*#__PURE__*/React.createElement("br", null), "Katong Point, Singapore 427664", /*#__PURE__*/React.createElement("br", null), "+65 8852 0279", /*#__PURE__*/React.createElement("br", null), "team@avantirwellness.com")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 13,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--navy)',
      margin: '0 0 12px'
    }
  }, "Useful links"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, links.map(l => /*#__PURE__*/React.createElement("li", {
    key: l
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--navy)',
      textDecoration: 'none'
    }
  }, l))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h4", {
    style: {
      fontFamily: 'var(--font-display)',
      fontSize: 13,
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.1em',
      color: 'var(--navy)',
      margin: '0 0 12px'
    }
  }, "Subscribe"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      color: 'var(--navy)',
      margin: '0 0 12px'
    }
  }, "Stay up to date with our latest newsletter."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--white)',
      borderRadius: 999,
      padding: '6px 6px 6px 16px',
      maxWidth: 280
    }
  }, /*#__PURE__*/React.createElement("input", {
    placeholder: "Your email",
    style: {
      border: 'none',
      outline: 'none',
      flex: 1,
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      background: 'transparent'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 999,
      background: 'var(--rose)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "arrow-right",
    size: 16,
    color: "#fff"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 16
    }
  }, [{
    k: 'facebook',
    path: 'M13.5 9H15V6.5h-1.8c-1.9 0-2.9 1-2.9 2.9V11H8.5v2.5h1.8V19h2.6v-5.5H15L15.3 11h-2.4V9.7c0-.5.2-.7.7-.7z'
  }, {
    k: 'instagram',
    path: 'M12 8.9A3.1 3.1 0 1 0 12 15.1 3.1 3.1 0 0 0 12 8.9zm0 5.1a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm3.2-5.3a.72.72 0 1 1-1.44 0 .72.72 0 0 1 1.44 0zM17.5 8.2c-.05-1-.28-1.86-1-2.6-.73-.73-1.6-.96-2.6-1C12.86 4.55 11.14 4.55 10.1 4.6c-1 .05-1.86.28-2.6 1-.73.73-.96 1.6-1 2.6C6.45 9.24 6.45 10.96 6.5 12c.05 1 .28 1.86 1 2.6.74.73 1.6.96 2.6 1 1.04.06 2.76.06 3.8 0 1-.05 1.87-.28 2.6-1 .73-.74.96-1.6 1-2.6.06-1.04.06-2.76 0-3.8zm-1.3 4.9a2 2 0 0 1-1.14 1.14c-.8.32-2.68.24-3.56.24s-2.77.08-3.56-.24A2 2 0 0 1 6.8 13.1c-.32-.8-.24-2.68-.24-3.56s-.08-2.77.24-3.56A2 2 0 0 1 7.94 4.84c.8-.32 2.68-.24 3.56-.24s2.77-.08 3.56.24a2 2 0 0 1 1.14 1.14c.32.8.24 2.68.24 3.56s.08 2.77-.24 3.56z'
  }].map(s => /*#__PURE__*/React.createElement("a", {
    key: s.k,
    href: "#",
    "aria-label": s.k,
    style: {
      width: 34,
      height: 34,
      borderRadius: 999,
      background: 'var(--rose)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "#fff",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: s.path
  })))))))));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/BookingForm.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function Home({
  onBook
}) {
  const {
    Button,
    Card,
    Eyebrow,
    StepItem,
    Icon,
    DualColorCard,
    ArticleCard,
    Container,
    Section,
    WhatsAppIcon,
    Heading,
    IMG
  } = window;
  const trust = ['First NovoTHOR® whole-body pod in Asia', 'First StarFormer® HITS™ in Singapore', '20-year clinical naturopath', 'Patented brainwave technology', 'Functional medicine clinic', '451 Joo Chiat Rd, Katong'];
  const services = [{
    img: 'clinic-interior.png',
    t: 'Naturopathy',
    d: 'Functional medicine deep-dive. Hormones, sleep, fatigue, brain fog, gut, autoimmune, fertility, perimenopause.'
  }, {
    img: 'novothor-pod.png',
    t: 'NovoTHOR® Red Light',
    d: '20 minutes, head-to-toe. Photobiomodulation for collagen, recovery, sleep, and longevity.'
  }, {
    img: 'novothor-interior.png',
    t: 'Hyperbaric Oxygen',
    d: '1.5 ATA pressurised oxygen — cognition, recovery, anti-ageing, inflammation.'
  }, {
    img: 'benefit-cognitive.png',
    t: 'NeurVi Brain Audio',
    d: 'Patented EEG-driven brainwave audio. Sleep, focus, anxiety, screen-fatigue.'
  }];
  const steps = [{
    n: 1,
    t: 'Discovery (20–60 min)',
    d: 'Talk to a clinician. Share what\u2019s going on. Get a structured read on what makes sense.'
  }, {
    n: 2,
    t: 'Functional Testing',
    d: 'Where indicated: hormone panel, inflammation, metabolic, gut, micronutrient.'
  }, {
    n: 3,
    t: 'Bespoke Protocol',
    d: 'A 6\u201312 week protocol across naturopathy, NovoTHOR, HBOT, and NeurVi.'
  }, {
    n: 4,
    t: 'In-Clinic + At-Home',
    d: 'Most protocols run 1\u20132 visits a week. Re-evaluation at week 6 and 12.'
  }];
  const posts = [{
    img: 'benefit-skin.png',
    date: 'May 14, 2024',
    t: 'Harnessing Red Light Therapy for Ageless Skin'
  }, {
    img: 'benefit-sleep.png',
    date: 'May 6, 2024',
    t: '6 Benefits of Full-Body Red Light Therapy'
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--white)',
      backgroundImage: 'var(--gradient-blush-dawn)'
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      paddingTop: 96,
      paddingBottom: 96,
      display: 'grid',
      gridTemplateColumns: '1.15fr 0.85fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "A functional medicine clinic \xB7 Katong, Singapore"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 56,
      letterSpacing: '-0.025em',
      lineHeight: 1.08,
      color: 'var(--navy)',
      margin: '18px 0 0'
    }
  }, "When sleep, hormones, and a packed calendar ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--rose)'
    }
  }, "stop cooperating"), "."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: 1.55,
      color: 'var(--slate)',
      maxWidth: 540,
      margin: '24px 0 0'
    }
  }, "Avantir Wellness is a functional medicine clinic in Katong, with a stack of evidence-based therapies for people who want answers, not guesswork."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      maxWidth: 320,
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "whatsapp",
    fullWidth: true,
    iconLeft: /*#__PURE__*/React.createElement(WhatsAppIcon, null)
  }, "WhatsApp +65 8852 0279"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    fullWidth: true,
    onClick: onBook
  }, "Book a 20-min Discovery"))), /*#__PURE__*/React.createElement("img", {
    src: IMG + 'clinic-interior.png',
    alt: "Avantir Wellness clinic interior in Katong",
    style: {
      width: '100%',
      aspectRatio: '4/5',
      objectFit: 'cover',
      borderRadius: 'var(--radius-image)',
      boxShadow: 'var(--shadow-xl)'
    }
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--cream)'
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      paddingTop: 0,
      paddingBottom: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(6,1fr)'
    }
  }, trust.map((t, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      padding: '18px 16px',
      textAlign: 'center',
      minHeight: 56,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRight: i < 5 ? '1px solid var(--hairline)' : 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 13,
      fontWeight: 600,
      color: 'var(--slate)',
      lineHeight: 1.4
    }
  }, t))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--powder)"
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      maxWidth: 760,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Our methodology"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "Rejuvenate.",
    size: 44,
    style: {
      marginTop: 12
    }
  }, "Activate. Invigorate."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: 1.55,
      color: 'var(--slate)',
      marginTop: 20
    }
  }, "AIR is Avantir\u2019s methodology \u2014 a structured way of optimising oxygen delivery, cellular energy, and recovery.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24,
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement(DualColorCard, {
    icon: "wind",
    label: "A \u2014 Activate"
  }, "Functional testing and a clinician reading the pattern \u2014 not chasing one symptom at a time."), /*#__PURE__*/React.createElement(DualColorCard, {
    icon: "zap",
    label: "I \u2014 Invigorate"
  }, "Photobiomodulation, hyperbaric oxygen, brain audio, and naturopathy that move the numbers."), /*#__PURE__*/React.createElement(DualColorCard, {
    icon: "sun",
    label: "R \u2014 Rejuvenate"
  }, "Bespoke protocols designed to compound, reviewed at clinical check-ins.")))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--white)",
    id: "stack"
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      maxWidth: 760,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Eight evidence-based therapies"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "Stack.",
    size: 44,
    style: {
      marginTop: 12
    }
  }, "The Avantir")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24,
      marginTop: 48
    }
  }, services.map((s, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    elevation: "xl",
    padding: "20px",
    style: {
      gap: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRadius: 12,
      overflow: 'hidden',
      aspectRatio: '16/10'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + s.img,
    alt: s.t,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 20,
      letterSpacing: '-0.01em',
      color: 'var(--navy)',
      margin: '18px 0 0'
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      lineHeight: 1.55,
      color: 'var(--navy)',
      margin: '10px 0 0'
    }
  }, s.d), /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    style: {
      marginTop: 14,
      alignSelf: 'flex-start'
    }
  }, "Learn more \u2192")))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--cream)"
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      maxWidth: 760,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "The protocol"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "works.",
    size: 44,
    style: {
      marginTop: 12
    }
  }, "How it")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24,
      marginTop: 48
    }
  }, steps.map(s => /*#__PURE__*/React.createElement(StepItem, {
    key: s.n,
    number: s.n,
    title: s.t
  }, s.d))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: 'grid',
      gridTemplateColumns: '0.9fr 1.1fr',
      gap: 48,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Our journal"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "Journal.",
    size: 36,
    style: {
      marginTop: 12
    }
  }, "Deepen your functional-wellness"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: 1.6,
      color: 'var(--slate)',
      margin: '18px 0 24px'
    }
  }, "A curated collection of skincare, health, and self-care articles from the clinical team."), /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "View our blogs")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 20
    }
  }, posts.map((p, i) => /*#__PURE__*/React.createElement(ArticleCard, {
    key: i,
    image: IMG + p.img,
    date: p.date,
    title: p.t
  }))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--white)",
    style: {
      backgroundImage: 'var(--gradient-blush-dawn)'
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(BookingForm, null))), /*#__PURE__*/React.createElement(Footer, null));
}
window.Home = Home;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Nav.jsx
try { (() => {
// Top navigation — wordmark left, links center, contact + CTAs right.
function Nav({
  onNavigate,
  onBook,
  current
}) {
  const {
    Button,
    WhatsAppIcon,
    Container
  } = window;
  const link = (label, target) => /*#__PURE__*/React.createElement("a", {
    href: '#' + target,
    onClick: e => {
      e.preventDefault();
      onNavigate(target);
    },
    style: {
      color: current === target ? 'var(--rose)' : 'var(--slate)',
      textDecoration: 'none',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      cursor: 'pointer',
      transition: 'color .12s'
    },
    onMouseEnter: e => e.currentTarget.style.color = 'var(--rose)',
    onMouseLeave: e => e.currentTarget.style.color = current === target ? 'var(--rose)' : 'var(--slate)'
  }, label);
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 40,
      background: 'var(--white)',
      borderBottom: '1px solid var(--hairline)'
    }
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 72,
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#home",
    onClick: e => {
      e.preventDefault();
      onNavigate('home');
    },
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 22,
      letterSpacing: '-0.02em',
      color: 'var(--navy)',
      textDecoration: 'none'
    }
  }, "Avantir"), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 30
    }
  }, link('Home', 'home'), link('NovoTHOR', 'novothor'), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--slate)',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600
    }
  }, "Shop"), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--slate)',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600
    }
  }, "Blog")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "tel:+6588520279",
    style: {
      color: 'var(--slate)',
      fontFamily: 'var(--font-body)',
      fontSize: 14,
      fontWeight: 600,
      textDecoration: 'none'
    }
  }, "+65 8852 0279"), /*#__PURE__*/React.createElement(Button, {
    variant: "whatsapp",
    size: "sm",
    iconLeft: /*#__PURE__*/React.createElement(WhatsAppIcon, {
      size: 16
    })
  }, "WhatsApp"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: onBook
  }, "Book Discovery"))));
}
window.Nav = Nav;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Nav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/NovoThor.jsx
try { (() => {
function NovoThor({
  onBook
}) {
  const {
    Button,
    Eyebrow,
    FaqItem,
    StepItem,
    DualColorCard,
    BenefitCard,
    Container,
    Section,
    Heading,
    IMG
  } = window;
  const uses = [{
    icon: 'heart-pulse',
    label: 'Relieve Sources Of Pain',
    d: 'NovoTHOR® addresses pain at the source and helps relieve muscular and joint pain.'
  }, {
    icon: 'trending-up',
    label: 'Improve Performance',
    d: 'Improves muscle performance and the effectiveness of your workout.'
  }, {
    icon: 'footprints',
    label: 'Stay On Your Feet',
    d: 'Redevelops and relaxes muscles and improves blood flow, so you get back on your feet faster.'
  }, {
    icon: 'droplet',
    label: 'Whole-Body Therapy',
    d: 'Targets the whole body, head to toe, in less than 15 minutes. Relaxing and restorative.'
  }];
  const benefits = [{
    icon: 'sparkles',
    t: 'Skin & Collagen',
    d: 'Smoother, fuller skin; reduces fine lines and wrinkles.'
  }, {
    icon: 'bandage',
    t: 'Wound Healing',
    d: 'Anti-inflammatory effects and cell regeneration.'
  }, {
    icon: 'activity',
    t: 'Pain & Inflammation',
    d: 'Improves circulation and stimulates tissue repair.'
  }, {
    icon: 'moon',
    t: 'Sleep & Circadian Rhythm',
    d: 'Studies show improved melatonin levels.'
  }, {
    icon: 'smile',
    t: 'Stress & Mood',
    d: 'Mounting evidence for mental-health benefits.'
  }, {
    icon: 'bone',
    t: 'Joint & Muscle',
    d: 'Effective for knee osteoarthritis pain.'
  }, {
    icon: 'rotate-ccw',
    t: 'Faster Recovery',
    d: 'Accelerates the healing process after injury.'
  }, {
    icon: 'timer',
    t: 'Whole-Body in 15 Min',
    d: 'Targets head to toes simultaneously.'
  }];
  const steps = [{
    n: 1,
    t: 'Arrive at Katong Point',
    d: 'Check in at our Katong Point studio.'
  }, {
    n: 2,
    t: 'Brief check-in',
    d: 'A short check-in with your wellness coach.'
  }, {
    n: 3,
    t: 'Step into the pod',
    d: 'Fully clothed, into the NovoTHOR® pod.'
  }, {
    n: 4,
    t: 'Relax 15–20 minutes',
    d: 'Under whole-body red and near-infrared light.'
  }, {
    n: 5,
    t: 'Step out and rehydrate',
    d: 'Hydrate and return to your day.'
  }];
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Section, {
    bg: "var(--cream)",
    gap: 80
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      textAlign: 'center',
      maxWidth: 760
    }
  }, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 60,
      color: 'var(--rose)',
      margin: 0,
      letterSpacing: '-0.02em'
    }
  }, "NovoTHOR\xAE"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 30,
      textTransform: 'uppercase',
      letterSpacing: '0.02em',
      color: 'var(--navy)',
      marginTop: 8
    }
  }, "Whole-Body Red Light Therapy"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 15,
      color: 'var(--slate)',
      marginTop: 12
    }
  }, "Time: 20 min"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      lineHeight: 1.6,
      color: 'var(--navy)',
      margin: '20px auto 0',
      maxWidth: 680
    }
  }, "We are pleased to offer ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--rose)',
      fontWeight: 700
    }
  }, "the first NovoTHOR\xAE whole-body light pod in Asia"), ". It uses red and near-infrared light to manage injuries, reduce pain, relax muscles and joints, and increase blood circulation."))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--cream)",
    gap: 0,
    style: {
      paddingBottom: 80
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 24
    }
  }, uses.map((u, i) => /*#__PURE__*/React.createElement(DualColorCard, {
    key: i,
    icon: u.icon,
    label: u.label
  }, u.d))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginTop: 64
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    onClick: onBook
  }, "Book Now")))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 56,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: IMG + 'novothor-pod.png',
    alt: "NovoTHOR pod glowing red",
    style: {
      width: '100%',
      aspectRatio: '4/3',
      objectFit: 'cover',
      borderRadius: 'var(--radius-image)',
      boxShadow: 'var(--shadow-xl)'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, null, "Photobiomodulation"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "Red Light Therapy?",
    size: 36,
    style: {
      marginTop: 12
    }
  }, "What is"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      lineHeight: 1.65,
      color: 'var(--navy)',
      margin: '18px 0 0'
    }
  }, "Red and near-infrared light is absorbed by the mitochondria in your cells, boosting ATP energy production. That extra cellular energy drives repair: collagen production, reduced inflammation, and faster recovery. It is non-invasive, drug-free, and FDA-cleared."), /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    style: {
      marginTop: 16
    }
  }, "Learn more \u2192")))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--cream)"
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      maxWidth: 760,
      margin: '0 auto 48px'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "The benefits"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "NovoTHOR?",
    size: 40,
    style: {
      marginTop: 12
    }
  }, "Why")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4,1fr)',
      gap: 20
    }
  }, benefits.map((b, i) => /*#__PURE__*/React.createElement(BenefitCard, {
    key: i,
    icon: b.icon,
    title: b.t
  }, b.d))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--white)"
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      maxWidth: 720
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "The experience"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "session",
    size: 36,
    style: {
      marginTop: 12
    }
  }, "What happens in a")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 28
    }
  }, steps.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.n,
    style: {
      display: 'flex',
      gap: 20,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 40,
      height: 40,
      flexShrink: 0,
      borderRadius: 999,
      background: 'var(--rose)',
      color: '#fff',
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 18,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, s.n), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: 20,
      color: 'var(--navy)',
      margin: 0
    }
  }, s.t), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--slate)',
      margin: '6px 0 0'
    }
  }, s.d))))))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--cream)"
  }, /*#__PURE__*/React.createElement(Container, {
    style: {
      maxWidth: 820
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: 40
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, null, "Frequently asked"), /*#__PURE__*/React.createElement(Heading, {
    emphasis: "most often",
    size: 36,
    style: {
      marginTop: 12
    }
  }, "Questions we hear")), /*#__PURE__*/React.createElement(FaqItem, {
    question: "Is it safe?",
    defaultOpen: true
  }, "NovoTHOR is FDA-cleared Class II. It is non-invasive and drug-free; sessions are 20 minutes, fully clothed."), /*#__PURE__*/React.createElement(FaqItem, {
    question: "How often should I do this?"
  }, "Most protocols run 1\u20132 sessions a week, adjusted to your goals and reviewed at check-ins."), /*#__PURE__*/React.createElement(FaqItem, {
    question: "Will this interact with my medications?"
  }, "Red light therapy is generally well tolerated. Share your medications at your discovery call so we can advise."), /*#__PURE__*/React.createElement(FaqItem, {
    question: "What should I wear?"
  }, "Whatever is comfortable. You stay fully clothed; more exposed skin simply means more direct light."))), /*#__PURE__*/React.createElement(Section, {
    bg: "var(--white)",
    style: {
      backgroundImage: 'var(--gradient-blush-dawn)'
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--white)',
      borderRadius: 'var(--radius-card)',
      boxShadow: 'var(--shadow-xl)',
      padding: 48,
      maxWidth: 720,
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Heading, {
    emphasis: "difference?",
    size: 30
  }, "Ready to feel the"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontSize: 18,
      color: 'var(--slate)',
      margin: '16px 0 24px'
    }
  }, "Book a session and experience whole-body red light for yourself."), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: onBook
  }, "Book Now")))), /*#__PURE__*/React.createElement(Footer, null));
}
window.NovoThor = NovoThor;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/NovoThor.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/kit.jsx
try { (() => {
// Avantir Wellness — website UI kit shared helpers.
// Pulls primitives from the compiled design-system bundle and exposes
// layout helpers + icons on window for the sibling babel scripts.
const DS = window.AvantirWellnessDesignSystem_9bd7ef;
const {
  Button,
  Card,
  Eyebrow,
  Field,
  FaqItem,
  StepItem,
  Icon,
  DualColorCard,
  ArticleCard,
  BenefitCard
} = DS;
const IMG = '../../assets/images/';
function Container({
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 'var(--container-max)',
      margin: '0 auto',
      padding: '0 24px',
      ...style
    }
  }, children);
}
function Section({
  children,
  bg = 'var(--white)',
  gap = 96,
  id,
  style
}) {
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      background: bg,
      paddingTop: gap,
      paddingBottom: gap,
      ...style
    }
  }, children);
}
function WhatsAppIcon({
  size = 18,
  color = '#fff'
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5 4.5.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.5-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3zM12 2C6.5 2 2 6.5 2 12c0 1.7.4 3.3 1.2 4.7L2 22l5.5-1.2c1.4.7 2.9 1.1 4.5 1.1 5.5 0 10-4.5 10-10S17.5 2 12 2z"
  }));
}
// Heading with a single rose emphasis word, uppercase per brand.
function Heading({
  children,
  emphasis,
  size = 40,
  style
}) {
  return /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 600,
      fontSize: size,
      letterSpacing: '-0.02em',
      lineHeight: 1.15,
      color: 'var(--navy)',
      margin: 0,
      ...style
    }
  }, children, " ", emphasis && /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--rose)'
    }
  }, emphasis));
}
Object.assign(window, {
  DS,
  Button,
  Card,
  Eyebrow,
  Field,
  FaqItem,
  StepItem,
  Icon,
  DualColorCard,
  ArticleCard,
  BenefitCard,
  Container,
  Section,
  WhatsAppIcon,
  Heading,
  IMG
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/kit.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.FaqItem = __ds_scope.FaqItem;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.StepItem = __ds_scope.StepItem;

__ds_ns.ArticleCard = __ds_scope.ArticleCard;

__ds_ns.BenefitCard = __ds_scope.BenefitCard;

__ds_ns.DualColorCard = __ds_scope.DualColorCard;

})();
