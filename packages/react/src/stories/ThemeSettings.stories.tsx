import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import type { Key } from "react-aria-components";
import { Alert } from "../components/alert/Alert.js";
import { Button } from "../components/button/Button.js";
import { Drawer } from "../components/drawer/Drawer.js";
import { Input } from "../components/input/Input.js";
import { DialogTrigger } from "../components/popover/Popover.js";
import { SegmentedControl, SegmentedItem } from "../components/segmented/SegmentedControl.js";
import { Stack } from "../components/stack/Stack.js";
import { Switch } from "../components/switch/Switch.js";
import { Toaster, toast } from "../components/toast/Toast.js";
import { Tooltip } from "../components/tooltip/Tooltip.js";
import { IconButton } from "../components/button/Button.js";
import { InfoIcon, PaletteIcon } from "./icons.js";

function ThemeSettings() {
  const [primary, setPrimary] = useState("#6B49E9");
  const [theme, setTheme] = useState<Key>("system");
  const valid = /^#[0-9a-f]{6}$/i.test(primary);
  return (
    <Stack gap={4} style={{ maxInlineSize: 520 }}>
      <Alert intent="info" title="The theme follows your system">Open Theme settings to pick a color and keep one theme after reload.</Alert>
      <Stack direction="row" gap={2}>
        <DialogTrigger>
          <Button startIcon={PaletteIcon}>Theme settings</Button>
          <Drawer
            title="Theme settings"
            footer={({ close }) => (
              <>
                <Button intent="secondary" variant="plain" onPress={() => setPrimary("#6B49E9")}>Reset to Violet</Button>
                <Button isDisabled={!valid} onPress={() => { close(); toast({ title: "Theme saved", description: `${primary}, ${String(theme)} theme.`, intent: "success" }); }}>
                  Save theme
                </Button>
              </>
            )}
          >
            <Input label="Primary color" value={primary} onChange={setPrimary} isInvalid={!valid}
              errorMessage="Use 6 hex digits, like #6B49E9." description="One hex color. Scales, gradients and text colors follow it." />
            <Stack gap={2}>
              <span className="vds-field__label" id="theme-label">Theme</span>
              <SegmentedControl aria-labelledby="theme-label" value={theme} onChange={setTheme}>
                <SegmentedItem id="light">Light</SegmentedItem>
                <SegmentedItem id="dark">Dark</SegmentedItem>
                <SegmentedItem id="system">System</SegmentedItem>
              </SegmentedControl>
            </Stack>
            <Switch defaultSelected>Remember my choice</Switch>
          </Drawer>
        </DialogTrigger>
        <Tooltip content="Colors are generated from one hex value">
          <IconButton aria-label="Colors are generated from one hex value" variant="plain">{InfoIcon}</IconButton>
        </Tooltip>
      </Stack>
      <Toaster />
    </Stack>
  );
}

const meta: Meta = {
  title: "Use cases/Theme settings",
  parameters: { docs: { description: { component: "Drawer form with live validation, a segmented choice, a switch, a tooltip and a confirmation toast." } } },
};
export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <ThemeSettings /> };
