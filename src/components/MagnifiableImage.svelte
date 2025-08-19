<script>
    import { browser } from "$app/environment";
    import { onMount } from "svelte";

    const { link, name } = $props();

    /** @type {HTMLImageElement} */
    let image;
    /** @type {HTMLCanvasElement} */
    let canvas;
    /** @type {CanvasRenderingContext2D|null} */
    let ctx;

    const size = 400;
    const zoomFactor = 2;

    onMount(() => {
        if (browser) {
            ctx = canvas.getContext("2d");

            canvas.width = size * zoomFactor;
            canvas.height = size * zoomFactor;
        }
    });

    /**
     * @param {number} num
     * @param {number} min
     * @param {number} max
     */
    function clamp(num, min, max) {
        return Math.min(Math.max(num, min), max);
    }

    /**
     * @param {{ clientX: number; clientY: number; }} e
     */
    function handlePointerMove(e) {
        if (!ctx || !image) return;

        const rect = image.getBoundingClientRect();
        const scaleX = image.naturalWidth / rect.width;
        const scaleY = image.naturalHeight / rect.height;

        const x = (e.clientX - rect.left) * scaleX;
        const y = (e.clientY - rect.top) * scaleY;

        const sx = clamp(x - size / 2, 0, image.naturalWidth - size);
        const sy = clamp(y - size / 2, 0, image.naturalHeight - size);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(
            image,
            sx,
            sy,
            size,
            size, // Source rectangle
            0,
            0,
            canvas.width,
            canvas.height, // Destination rectangle
        );
    }

    function handlePointerLeave() {
        if (ctx) {
            ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        }
    }
</script>

<div
    class="relative h-full w-full overflow-hidden"
    onpointermove={handlePointerMove}
    onpointerleave={handlePointerLeave}
>
    <img
        bind:this={image}
        class="h-full w-full cursor-zoom-in object-contain"
        src={link}
        alt={name}
    />
</div>

<canvas
    bind:this={canvas}
    class="pointer-events-none fixed end-4 top-4 z-50 aspect-square w-[500px] max-w-[90%]"
>
</canvas>
