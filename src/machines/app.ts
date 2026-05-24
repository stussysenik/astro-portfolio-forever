import { setup, assign } from "xstate";

export type Theme = "minimal" | "bw" | "terminal" | "darkroom";
export type Font = "public" | "mono" | "serif";
export type ViewMode = "list" | "grid" | "compact";

export interface AppContext {
  theme: Theme;
  font: Font;
  viewMode: ViewMode;
  mobileNavOpen: boolean;
  sidebarVisible: boolean;
}

function getInitial<T>(key: string, fallback: T): T {
  if (typeof document === "undefined") return fallback;
  return (localStorage.getItem(key) as T) ?? fallback;
}

export const appMachine = setup({
  types: {
    context: {} as AppContext,
    events: {} as
      | { type: "SET_THEME"; value: Theme }
      | { type: "SET_FONT"; value: Font }
      | { type: "SET_VIEW_MODE"; value: ViewMode }
      | { type: "TOGGLE_MOBILE_NAV" }
      | { type: "CLOSE_MOBILE_NAV" }
      | { type: "TOGGLE_SIDEBAR" }
      | { type: "NAVIGATE"; to: string },
  },
  actions: {
    persistTheme: assign({
      theme: ({ context }, event) => {
        if (event.type !== "SET_THEME") return context.theme;
        localStorage.setItem("theme", event.value);
        document.documentElement.dataset.theme = event.value;
        return event.value;
      },
    }),
    persistFont: assign({
      font: ({ context }, event) => {
        if (event.type !== "SET_FONT") return context.font;
        localStorage.setItem("preferred-font", event.value);
        document.documentElement.dataset.font = event.value;
        return event.value;
      },
    }),
    toggleMobileNav: assign({
      mobileNavOpen: ({ context }) => !context.mobileNavOpen,
    }),
    closeMobileNav: assign({ mobileNavOpen: false }),
    setViewMode: assign({
      viewMode: ({ context }, event) =>
        event.type === "SET_VIEW_MODE" ? event.value : context.viewMode,
    }),
  },
}).createMachine({
  id: "app",
  initial: "idle",
  context: {
    theme: getInitial<Theme>("theme", "minimal"),
    font: getInitial<Font>("preferred-font", "public"),
    viewMode: "list" as ViewMode,
    mobileNavOpen: false,
    sidebarVisible: true,
  },
  states: {
    idle: {
      on: {
        SET_THEME: { actions: "persistTheme" },
        SET_FONT: { actions: "persistFont" },
        SET_VIEW_MODE: { actions: "setViewMode" },
        TOGGLE_MOBILE_NAV: { actions: "toggleMobileNav" },
        CLOSE_MOBILE_NAV: { actions: "closeMobileNav" },
        TOGGLE_SIDEBAR: { actions: "closeMobileNav" },
        NAVIGATE: { actions: "closeMobileNav" },
      },
    },
  },
});
