"use client";

import { Radio, RadioGroup, useTheme } from "violet-kit";

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  return (
    <RadioGroup
      label="Theme"
      orientation="horizontal"
      value={theme}
      onChange={(value) => (value === "light" || value === "dark" || value === "system") && setTheme(value)}
    >
      <Radio value="light">Light</Radio>
      <Radio value="dark">Dark</Radio>
      <Radio value="system">System</Radio>
    </RadioGroup>
  );
}
