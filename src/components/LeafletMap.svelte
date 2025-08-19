<script>
    import { onMount, onDestroy } from "svelte";
    import "leaflet/dist/leaflet.css";

    const { updateLatLngFunc, lat, lng } = $props();

    /**
     * @type {string | HTMLElement}
     */
    let mapElement;
    /**
     * @type {import("leaflet").Map | import("leaflet").LayerGroup<any>}
     */
    let map;
    /**
     * @type {import("leaflet").Marker<any>}
     */
    let marker;

    onMount(async () => {
        const leaflet = await import("leaflet");

        map = leaflet.map(mapElement).setView([lat, lng], 13);

        leaflet
            .tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png")
            .addTo(map);
        marker = leaflet.marker([lat, lng]).addTo(map);

        map.addEventListener("click", (e) => {
            if (!e) {
                return;
            }
            marker?.remove();
            marker = leaflet.marker([e.latlng.lat, e.latlng.lng]).addTo(map);
            updateLatLngFunc(e.latlng.lat, e.latlng.lng);
        });
    });

    onDestroy(async () => {
        if (map) {
            map.remove();
        }
    });
</script>

<div class="h-[300px]" bind:this={mapElement}></div>
