const { hairlineWidth, platformSelect } = require("nativewind/theme");

/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#17937D", // teal/green for buttons and gradient
          dark: "#12705E",
          light: "#1DBF73",
          foreground: "#FFFFFF", // white text on primary
        },
        secondary: {
          DEFAULT: "#CBCBCB",
          dark: "#A6A6A6",
          secondary: "#16ACA1",

          light: "#CBCBCB",

          foreground: "#FFFFFF",
          text: "#666666",
        },
        tertiary: {
          DEFAULT: "#DEF3F2",
        },
        accent: {
          DEFAULT: "#FF9100", // orange for links
          foreground: "#FFFFFF",
        },

        border: "#E0E0E0", // light gray for borders
        background: "#FFFFFF", // white background
        foreground: "#222222", // dark gray/black text
        input: "#E0E0E0", // light gray for input borders
        muted: "#BDBDBD", // gray for disabled buttons
        surface: "#F7F9FA", // very light gray background
        "secondary-text": "#6B7280", // muted gray for secondary text
        pill: {
          DEFAULT: "#D6F3F0", // light teal/blue for pills
          text: "#17937D", // teal text for pills
        },
        destructive: {
          DEFAULT: "#FF5252",
          dark: "#C62828", // dark red for hover/active
          foreground: "#FFFFFF",
        },
        link: "#D77401",
        card: {
          DEFAULT: "#FFFFFF",
          foreground: "#222222",
        },
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
    },
  },
  plugins: [],
};

function withOpacity(variableName) {
  return ({ opacityValue }) => {
    if (opacityValue !== undefined) {
      return platformSelect({
        ios: `rgb(var(--${variableName}) / ${opacityValue})`,
        android: `rgb(var(--android-${variableName}) / ${opacityValue})`,
      });
    }
    return platformSelect({
      ios: `rgb(var(--${variableName}))`,
      android: `rgb(var(--android-${variableName}))`,
    });
  };
}
