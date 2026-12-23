import { getLocalTimeZone, today } from "@internationalized/date";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { Alert } from "../components/alert/Alert.js";
import { Breadcrumb, Breadcrumbs } from "../components/breadcrumbs/Breadcrumbs.js";
import { Button } from "../components/button/Button.js";
import { DatePicker } from "../components/calendar/Calendar.js";
import { Card } from "../components/card/Card.js";
import { Checkbox } from "../components/checkbox/Checkbox.js";
import { Input, Textarea } from "../components/input/Input.js";
import { Radio, RadioGroup } from "../components/radio/Radio.js";
import { Select, SelectItem } from "../components/select/Select.js";
import { Stack } from "../components/stack/Stack.js";
import { Stepper } from "../components/stepper/Stepper.js";
import { Text } from "../components/text/Text.js";

function ReleaseForm() {
  const [status, setStatus] = useState<"editing" | "publishing" | "published">("editing");
  return (
    <Stack gap={6} style={{ maxInlineSize: 560 }}>
      <Breadcrumbs>
        <Breadcrumb href="#repo">violet-design-system</Breadcrumb>
        <Breadcrumb href="#releases">Releases</Breadcrumb>
        <Breadcrumb>New release</Breadcrumb>
      </Breadcrumbs>
      <Stepper current={status === "published" ? 3 : 1} steps={[{ label: "Changesets" }, { label: "Release details" }, { label: "Publish" }]} />
      {status === "published" ? (
        <Alert intent="success" title="violet-kit 0.1.0-beta.0 is on npm" actions={<Button size="sm" variant="outlined" onPress={() => setStatus("editing")}>Start another release</Button>}>
          Published from CI with provenance.
        </Alert>
      ) : (
        <Card>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setStatus("publishing");
              setTimeout(() => setStatus("published"), 1200);
            }}
          >
            <Stack gap={5}>
              <Text as="h1" size="xl">Release details</Text>
              <Input label="Version" name="version" defaultValue="0.1.0-beta.0" isRequired
                validate={(value) => (/^\d+\.\d+\.\d+(-[\w.]+)?$/.test(value) ? null : "Use a version like 0.1.0 or 0.1.0-beta.0.")} />
              <Select label="Channel" name="channel" defaultSelectedKey="beta">
                <SelectItem id="beta">beta</SelectItem>
                <SelectItem id="latest">latest</SelectItem>
              </Select>
              <DatePicker label="Release date" name="date" isRequired minValue={today(getLocalTimeZone())} description="Today or later." />
              <Textarea label="Release note" name="note" maxLength={280} isRequired placeholder="What changed for people using the package?" />
              <RadioGroup label="Announce in" name="announce" defaultValue="changelog" orientation="horizontal">
                <Radio value="changelog">Changelog only</Radio>
                <Radio value="blog">Changelog and blog</Radio>
              </RadioGroup>
              <Checkbox name="checks" isRequired>All CI checks passed</Checkbox>
              <Stack direction="row" gap={3} justify="end">
                <Button intent="secondary" type="reset">Clear</Button>
                <Button type="submit" loading={status === "publishing"}>{status === "publishing" ? "Publishing…" : "Publish release"}</Button>
              </Stack>
            </Stack>
          </form>
        </Card>
      )}
    </Stack>
  );
}

const meta: Meta = {
  title: "Use cases/Release form",
  parameters: { docs: { description: { component: "Form with validation on submit, a date limit, a character counter, a loading button and the success state." } } },
};
export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <ReleaseForm /> };
