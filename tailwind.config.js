/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      "colors": {
  "primary": "var(--primary)",
  "error-container": "var(--error-container)",
  "on-secondary": "var(--on-secondary)",
  "on-primary": "var(--on-primary)",
  "primary-fixed": "var(--primary-fixed)",
  "surface-container-high": "var(--surface-container-high)",
  "on-surface": "var(--on-surface)",
  "on-tertiary-fixed": "var(--on-tertiary-fixed)",
  "tertiary-fixed-dim": "var(--tertiary-fixed-dim)",
  "surface-container-low": "var(--surface-container-low)",
  "on-tertiary": "var(--on-tertiary)",
  "on-primary-fixed": "var(--on-primary-fixed)",
  "on-secondary-fixed-variant": "var(--on-secondary-fixed-variant)",
  "on-primary-container": "var(--on-primary-container)",
  "tertiary-container": "var(--tertiary-container)",
  "on-secondary-fixed": "var(--on-secondary-fixed)",
  "on-tertiary-container": "var(--on-tertiary-container)",
  "surface-container": "var(--surface-container)",
  "surface": "var(--surface)",
  "inverse-primary": "var(--inverse-primary)",
  "surface-variant": "var(--surface-variant)",
  "on-secondary-container": "var(--on-secondary-container)",
  "on-error-container": "var(--on-error-container)",
  "on-error": "var(--on-error)",
  "surface-bright": "var(--surface-bright)",
  "outline": "var(--outline)",
  "background": "var(--background)",
  "surface-container-lowest": "var(--surface-container-lowest)",
  "secondary-fixed": "var(--secondary-fixed)",
  "inverse-on-surface": "var(--inverse-on-surface)",
  "secondary": "var(--secondary)",
  "primary-fixed-dim": "var(--primary-fixed-dim)",
  "on-primary-fixed-variant": "var(--on-primary-fixed-variant)",
  "outline-variant": "var(--outline-variant)",
  "on-tertiary-fixed-variant": "var(--on-tertiary-fixed-variant)",
  "surface-tint": "var(--surface-tint)",
  "on-surface-variant": "var(--on-surface-variant)",
  "secondary-fixed-dim": "var(--secondary-fixed-dim)",
  "primary-container": "var(--primary-container)",
  "surface-dim": "var(--surface-dim)",
  "secondary-container": "var(--secondary-container)",
  "surface-container-highest": "var(--surface-container-highest)",
  "inverse-surface": "var(--inverse-surface)",
  "tertiary-fixed": "var(--tertiary-fixed)",
  "error": "var(--error)",
  "on-background": "var(--on-background)",
  "tertiary": "var(--tertiary)",
},
      "borderRadius": {
              "DEFAULT": "0.25rem",
              "lg": "0.5rem",
              "xl": "0.75rem",
              "full": "9999px"
      },
      "spacing": {
              "container-max": "1200px",
              "margin-mobile": "16px",
              "padding-card": "24px",
              "unit": "4px",
              "gutter": "24px"
      },
      "fontFamily": {
              "body-sm": [
                      "Geist"
              ],
              "label-caps": [
                      "Geist"
              ],
              "h2": [
                      "Geist"
              ],
              "h3": [
                      "Geist"
              ],
              "h1": [
                      "Geist"
              ],
              "body-base": [
                      "Geist"
              ],
              "h1-mobile": [
                      "Geist"
              ]
      },
      "fontSize": {
              "body-sm": [
                      "14px",
                      {
                              "lineHeight": "20px",
                              "fontWeight": "400"
                      }
              ],
              "label-caps": [
                      "12px",
                      {
                              "lineHeight": "16px",
                              "letterSpacing": "0.05em",
                              "fontWeight": "600"
                      }
              ],
              "h2": [
                      "30px",
                      {
                              "lineHeight": "36px",
                              "letterSpacing": "-0.01em",
                              "fontWeight": "600"
                      }
              ],
              "h3": [
                      "24px",
                      {
                              "lineHeight": "32px",
                              "letterSpacing": "-0.01em",
                              "fontWeight": "600"
                      }
              ],
              "h1": [
                      "36px",
                      {
                              "lineHeight": "40px",
                              "letterSpacing": "-0.02em",
                              "fontWeight": "700"
                      }
              ],
              "body-base": [
                      "16px",
                      {
                              "lineHeight": "24px",
                              "fontWeight": "400"
                      }
              ],
              "h1-mobile": [
                      "28px",
                      {
                              "lineHeight": "32px",
                              "fontWeight": "700"
                      }
              ]
      }
    },
  },
  plugins: [],
}
