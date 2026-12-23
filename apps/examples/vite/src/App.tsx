import {
  Button,
  Checkbox,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  Text,
  ThemeProvider,
  useTheme,
} from "violet-kit";

function ThemePicker() {
  const { theme, setTheme } = useTheme();
  return (
    <RadioGroup label="Theme" orientation="horizontal" value={theme} onChange={(value) => (value === "light" || value === "dark" || value === "system") && setTheme(value)}>
      <Radio value="light">Light</Radio>
      <Radio value="dark">Dark</Radio>
      <Radio value="system">System</Radio>
    </RadioGroup>
  );
}

export function App() {
  return (
    // No `primary` here: colors come from theme.css, generated from violet.config.json.
    <ThemeProvider>
      <main style={{ maxInlineSize: 560, margin: "0 auto", padding: "48px 16px" }}>
        <Stack gap={6}>
          <Stack gap={2}>
            <Text as="h1" size="2xl">Violet + Vite</Text>
            <Text tone="muted">Every color on this page comes from the one hex in violet.config.json.</Text>
          </Stack>
          <ThemePicker />
          <Input label="Primary color" description="Change it in violet.config.json, then rebuild." defaultValue="#0F766E" />
          <Stack direction="row" gap={3} wrap>
            <Button>Publish</Button>
            <Button variant="outlined">Preview</Button>
            <Button intent="secondary">Cancel</Button>
          </Stack>
          <Checkbox defaultSelected>Contrast matrix passed</Checkbox>
          <Switch defaultSelected>Sync theme across tabs</Switch>
        </Stack>
      </main>
    </ThemeProvider>
  );
}
