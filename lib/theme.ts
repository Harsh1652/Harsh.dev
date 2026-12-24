export const THEME_STORAGE_KEY = "theme";

// Inlined in <head> so a saved theme is applied before first paint (no flash of the default colours)
export const themeInitScript = `try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t)document.documentElement.dataset.theme=t}catch(e){}`;
