export type Theme = "light" | "dark";

export const THEME_KEY = "theme";
/** Browser toolbar colour for each theme: the page background. */
export const themeColors: Record<Theme, string> = { light: "#fbf9f4", dark: "#0d1424" };

/** Runs before the first paint, so the page never flashes the wrong theme. */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${THEME_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;
