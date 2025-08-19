import { en } from "./enStrings";
import { ar } from "./arStrings";

/**
 * @param {string} lang
 * @param {keyof en} id
 */
export function getLocaleString(lang, id) {
    const langStrings = lang === "EN" ? en : ar;
    return langStrings[id];
}
