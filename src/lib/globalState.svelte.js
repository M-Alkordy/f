import { browser } from "$app/environment";
import { innerWidth } from "svelte/reactivity/window";

/**
 * @type {any[]}
 */
let wishlist = $state([]);

export function getWishlist() {
    return wishlist;
}

/**
 * @param {any[]} val
 */
export function setWishlist(val) {
    wishlist = val;
    if (browser) {
        localStorage?.setItem("wishlist", JSON.stringify(wishlist));
    }
}

/**
 * @type {any[]}
 */
let locations = $state([]);

export function getLocations() {
    return locations;
}

/**
 * @param {any[]} val
 */
export function setLocations(val) {
    locations = val;
}

/**
 * @type {string}
 */
let selectedLocationId = $state("");
if (browser) {
    selectedLocationId = localStorage?.getItem("selectedLocationId") ?? "";
}

export function getSelectedLocationId() {
    return selectedLocationId;
}

/**
 * @param {string} val
 */
export function setSelectedLocationId(val) {
    selectedLocationId = val;
    if (browser) {
        localStorage?.setItem("selectedLocationId", selectedLocationId);
    }
}

/**
 * @type {number}
 */
let cartCount = $state(0);

export function getCartCount() {
    return cartCount;
}

/**
 * @param {number} val
 */
export function setCartCount(val) {
    cartCount = val;
    if (browser) {
        localStorage?.setItem("cartCount", JSON.stringify(cartCount));
    }
}

/**
 * @type {boolean}
 */
let showSplideArrows = $derived((innerWidth.current ?? 0) >= 768);

export function getShowSplideArrows() {
    return showSplideArrows;
}
