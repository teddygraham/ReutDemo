import React from "react";

/* ------------------------------------------------------------------ */
/*  Design Tokens (mapped from Figma "Button Colors" variable collection) */
/* ------------------------------------------------------------------ */

const tokens = {
  primary: {
    fillDefault: "#0076CE",
    fillHover: "#00447C",
    fillActive: "#003560",
    text: "#FFFFFF",
  },
  secondary: {
    fillDefault: "transparent",
    border: "#0076CE",
    text: "#0076CE",
  },
  tertiary: {
    fillDefault: "#E8E8E8",
    text: "#1A1A1A",
  },
  ghost: {
    fillDefault: "transparent",
    text: "#0076CE",
  },
  destructive: {
    fillDefault: "#CE1126",
    fillHover: "#A30D1E",
    fillActive: "#7D0A17",
    text: "#FFFFFF",
  },
  focusRing: "#0076CE",
  disabledOpacity: 0.4,
} as const;

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "ghost"
  | "destructive";

type ButtonSize = "small" | "medium" | "large";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
}

/* ------------------------------------------------------------------ */
/*  Size map (from Figma auto-layout padding / font values)            */
/* ------------------------------------------------------------------ */

const sizeStyles: Record<
  ButtonSize,
  { padding: string; fontSize: number; gap: number }
> = {
  small: { padding: "6px 12px", fontSize: 13, gap: 6 },
  medium: { padding: "8px 16px", fontSize: 14, gap: 8 },
  large: { padding: "12px 24px", fontSize: 16, gap: 8 },
};

/* ------------------------------------------------------------------ */
/*  Variant style builders                                             */
/* ------------------------------------------------------------------ */

function variantStyles(variant: ButtonVariant): React.CSSProperties {
  switch (variant) {
    case "primary":
      return {
        backgroundColor: tokens.primary.fillDefault,
        color: tokens.primary.text,
        border: "none",
      };
    case "secondary":
      return {
        backgroundColor: tokens.secondary.fillDefault,
        color: tokens.secondary.text,
        border: `1.5px solid ${tokens.secondary.border}`,
      };
    case "tertiary":
      return {
        backgroundColor: tokens.tertiary.fillDefault,
        color: tokens.tertiary.text,
        border: "none",
      };
    case "ghost":
      return {
        backgroundColor: tokens.ghost.fillDefault,
        color: tokens.ghost.text,
        border: "none",
      };
    case "destructive":
      return {
        backgroundColor: tokens.destructive.fillDefault,
        color: tokens.destructive.text,
        border: "none",
      };
  }
}

/* ------------------------------------------------------------------ */
/*  CSS custom-property names (for hover / active / focus via stylesheet) */
/* ------------------------------------------------------------------ */

const variantClass: Record<ButtonVariant, string> = {
  primary: "dds-btn--primary",
  secondary: "dds-btn--secondary",
  tertiary: "dds-btn--tertiary",
  ghost: "dds-btn--ghost",
  destructive: "dds-btn--destructive",
};

const sizeClass: Record<ButtonSize, string> = {
  small: "dds-btn--sm",
  medium: "dds-btn--md",
  large: "dds-btn--lg",
};

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "medium",
      leadingIcon,
      trailingIcon,
      disabled,
      className,
      children,
      style,
      ...rest
    },
    ref
  ) => {
    const sizeToken = sizeStyles[size];

    const baseStyle: React.CSSProperties = {
      /* layout — matches Figma auto-layout HORIZONTAL / CENTER / CENTER */
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: sizeToken.gap,

      /* sizing */
      padding: sizeToken.padding,

      /* typography — Inter Semi Bold from Figma */
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      fontSize: sizeToken.fontSize,
      lineHeight: 1.2,

      /* shape — 4px corner radius from Figma */
      borderRadius: 4,

      /* interaction */
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? tokens.disabledOpacity : 1,
      pointerEvents: disabled ? "none" : undefined,
      transition:
        "background-color 150ms ease, box-shadow 150ms ease, opacity 150ms ease",

      ...variantStyles(variant),
      ...style,
    };

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={[
          "dds-btn",
          variantClass[variant],
          sizeClass[size],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        style={baseStyle}
        aria-disabled={disabled || undefined}
        {...rest}
      >
        {leadingIcon && (
          <span className="dds-btn__icon" aria-hidden="true">
            {leadingIcon}
          </span>
        )}
        {children}
        {trailingIcon && (
          <span className="dds-btn__icon" aria-hidden="true">
            {trailingIcon}
          </span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

/* ------------------------------------------------------------------ */
/*  Stylesheet (injected once)                                         */
/*  Handles interactive states that can't be expressed via inline       */
/*  styles: hover, active, focus-visible.                              */
/* ------------------------------------------------------------------ */

const STYLE_ID = "dds-button-styles";

if (typeof document !== "undefined" && !document.getElementById(STYLE_ID)) {
  const sheet = document.createElement("style");
  sheet.id = STYLE_ID;
  sheet.textContent = `
/* ---- Primary ---- */
.dds-btn--primary:hover:not(:disabled) {
  background-color: ${tokens.primary.fillHover} !important;
}
.dds-btn--primary:active:not(:disabled) {
  background-color: ${tokens.primary.fillActive} !important;
}

/* ---- Secondary ---- */
.dds-btn--secondary:hover:not(:disabled) {
  background-color: rgba(0, 118, 206, 0.08) !important;
}
.dds-btn--secondary:active:not(:disabled) {
  background-color: rgba(0, 118, 206, 0.16) !important;
}

/* ---- Tertiary ---- */
.dds-btn--tertiary:hover:not(:disabled) {
  background-color: #DADADA !important;
}
.dds-btn--tertiary:active:not(:disabled) {
  background-color: #CCCCCC !important;
}

/* ---- Ghost ---- */
.dds-btn--ghost:hover:not(:disabled) {
  background-color: rgba(0, 118, 206, 0.08) !important;
}
.dds-btn--ghost:active:not(:disabled) {
  background-color: rgba(0, 118, 206, 0.16) !important;
}

/* ---- Destructive ---- */
.dds-btn--destructive:hover:not(:disabled) {
  background-color: ${tokens.destructive.fillHover} !important;
}
.dds-btn--destructive:active:not(:disabled) {
  background-color: ${tokens.destructive.fillActive} !important;
}

/* ---- Focus ring (all variants) ---- */
/* Matches Figma: 2px white inner stroke + 3px spread Dell Blue shadow */
.dds-btn:focus-visible {
  outline: 2px solid #FFFFFF;
  outline-offset: -2px;
  box-shadow: 0 0 0 3px rgba(0, 118, 206, 0.5);
}

/* ---- Minimum touch target (WCAG 2.2 — 44×44px) ---- */
.dds-btn {
  min-height: 44px;
  min-width: 44px;
}
.dds-btn--sm {
  min-height: 44px;
  min-width: 44px;
}
`;
  document.head.appendChild(sheet);
}

export default Button;
