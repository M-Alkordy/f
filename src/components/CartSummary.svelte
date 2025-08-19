<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext, onMount } from "svelte";
    import ModalContainer from "./ModalContainer.svelte";
    import AddNewAddressModal from "./AddNewAddressModal.svelte";
    import PhTicket from "./icons/PhTicket.svelte";
    import { goto, invalidateAll } from "$app/navigation";
    import { PUBLIC_API_URL } from "$env/static/public";
    import ConfirmCreateOrderModal from "./ConfirmCreateOrderModal.svelte";
    import {
        getSelectedLocationId,
        setCartCount,
        setSelectedLocationId,
    } from "$lib/globalState.svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { data } = $props();
    const lang = getContext("lang");
    const token = getContext("token");

    let products = $derived(data?.products);
    let packages = $derived(data?.packages);
    let country = $derived(data?.country);
    let locations = $derived(data?.locations);

    let selectedAddress = $state(getSelectedLocationId());
    let selectedPaymentMethod = $state();
    let selectedShippingMethod = $state();

    onMount(() => {
        if (locations?.length === 1) {
            selectedAddress = locations[0]._id;
        }
        if (country?.payment_methods?.length === 1) {
            selectedPaymentMethod = country?.payment_methods[0].id;
        }
        // if (country?.shipping_methods?.length === 1) {
        selectedShippingMethod = country?.shipping_methods[0].id;
        // }
    });

    let addAddressModal = $state(false);
    let coupon = $state("");
    let couponDiscountPercentage = $state(0);
    let couponError = $state("");
    let confirmCreateOrderModal = $state(false);
    let loading = $state(false);
    let loadingApplyCoupon = $state(false);

    let noSelectedAddressError = $state(false);
    let noSelectedPaymentMethodError = $state(false);
    let noSelectedShippingMethodError = $state(false);

    function openAddAddressModal() {
        addAddressModal = true;
    }

    function closeAddAddressModal() {
        addAddressModal = false;
    }

    function openConfirmCreateOrderModal() {
        if (!selectedAddress) {
            noSelectedAddressError = true;
        }
        if (!selectedPaymentMethod) {
            noSelectedPaymentMethodError = true;
        }
        if (!selectedShippingMethod) {
            noSelectedShippingMethodError = true;
        }

        if (
            noSelectedAddressError ||
            noSelectedPaymentMethodError ||
            noSelectedShippingMethodError
        ) {
            return;
        }

        confirmCreateOrderModal = true;
    }

    /**
     * @param {boolean|undefined} confirm
     */
    function closeConfirmCreateOrderModal(confirm) {
        confirmCreateOrderModal = false;
        if (confirm) {
            createOrder();
        }
    }

    let shippingTimeMin = $derived(
        country?.shipping_methods.find((/** @type {{ id: string; }} */ i) => {
            return i.id === selectedShippingMethod;
        })?.delivery_time_min ?? 0,
    );
    let shippingTimeMax = $derived(
        country?.shipping_methods.find((/** @type {{ id: string; }} */ i) => {
            return i.id === selectedShippingMethod;
        })?.delivery_time_max ?? 0,
    );

    let currency = $derived(country?.currency ?? "USD");
    let productsSubTotal = $derived(
        products.reduce(
            (
                /** @type {number} */ prev,
                /** @type {{ final_price: number; quantity: number; }} */ curr,
            ) => {
                return prev + curr.final_price * (curr.quantity ?? 1);
            },
            0,
        ),
    );
    let packagesSubTotal = $derived(
        packages.reduce(
            (
                /** @type {number} */ prev,
                /** @type {{ price: number; }} */ curr,
            ) => {
                return prev + curr.price;
            },
            0,
        ),
    );
    let shippingTotal = $derived(
        country?.shipping_methods.find((/** @type {{ id: string; }} */ i) => {
            return i.id === selectedShippingMethod;
        })?.price ?? 0,
    );
    let sum = $derived(productsSubTotal + shippingTotal + packagesSubTotal);
    let couponDiscount = $derived((couponDiscountPercentage * sum) / 100);
    let total = $derived(sum - couponDiscount);

    async function applyCoupon() {
        if (token === "") {
            toast.error(getLocaleString(lang, "toastNoToken"), {
                position: "top-end",
            });
            return;
        }
        if (coupon === "") {
            toast.error(getLocaleString(lang, "toastNoCoupon"), {
                position: "top-end",
            });
            return;
        }

        loadingApplyCoupon = true;

        try {
            const response = await fetch(
                `${PUBLIC_API_URL}/coupons/validateCoupon?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        code: coupon,
                    }),
                },
            );

            if (!response.ok) {
                let data = await response.json();
                couponError = data?.message;
                couponDiscountPercentage = 0;
                loadingApplyCoupon = false;
                toast.error(couponError, {
                    position: "top-end",
                });
            } else {
                let data = await response.json();
                couponError = "";
                couponDiscountPercentage = data?.data?.discountPercentage ?? 0;
                loadingApplyCoupon = false;
                toast.success(
                    getLocaleString(lang, "toastCouponAppliedSuccessfully"),
                    {
                        position: "top-end",
                    },
                );
            }
        } catch (/** @type {any} */ err) {
            loadingApplyCoupon = false;
            toast.error(err.toString(), {
                position: "top-end",
            });
        }
    }

    async function createOrder() {
        if (token === "") {
            toast.error(getLocaleString(lang, "toastNoToken"), {
                position: "top-end",
            });
            return;
        }

        loading = true;
        let data;

        try {
            const response = await fetch(
                `${PUBLIC_API_URL}/orders/createOrder?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        shippingAddressId: selectedAddress,
                        paymentMethod: selectedPaymentMethod,
                        shippingMethod: selectedShippingMethod,
                        coupon: coupon,
                    }),
                },
            );
            data = await response.json();
        } catch (/** @type {any} */ err) {
            loading = false;
            toast.error(err.toString(), {
                position: "top-end",
            });
        }

        if (!data?.success) {
            loading = false;
            toast.error(
                data?.message ??
                    getLocaleString(lang, "toastSomethingWentWrong"),
                {
                    position: "top-end",
                },
            );
        } else {
            await invalidateAll();
            setCartCount(0);
            loading = false;
            toast.success(
                getLocaleString(lang, "toastOrderCreatedSuccessfully"),
                {
                    position: "top-end",
                },
            );
            goto("/orders");
        }
    }
