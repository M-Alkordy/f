<script>
    import { invalidateAll } from "$app/navigation";
    import { PUBLIC_API_URL, PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getCartCount, setCartCount } from "$lib/globalState.svelte";
    import { getLocaleString } from "$lib/locals";
    import noImage from "$lib/assets/images/noImage.jpg";
    import { getContext } from "svelte";
    import LoadingOverlay from "./LoadingOverlay.svelte";
    import toast from "svelte-french-toast";
    import ModalContainer from "./ModalContainer.svelte";
    import ConfirmRemoveItem from "./ConfirmRemoveItem.svelte";

    const { data } = $props();
    const lang = getContext("lang");
    const token = getContext("token");

    let quantity = $state(data.quantity);
    let timeoutId = $state(0);
    let loading = $state(false);
    let confirmRemoveModal = $state(false);

    function openConfirmRemoveModal() {
        confirmRemoveModal = true;
    }

    /**
     * @param {boolean|undefined} confirm
     */
    function closeConfirmRemoveModal(confirm) {
        confirmRemoveModal = false;
        if (confirm) {
            handleDelete();
        }
    }

    async function handleAddItem() {
        quantity++;
        await handleChangeItemCount();
    }

    async function handleRemoveItem() {
        if (quantity === 1) {
            return;
        }

        quantity--;
        await handleChangeItemCount();
    }

    async function handleChangeItemCount() {
        if (!quantity || isNaN(Number(quantity))) {
            return;
        }

        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
            try {
                if (token === "") {
                    toast.error(getLocaleString(lang, "toastNoToken"), {
                        position: "top-end",
                    });
                    return;
                }

                loading = true;

                const response = await fetch(
                    `${PUBLIC_API_URL}/user/updateCart`,
                    {
                        method: "POST",
                        headers: {
                            "Content-Type": "Application/json",
                            Authorization: `Bearer ${token}`,
                            lang,
                        },
                        body: JSON.stringify({
                            productId: data._id,
                            variantId: data.variantId,
                            quantity: Number(quantity),
                        }),
                    },
                );
                if (response.ok) {
                    await invalidateAll();
                    loading = false;
                } else {
                    const data = await response.json();
                    const errors = [data?.message, ...(data?.errors ?? [])];
                    loading = false;
                    toast.error(errors.toString(), {
                        position: "top-end",
                    });
                }
            } catch (/** @type {any} */ err) {
                loading = false;
                toast.error(err.toString(), {
                    position: "top-end",
                });
            }
        }, 300);
    }

    async function handleDelete() {
        try {
            if (token === "") {
                toast.error(getLocaleString(lang, "toastNoToken"), {
                    position: "top-end",
                });
                return;
            }

            loading = true;

            const response = await fetch(`${PUBLIC_API_URL}/user/updateCart`, {
                method: "POST",
                headers: {
                    "Content-Type": "Application/json",
                    Authorization: `Bearer ${token}`,
                    lang,
                },
                body: JSON.stringify({
                    productId: data._id,
                    variantId: data.variantId,
                    quantity: 0,
                }),
            });
            if (response.ok) {
                await invalidateAll();
                setCartCount(getCartCount() - 1);
                loading = false;
                toast.success(
                    getLocaleString(lang, "toastItemRemovedSuccessfully"),
                    {
                        position: "top-end",
                    },
                );
            } else {
                const data = await response.json();
                const errors = [data?.message, ...(data?.errors ?? [])];
                loading = false;
                toast.error(errors.toString(), {
                    position: "top-end",
                });
            }
        } catch (/** @type {any} */ err) {
            loading = false;
            toast.error(err.toString(), {
                position: "top-end",
            });
        }
    }
</script>

<div
    class="flex flex-col items-start justify-center gap-4 sm:flex-row sm:justify-start"
>
    <div class="mx-auto max-w-64 min-w-64 overflow-hidden sm:mx-0">
        <img
            class="aspect-square w-full object-cover"
            src={data.main_image
                ? `${PUBLIC_IMAGES_URL}${data.main_image}`
                : noImage}
            alt={data.name}
        />
    </div>
    <div class="flex flex-col gap-2">
        <h3 class="text-lg font-semibold sm:text-xl">{data.name}</h3>
        <ul class="text-sm sm:text-base">
            {#each data.attributes as attribute (attribute.name)}
                <li class="text-gray-500">
                    {attribute.name}
                    <span class="font-bold text-black">
                        {attribute.value}
                    </span>
                </li>
            {/each}
        </ul>
        <div class="relative flex flex-wrap gap-4 text-sm sm:text-base">
            <div class="flex items-center justify-around gap-2">
                <span class="font-bold"
                    >{getLocaleString(lang, "cartQuantity")}:</span
                >
                <button
                    onclick={handleRemoveItem}
                    class="flex w-4 cursor-pointer items-center justify-center bg-gray-300 px-4 py-1 hover:bg-gray-400"
                    disabled={quantity === 1}
                >
                    -
                </button>
                <input
                    bind:value={quantity}
                    disabled
                    class="h-full w-10 rounded-sm border border-gray-500 text-center text-base outline-gray-500"
                    type="text"
                    name={`${data._id}-quantity`}
                    id={`${data._id}-quantity`}
                    onchange={handleChangeItemCount}
                />
                <button
                    onclick={handleAddItem}
                    class="flex w-4 cursor-pointer items-center justify-center bg-gray-300 px-4 py-1 hover:bg-gray-400"
                >
                    +
                </button>
            </div>
            <button
                onclick={openConfirmRemoveModal}
                class="cursor-pointer text-sm font-bold text-[#e77f85] hover:text-[#bf6179]"
            >
                {getLocaleString(lang, "cartDelete")}
            </button>
            {#if loading}
                <LoadingOverlay />
            {/if}
        </div>
        <p class="text-xs text-black sm:text-sm">
            {getLocaleString(lang, "cartSoldVia")}
            <span class="font-bold text-[#e77f85]">Tikmool</span>
        </p>
        <span class="text-base font-bold sm:text-lg">
            {data.final_price}
            <span class="uppercase">{data.currency}</span>
        </span>
    </div>
</div>
<hr class="my-2 mb-8 border-gray-300" />

{#if confirmRemoveModal}
    <ModalContainer closeFunc={closeConfirmRemoveModal}>
        <ConfirmRemoveItem closeFunc={closeConfirmRemoveModal} />
    </ModalContainer>
{/if}
