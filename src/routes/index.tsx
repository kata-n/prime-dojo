import { Button, Card, Container, Group, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <Container className="page-shell" size="lg">
      <Stack gap="xl">
        <Stack gap="xs">
          <Title c="navyBlue.7" order={1} size="3rem">
            Prime Dojo
          </Title>
          <Text c="dimmed" fw={700} size="xl">
            プライム市場の企業と業種を、本気で覚え直そう。
          </Text>
        </Stack>

        <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
          <ModeCard
            description="業種を選ぶと、その業種に属するプライム市場の企業一覧をすぐ確認。"
            label="今すぐ使う"
            title="業種チェッカー"
            to="/sector-checker"
          />
          <ModeCard
            description="会社名を見てどの業種か答える。事業ヒントで迷ったときもサポート。"
            label="練習する"
            title="業種当てクイズ"
            to="/quiz/sector"
          />
          <ModeCard
            description="会社名・業種・規模区分で絞り込んで企業情報を調べる。"
            label="調べる"
            title="会社図鑑"
            to="/company"
          />
        </SimpleGrid>
      </Stack>
    </Container>
  );
}

function ModeCard({
  description,
  label,
  title,
  to,
}: {
  description: string;
  label: string;
  title: string;
  to: string;
}) {
  return (
    <Card className="glass-panel" p="lg">
      <Stack gap="sm">
        <Title order={2} size="h3">
          {title}
        </Title>
        <Text c="dimmed" size="sm">
          {description}
        </Text>
        <Group justify="flex-end" mt="xs">
          <Button component={Link} size="sm" to={to}>
            {label}
          </Button>
        </Group>
      </Stack>
    </Card>
  );
}