</script>

<div>
    <h3 class="mb-6 text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "cartOrderSummary")}
    </h3>
    <hr class="my-2 border-gray-300" />

    <div class="relative my-6 space-y-6">
        <div class="text-xs sm:text-sm">
            <p class="mb-2 font-bold">
                • {getLocaleString(lang, "cartDeliverTo")}
            </p>

            <select
                bind:value={selectedAddress}
                class="w-full rounded-lg border border-gray-300 bg-white p-2.5 focus:border-[#e77f85] focus:outline-none"
                onchange={() => {
                    noSelectedAddressError = false;
                    setSelectedLocationId(selectedAddress);
                }}
                required
            >
                {#if !selectedAddress}
                    <option value="" class="text-gray-400">
                        {getLocaleString(lang, "cartChooseALocation")}
                    </option>
                {/if}
                {#each locations as location (location._id)}
                    <option class="text-wrap" value={location._id}>
                        {location.name}, {location.country}, {location.city},
                        {location.state}, {location.address}
                    </option>
                {/each}
            </select>

            {#if noSelectedAddressError}
                <p class="mt-2 px-2 font-normal text-red-600">
                    {getLocaleString(lang, "cartNoSelectedAddressErrorMessage")}
                </p>
            {/if}

            <button
                onclick={openAddAddressModal}
                class="m-2 cursor-pointer text-sm font-bold text-[#e77f85] hover:text-[#bf6179]"
            >
                {getLocaleString(lang, "profileAddLocation")}
            </button>
        </div>

        <div class="text-xs sm:text-sm">
            <p class="mb-2 font-bold">
                • {getLocaleString(lang, "cartPaymentMethod")}
            </p>

            <select
                bind:value={selectedPaymentMethod}
                class="w-full rounded-lg border border-gray-300 bg-white p-2.5 focus:border-[#e77f85] focus:outline-none"
                onchange={() => {
                    noSelectedPaymentMethodError = false;
                }}
                required
            >
                {#if !selectedPaymentMethod}
                    <option value="">
                        {getLocaleString(lang, "cartChooseAPaymentMethod")}
                    </option>
                {/if}
                {#each country.payment_methods as method (method.id)}
                    <option class="text-wrap" value={method.id}>
                        {method.name}
                    </option>
                {/each}
            </select>

            {#if noSelectedPaymentMethodError}
                <p class="mt-2 px-2 font-normal text-red-600">
                    {getLocaleString(
                        lang,
                        "cartNoSelectedPaymentMethodErrorMessage",
                    )}
                </p>
            {/if}
        </div>

        <!--  <div class="text-xs sm:text-sm">
            <p class="mb-2 font-bold">
                • {getLocaleString(lang, "cartShippingMethod")}
            </p>

            <select
                bind:value={selectedShippingMethod}
                class="w-full rounded-lg border border-gray-300 bg-white p-2.5 focus:border-[#e77f85] focus:outline-none"
                onchange={() => {
                    noSelectedShippingMethodError = false;
                }}
                required
            >
                {#if !selectedShippingMethod}
                    <option value="">
                        {getLocaleString(lang, "cartChooseAShippingMethod")}
                    </option>
                {/if}
                {#each country.shipping_methods as method}
                    <option class="text-wrap" value={method.id}>
                        {method.name}
                    </option>
                {/each}
            </select>

            {#if noSelectedShippingMethodError}
                <p class="mt-2 px-2 font-normal text-red-600">
                    {getLocaleString(
                        lang,
                        "cartNoSelectedShippingMethodErrorMessage",
                    )}
                </p>
            {/if}
        </div> -->

        <div class="text-xs sm:text-sm">
            <div
                class="relative flex w-full items-center justify-between gap-2 overflow-hidden rounded-lg border border-gray-300 bg-white focus-within:border-[#e77f85] focus:outline-none"
            >
                <div
                    class="grid grid-flow-col items-center gap-2 overflow-hidden p-2.5"
                >
                    <PhTicket class="text-gray-600" />
                    <input
                        bind:value={coupon}
                        class="border-none text-base outline-none"
                        placeholder={getLocaleString(lang, "cartCouponCode")}
                        type="text"
                        name="coupon"
                        id="coupon"
                        required
                    />
                </div>
                <button
                    class="h-[40px] w-[25%] cursor-pointer bg-[#e77f85] px-2 text-white uppercase hover:bg-[#bf6179]"
                    onclick={applyCoupon}
                >
                    {getLocaleString(lang, "cartCouponApply")}
                </button>

                {#if loadingApplyCoupon}
                    <LoadingOverlay />
                {/if}
            </div>

            <p class="mt-2 px-2 font-normal text-red-600">{couponError}</p>
        </div>

        <div class="my-2 flex items-center justify-between text-xs sm:text-sm">
            <span class="text-[#00000099]">
                {getLocaleString(lang, "cartSummaryDeliveryTime")}
            </span>
            <span class="font-bold text-[#00000099]">
                {getLocaleString(lang, "cartSummaryDeliveryTimeFrom")}
                {shippingTimeMin}
                {getLocaleString(lang, "cartSummaryDeliveryTimeTo")}
                {shippingTimeMax}
                {getLocaleString(lang, "cartSummaryDeliveryTimeUnit")}
            </span>
        </div>
        <hr class="border-gray-300" />

        <div class="my-4 text-xs sm:text-sm">
            <div class="my-2 flex items-center justify-between">
                <span class="text-[#00000099]">
                    {getLocaleString(lang, "cartProductsSubtotal")} ({products?.length}
                    {getLocaleString(lang, "cartItems")})
                </span>
                <span class="font-bold text-[#00000099]">
                    {productsSubTotal}
                    <span class="uppercase">
                        {currency}
                    </span>
                </span>
            </div>
            <div class="my-2 flex items-center justify-between">
                <span class="text-[#00000099]">
                    {getLocaleString(lang, "cartPackagesSubtotal")} ({packages?.length}
                    {getLocaleString(lang, "cartItems")})
                </span>
                <span class="font-bold text-[#00000099]">
                    {packagesSubTotal}
                    <span class="uppercase">
                        {currency}
                    </span>
                </span>
            </div>

            <div class="my-2 flex items-center justify-between">
                <span class="text-[#00000099]">
                    {getLocaleString(lang, "cartShipping")}
                </span>
                <span class="font-bold text-[#00000099]">
                    {shippingTotal}
                    <span class="uppercase">
                        {currency}
                    </span>
                </span>
            </div>

            <div class="my-2 flex items-center justify-between">
                <span class="text-[#00000099]">
                    {getLocaleString(lang, "cartDiscountPercentage")}
                </span>
                <span class="font-bold text-[#00000099]">
                    {couponDiscountPercentage}%
                </span>
            </div>

            <div
                class="my-2 flex items-center justify-between text-lg sm:text-xl"
            >
                <span class="font-bold text-black">
                    {getLocaleString(lang, "cartTotal")}
                </span>
                <span class="font-bold">
                    {total}
                    <span class="uppercase">
                        {currency}
                    </span>
                </span>
            </div>

            <button
                class="w-full cursor-pointer rounded-lg bg-[#e77f85] px-4 py-2.5 text-xs font-bold text-white uppercase transition-colors hover:bg-[#bf6179] sm:text-sm"
                onclick={openConfirmCreateOrderModal}
                disabled={products?.length < 1 && packages?.length < 1}
            >
                {getLocaleString(lang, "cartProceedToCheckout")}
            </button>
        </div>

        {#if loading}
            <LoadingOverlay />
        {/if}
    </div>
</div>

{#if addAddressModal}
    <ModalContainer closeFunc={closeAddAddressModal}>
        <AddNewAddressModal closeFunc={closeAddAddressModal} />
    </ModalContainer>
{/if}

{#if confirmCreateOrderModal}
    <ModalContainer closeFunc={closeConfirmCreateOrderModal}>
        <ConfirmCreateOrderModal closeFunc={closeConfirmCreateOrderModal} />
    </ModalContainer>
{/if}
