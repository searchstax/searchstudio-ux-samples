import type { ISearchstaxConfig } from "@searchstax-inc/searchstudio-ux-js";
// Shared sample endpoints, the same file the searchstax-accelerator-page (and
// the tabbed-nav sample) initialize from, so all samples hit one SearchStax app.
// The shared file is plain JS outside this project's tsconfig, so the import
// is untyped by necessity; the assertion below is what pins the shape our
// pages rely on.
// @ts-ignore
import { initConfig } from "./../../config.js";

function makeId(length: number) {
  let result = "";
  const characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}

// Both the standard page (index.html, src/main.ts) and the styled page
// (styled.html, src/styled.ts) initialize with this exact object, so they
// always talk to the same app and endpoints as the accelerator sample. The
// session id is generated locally because each page load starts a new
// analytics session; everything else comes from pages/js/config.js unchanged.
const acceleratorSample = initConfig.acceleratorSample as ISearchstaxConfig;

export const config = {
  ...acceleratorSample,
  sessionId: makeId(25),
} satisfies ISearchstaxConfig;
