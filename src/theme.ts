import { createTheme, type MantineColorsTuple } from "@mantine/core";

const navyBlue: MantineColorsTuple = [
  "#e8f0fb",
  "#d0dff5",
  "#a3bee9",
  "#739bdc",
  "#4d7dd2",
  "#386ccc",
  "#2d64ca",
  "#2254b3",
  "#1a4aa1",
  "#0e3f8e",
];

const warmGold: MantineColorsTuple = [
  "#fff8e6",
  "#ffefc8",
  "#ffdc96",
  "#ffc95f",
  "#ffba34",
  "#ffaf19",
  "#ffaa09",
  "#e39500",
  "#ca8500",
  "#af7100",
];

const mintSuccess: MantineColorsTuple = [
  "#effdf7",
  "#ddf8ec",
  "#bdf0db",
  "#99e8c8",
  "#7ce2ba",
  "#6adfb2",
  "#5fddad",
  "#4cc397",
  "#3cad86",
  "#24956f",
];

const coralError: MantineColorsTuple = [
  "#fff1f1",
  "#ffe1e2",
  "#ffc6c7",
  "#ffa6a8",
  "#ff8d91",
  "#ff7d82",
  "#ff747a",
  "#e35d64",
  "#ca5157",
  "#b24249",
];

export const appTheme = createTheme({
  primaryColor: "navyBlue",
  defaultRadius: "md",
  colors: {
    coralError,
    mintSuccess,
    navyBlue,
    warmGold,
  },
  headings: {
    fontWeight: "700",
  },
  components: {
    Badge: {
      defaultProps: {
        radius: "sm",
      },
    },
    Button: {
      defaultProps: {
        radius: "md",
      },
    },
    Card: {
      defaultProps: {
        radius: "md",
        withBorder: true,
      },
    },
    Notification: {
      defaultProps: {
        radius: "md",
      },
    },
  },
});
