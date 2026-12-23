import "violet-kit/styles.css";
import type { Preview } from "@storybook/react-vite";
import { useLayoutEffect } from "react";

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Light or dark theme",
      toolbar: { title: "Theme", icon: "mirror", items: ["dark", "light"], dynamicTitle: true },
    },
    primary: {
      description: "Base color every role is generated from",
      toolbar: {
        title: "Primary",
        icon: "paintbrush",
        items: [
          { value: "violet", title: "Violet #6B49E9" },
          { value: "orchid", title: "Orchid #C8A2C8" },
          { value: "orange", title: "Orange #F97316" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "dark", primary: "violet" },
  parameters: {
    layout: "padded",
    a11y: { test: "error" },
    options: { storySort: { order: ["Components", "Use cases", ["Theme matrix", "*"]] } },
  },
  decorators: [
    (Story, { globals }) => {
      // Same attributes an app sets; the prebuilt styles.css carries all three sample primaries.
      useLayoutEffect(() => {
        document.documentElement.setAttribute("data-theme", globals.theme as string);
        document.documentElement.setAttribute("data-primary", globals.primary as string);
      }, [globals.theme, globals.primary]);
      return <Story />;
    },
  ],
};

export default preview;
