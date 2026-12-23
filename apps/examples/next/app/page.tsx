import { Button, Checkbox, Input, Stack, Switch, Text } from "violet-kit";
import { ThemePicker } from "./ThemePicker";

export default function Page() {
  return (
    <main style={{ maxInlineSize: 560, margin: "0 auto", padding: "48px 16px" }}>
      <Stack gap={6}>
        <Stack gap={2}>
          <Text as="h1" size="2xl">Violet + Next.js</Text>
          <Text tone="muted">Every color on this page comes from the primary passed to ThemeProvider.</Text>
        </Stack>
        <ThemePicker />
        <Input label="Primary color" description="Set by <ThemeProvider primary>." defaultValue="#E11D48" />
        <Stack direction="row" gap={3} wrap>
          <Button>Publish</Button>
          <Button variant="outlined">Preview</Button>
          <Button intent="secondary">Cancel</Button>
        </Stack>
        <Checkbox defaultSelected>Contrast matrix passed</Checkbox>
        <Switch defaultSelected>Sync theme across tabs</Switch>
      </Stack>
    </main>
  );
}
