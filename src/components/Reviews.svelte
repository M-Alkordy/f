<script>
    import { getContext } from "svelte";
    import Stars from "./Stars.svelte";
    import MaterialSymbolsAccountCircleFull from "./icons/MaterialSymbolsAccountCircleFull.svelte";
    import EditableStars from "./EditableStars.svelte";
    import { PUBLIC_API_URL } from "$env/static/public";
    import { invalidateAll } from "$app/navigation";
    import { getLocaleString } from "$lib/locals";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { reviewAbility, data, /*pagination,*/ productId } = $props();
    const lang = getContext("lang");
    const token = getContext("token");
    const id = getContext("id");

    let yourRating = $state(0);
    let yourReview = $state("");

    let reviewsAverage = $derived(
        data.reduce(
            (
                /** @type {number} */ prev,
                /** @type {{ rating: number; }} */ curr,
            ) => prev + curr.rating,
            0,
        ) / (data?.length ?? 1),
    );
    let loading = $state(false);

    async function submitReview() {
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
                `${PUBLIC_API_URL}/reviews/addReview?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        productId: productId,
                        rating: yourRating,
                        comment: yourReview,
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
            return;
        } else {
            await invalidateAll();
            yourRating = 0;
            yourReview = "";
            loading = false;
            toast.success(
                getLocaleString(lang, "toastReviewSubmittedSuccessfully"),
                {
                    position: "top-end",
                },
            );
        }
    }

    async function editReview() {
        // TODO: editReview api endpoint not available yet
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
                `${PUBLIC_API_URL}/reviews/editReview?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        productId: productId,
                        rating: yourRating,
                        comment: yourReview,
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
            return;
        } else {
            await invalidateAll();
            yourRating = 0;
            yourReview = "";
            loading = false;
            toast.success(
                getLocaleString(lang, "toastReviewEditedSuccessfully"),
                {
                    position: "top-end",
                },
            );
        }
    }
</script>

<div class="flex flex-col gap-8 md:flex-row">
    <div>
        <h3 class="my-4 text-lg font-bold text-[#e77f85] sm:text-xl">
            {getLocaleString(lang, "productDetailsProductReviews")}
        </h3>
        {#if data?.length > 0}
            <div class="text-3xl">
                <Stars filledCount={reviewsAverage} />
            </div>
            <p class="text-xs text-gray-500 sm:text-sm">
                {getLocaleString(lang, "productDetailsBy")}
                <span>{data.length}</span>
                {getLocaleString(lang, "productDetailsUsers")}
            </p>
        {:else}
            <p class="text-xs text-gray-500 sm:text-sm">
                {getLocaleString(lang, "productDetailsNoReviewsYet")}
            </p>
        {/if}
    </div>

    <div class="grow">
        {#if reviewAbility.can || reviewAbility.has}
            <div class="relative rounded-lg bg-[#f0f0f0] px-4 py-6">
                <h5 class="text-sm font-bold text-[#e77f85] sm:text-base">
                    {#if reviewAbility.has}
                        {getLocaleString(lang, "productDetailsEditYourReview")}
                    {:else if reviewAbility.can}
                        {getLocaleString(lang, "productDetailsAddAReview")}
                    {/if}
                </h5>
                <p
                    class="flex items-center gap-4 text-sm font-bold sm:text-base"
                >
                    {getLocaleString(lang, "productDetailsYourRating")}:
                    <span class="text-lg sm:text-xl">
                        <EditableStars
                            filledCount={yourRating}
                            updateFunc={(/** @type {number} */ num) => {
                                yourRating = num;
                            }}
                        />
                    </span>
                </p>
                <textarea
                    bind:value={yourReview}
                    name="review"
                    id="review"
                    placeholder={getLocaleString(
                        lang,
                        "productDetailsShareYourExperience",
                    )}
                    class="w-full resize-none rounded-sm bg-white px-2 py-4 text-sm focus-within:outline focus-within:outline-[#e77f85] hover:outline hover:outline-[#e77f85] sm:text-base"
                    rows={4}
                >
                </textarea>
                <div class="mt-2 flex justify-end">
                    <button
                        class="min-w-16 cursor-pointer items-center justify-center rounded-sm bg-linear-[to_top_left,#bf6179_5%,#e77f85_100%] px-2.5 py-1.5 text-xs font-medium text-nowrap text-white shadow-md transition-all hover:shadow-lg sm:inline-flex sm:text-sm"
                        onclick={reviewAbility.has ? editReview : submitReview}
                    >
                        {#if reviewAbility.has}
                            {getLocaleString(lang, "productDetailsEdit")}
                        {:else if reviewAbility.can}
                            {getLocaleString(lang, "productDetailsSubmit")}
                        {/if}
                    </button>
                </div>
                {#if loading}
                    <LoadingOverlay />
                {/if}
            </div>
        {/if}

        {#if data?.length > 0}
            <h3 class="my-4 text-lg font-bold text-[#e77f85] sm:text-xl">
                {getLocaleString(
                    lang,
                    "productDetailsExperienceSharedByOurCustomers",
                )}
            </h3>
            <ul>
                {#each data as review (review)}
                    <li
                        class={`my-2 flex w-full flex-col gap-4 rounded-lg border ${review.user._id === id ? "border-[#bf6179] bg-[#bf617910]" : "border-gray-300"} p-6 shadow-lg transition-all hover:scale-105 hover:shadow-xl`}
                    >
                        <div class="flex items-center gap-4">
                            <div
                                class="rounded-full bg-gray-300 p-1 text-4xl text-white"
                            >
                                <MaterialSymbolsAccountCircleFull />
                            </div>
                            <div>
                                <h4
                                    class="text-sm font-bold text-[#bf6179] sm:text-base"
                                >
                                    {review.user.name}
                                    <small>
                                        {review.user._id === id ? `(You)` : ""}
                                    </small>
                                </h4>
                                <div class="text-base sm:text-lg">
                                    <Stars filledCount={review.rating} />
                                </div>
                            </div>
                        </div>
                        <p class="mx-8 my-4 text-xs sm:text-sm">
                            {review.comment}
                        </p>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>
</div>
