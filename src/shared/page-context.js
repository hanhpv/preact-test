const DEFAULT_API_BASE = "https://jsonplaceholder.typicode.com";

export function getAppElement() {
  return document.querySelector("#app");
}

export function getPageContext() {
  const app = getAppElement();

  return {
    apiBase: app?.dataset.apiBase || DEFAULT_API_BASE,
    userId: app?.dataset.userId || "1"
  };
}
