<script>
    import { PUBLIC_API_URL, PUBLIC_IMAGES_URL } from "$env/static/public";
    import { getLocaleString } from "$lib/locals";
    import { getContext, onMount } from "svelte";
    import { browser } from "$app/environment";
    // import PackageCard from "./PackageCard.svelte";
    import OrderPackageItem from "./OrderPackageItem.svelte";
    import toast from "svelte-french-toast";
    import { invalidateAll } from "$app/navigation";
    import LoadingOverlay from "./LoadingOverlay.svelte";
    import ModalContainer from "./ModalContainer.svelte";
    // import ConfirmRemoveItem from "./ConfirmRemoveItem.svelte";
    import ConfirmCancelOrder from "./ConfirmCancelOrder.svelte";

    const { data } = $props();
    const lang = getContext("lang");
    const token = getContext("token");

    const id = $derived(data.orderNumber ?? data.id);
    const products = $derived(data.products);
    const packages = $derived(data.packages);
    const totalAmount = $derived(data.totalAmount);
    const shippingAddress = $derived(data.shippingAddress);
    const paymentMethod = $derived(data.paymentMethod);
    // const shippingMethod = $derived(data.shippingMethod);
    const orderStatus = $derived(
        data.orderStatus?.trim().toLowerCase() ?? "unknown",
    );
    const paymentStatus = $derived(
        data.paymentStatus?.trim().toLowerCase() ?? "unknown",
    );
    const currency = $derived(data.Country_sale_id?.currency ?? "S.P");
    const orderedAt = $derived(new Date(data.timestamps?.orderedAt));

    let isExpanded = $state(false);
    // let isSmallScreen = $state(false);
    let loading = $state(false);
    let confirmCancelModal = $state(false);

    function openConfirmCancelModal() {
        confirmCancelModal = true;
    }

    /**
     * @param {boolean|undefined} confirm
     */
    function closeConfirmCancelModal(confirm) {
        confirmCancelModal = false;
        if (confirm) {
            handleCancelOrder();
        }
    }

    async function handleCancelOrder() {
        try {
            if (token === "") {
                toast.error(getLocaleString(lang, "toastNoToken"), {
                    position: "top-end",
                });
                return;
            }

            loading = true;

            const response = await fetch(
                `${PUBLIC_API_URL}/orders/cancel/${data.id}`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                },
            );
            if (response.ok) {
                await invalidateAll();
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

    /**
     * @param {any} status
     */
    function getOrderStatusColor(status) {
        switch (status) {
            case "pending":
            case "قيد الانتظار":
                return "bg-[#FFA726] text-white"; // Orange for pending
            case "preparing":
            case "قيد التجهيز":
                return "bg-[#AB47BC] text-white"; // Purple for preparing
            case "confirmed":
            case "تم التأكيد":
                return "bg-[#42A5F5] text-white"; // Light Blue for confirmed
            case "shipped":
            case "تم الشحن":
                return "bg-[#26C6DA] text-white"; // Cyan for shipped
            case "cancelled":
            case "ملغي":
                return "bg-[#EF5350] text-white"; // Red for cancelled
            case "delivered":
            case "تم التسليم":
                return "bg-[#66BB6A] text-white"; // Green for delivered
            case "undelivered":
            case "لم يتم التسليم":
                return "bg-[#FF7043] text-white"; // Deep Orange for undelivered
            case "paid":
            case "مدفوع":
                return "bg-[#43A047] text-white"; // Dark Green for paid
            case "unpaid":
            case "غير مدفوع":
                return "bg-[#F44336] text-white"; // Red for unpaid
            case "failed":
            case "فشل":
                return "bg-[#D32F2F] text-white"; // Dark Red for failed
            default:
                return "bg-[#BDBDBD] text-white"; // Gray for unknown
        }
    }

    /**
     * @param {any} status
     */
    function getPaymentStatusColor(status) {
        switch (status) {
            case "pending":
            case "قيد الانتظار":
                return "bg-[#FFA726] text-white"; // Orange for pending
            case "preparing":
            case "قيد التجهيز":
                return "bg-[#AB47BC] text-white"; // Purple for preparing
            case "confirmed":
            case "تم التأكيد":
                return "bg-[#42A5F5] text-white"; // Light Blue for confirmed
            case "shipped":
            case "تم الشحن":
                return "bg-[#26C6DA] text-white"; // Cyan for shipped
            case "cancelled":
            case "ملغي":
                return "bg-[#EF5350] text-white"; // Red for cancelled
            case "delivered":
            case "تم التسليم":
                return "bg-[#66BB6A] text-white"; // Green for delivered
            case "undelivered":
            case "لم يتم التسليم":
                return "bg-[#FF7043] text-white"; // Deep Orange for undelivered
            case "paid":
            case "مدفوع":
                return "bg-[#43A047] text-white"; // Dark Green for paid
            case "unpaid":
            case "غير مدفوع":
                return "bg-[#F44336] text-white"; // Red for unpaid
            case "failed":
            case "فشل":
                return "bg-[#D32F2F] text-white"; // Dark Red for failed
            default:
                return "bg-[#BDBDBD] text-white"; // Gray for unknown
        }
    }

    onMount(() => {
        if (browser) {
            const checkScreenSize = () => {
                // isSmallScreen = window.innerWidth < 768;
            };
            checkScreenSize();
            window.addEventListener("resize", checkScreenSize);
            return () => window.removeEventListener("resize", checkScreenSize);
        }
    });
</script>

{#key data}
    <div class="relative mb-6 rounded-lg bg-white p-6 shadow-lg">
        <div class="space-y-2">
            <div>
                <h2 class="text-lg font-bold text-[#bf6179] sm:text-xl">
                    {getLocaleString(lang, "orderCardOrderId")}: {id}
                </h2>
                <p class="text-xs text-[#00000099] sm:text-sm">
                    {getLocaleString(lang, "orderCardOrderedOn")}
                    {orderedAt.toLocaleDateString()}
                </p>
            </div>

            <hr class="border-gray-200" />

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div>
                    <h3
                        class="mb-2 text-sm font-bold text-[#bf6179] sm:text-base"
                    >
                        {getLocaleString(lang, "orderCardShippingAddress")}
                    </h3>
                    <div class="space-y-1 text-xs text-black sm:text-sm">
                        <p>{shippingAddress.name}</p>
                        <p>{shippingAddress.address}</p>
                        <p>
                            {shippingAddress.city}, {shippingAddress.state}
                            {shippingAddress.zipCode}
                        </p>
                        <p>
                            {shippingAddress.country} - {shippingAddress.state}
                        </p>
                    </div>
                </div>

                <div>
                    <h3
                        class="mb-2 text-sm font-bold text-[#bf6179] sm:text-base"
                    >
                        {getLocaleString(
                            lang,
                            "orderCardPaymentAndOrderStatus",
                        )}
                    </h3>
                    <div class="flex flex-wrap gap-2 text-xs sm:text-sm">
                        <span
                            class="rounded-full bg-[#0293cc] px-3 py-1 text-white"
                        >
                            {paymentMethod.name}
                        </span>
                        <span
                            class="rounded-full px-3 py-1 {getPaymentStatusColor(
                                paymentStatus,
                            )}"
                        >
                            {getLocaleString(lang, "orderCardPayment")}: {paymentStatus}
                        </span>
                        <span
                            class="rounded-full px-3 py-1 {getOrderStatusColor(
                                orderStatus,
                            )}"
                        >
                            {getLocaleString(lang, "orderCardOrder")}: {orderStatus}
                        </span>
                    </div>
                </div>
            </div>

            <hr class="border-gray-200" />

            <div class="flex gap-2 text-xs sm:text-sm">
                <button
                    onclick={() => (isExpanded = !isExpanded)}
                    class="w-full cursor-pointer rounded-lg border border-[#e77f85] px-4 py-2 text-[#e77f85] transition-colors hover:bg-[#ded4ed73]"
                >
                    {isExpanded
                        ? getLocaleString(lang, "orderCardHideDetails")
                        : getLocaleString(lang, "orderCardViewDetails")}
                </button>

                {#if orderStatus === "pending" || orderStatus === "قيد الانتظار"}
                    <button
                        onclick={openConfirmCancelModal}
                        class="w-full cursor-pointer rounded-lg border border-red-600 px-4 py-2 text-red-600 transition-colors hover:bg-[#ded4ed73]"
                    >
                        {getLocaleString(lang, "orderCardCancelOrder")}
                    </button>
                {/if}
            </div>

            {#if isExpanded}
                <div class="mt-4 space-y-4">
                    {#each products as product (product?._id)}
                        <div
                            class="grid grid-cols-1 items-center gap-2 md:grid-cols-4"
                        >
                            <div class="md:col-span-1">
                                <img
                                    src={`${PUBLIC_IMAGES_URL}${product.image}`}
                                    alt={product.name}
                                    class="h-48 w-full object-contain"
                                />
                            </div>
                            <div class="md:col-span-3">
                                <h4
                                    class="my-2 text-base font-bold text-black sm:text-lg"
                                >
                                    {product.name}
                                </h4>
                                <p
                                    class="my-1 text-xs text-[#00000099] sm:text-sm"
                                >
                                    {getLocaleString(lang, "orderCardSKU")}: {product._id}
                                </p>
                                <p
                                    class="my-1 text-xs font-bold text-black sm:text-sm"
                                >
                                    {getLocaleString(
                                        lang,
                                        "orderCardQuantity",
                                    )}: {product.quantity}
                                </p>
                                <p
                                    class="my-1 text-xs font-bold text-[#bf6179] sm:text-sm"
                                >
                                    {getLocaleString(lang, "orderCardPrice")}: {product.price}
                                    {currency}
                                </p>
                            </div>
                        </div>
                        <hr class="mx-[30%] border-gray-200" />
                    {/each}
                    {#each packages as item (item)}
                        <OrderPackageItem data={item} />
                    {/each}
                </div>
            {/if}
            <hr class="border-gray-200" />
            <div class="flex gap-2 text-base sm:text-lg">
                <span class="font-bold text-[#bf6179]">
                    {getLocaleString(lang, "orderCardTotal")}:
                </span>
                <span class="font-bold text-[#bf6179] uppercase">
                    {totalAmount}
                    {currency}
                </span>
            </div>
        </div>
        {#if loading}
            <LoadingOverlay />
        {/if}
    </div>

    {#if confirmCancelModal}
        <ModalContainer closeFunc={closeConfirmCancelModal}>
            <ConfirmCancelOrder closeFunc={closeConfirmCancelModal} />
        </ModalContainer>
    {/if}
{/key}
