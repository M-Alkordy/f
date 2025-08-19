<script>
    import signInImage from "$lib/assets/images/signInImg.png";
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import Fa6RegularEye from "./icons/Fa6RegularEye.svelte";
    import Fa6RegularEyeSlash from "./icons/Fa6RegularEyeSlash.svelte";
    import IonMdClose from "./icons/IonMdClose.svelte";
    import AdvancedPhoneInput from "./AdvancedPhoneInput.svelte";
    import { PUBLIC_API_URL } from "$env/static/public";
    import LoadingOverlay from "./LoadingOverlay.svelte";
    import toast from "svelte-french-toast";

    let { closeFunc, countries } = $props();

    /**
     * @type {any[]}
     */
    let singInErrors = $state([]);
    let singInEmail = $state("");
    let singInPassword = $state("");

    /**
     * @type {any[]}
     */
    let singUpErrors = $state([]);
    let singUpName = $state("");
    let singUpEmail = $state("");
    let singUpPhone = $state("");
    let singUpPassword = $state("");
    let singUpCountrySaleId = $state("");
    let signUpLanguage = $state("");
    let singUpInfluencerAccount = $state(false);
    let singUpInCoupon = $state("");

    let loading = $state(false);

    /**
     * @param {string} val
     */
    function updatePhone(val) {
        singUpPhone = val;
    }

    const lang = getContext("lang");

    let isSignIn = $state(true);
    let showPassword = $state(false);

    function gotoSignUp() {
        isSignIn = false;
    }

    function gotoSignIn() {
        isSignIn = true;
    }

    function toggleShowPassword() {
        showPassword = !showPassword;
    }

    /**
     * @param {any} e
     */
    async function handleSignInSubmit(e) {
        e?.preventDefault();
        singInErrors = [];

        loading = true;

        let data;
        try {
            const response = await fetch(
                `${PUBLIC_API_URL}/user/login?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        lang,
                    },
                    body: JSON.stringify({
                        email: singInEmail,
                        password: singInPassword,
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
            singInErrors = [data?.message, ...(data?.errors ?? [])];
            loading = false;
            toast.error(singInErrors.toString(), {
                position: "top-end",
            });
            return;
        }

        loading = false;
        toast.success(getLocaleString(lang, "toastLoggedInSuccessfully"), {
            position: "top-end",
        });

        document.cookie = `token=${data.data.token};path=/`;
        document.cookie = `id=${data.data._id};path=/`;
        document.cookie = `country_sale_id=${data.data.Country_sale_id};path=/`;
        window.location.reload();
    }

    /**
     * @param {any} e
     */
    async function handleSignUpSubmit(e) {
        e?.preventDefault();
        singUpErrors = [];

        loading = true;

        let data;
        try {
            const response = await fetch(
                `${PUBLIC_API_URL}/user/register?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        lang,
                    },
                    body: JSON.stringify({
                        name: singUpName,
                        email: singUpEmail,
                        phone: singUpPhone,
                        language: lang,
                        Country_sale_id: singUpCountrySaleId,
                        password: singUpPassword,
                        isInfluencer: singUpInfluencerAccount,
                        couponCode: singUpInCoupon,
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
            singUpErrors = [data?.message, ...(data?.errors ?? [])];
            loading = false;
            toast.error(singUpErrors.toString(), {
                position: "top-end",
            });
            return;
        }

        loading = false;
        toast.success(
            getLocaleString(lang, "toastAccountCreatedSuccessfully"),
            {
                position: "top-end",
            },
        );

        document.cookie = `token=${data.data.token};path=/`;
        document.cookie = `id=${data.data._id};path=/`;
        document.cookie = `country_sale_id=${data.data.Country_sale_id};path=/`;
        window.location.reload();
    }
</script>

<div
    class="grid w-[900px] max-w-full grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2"
>
    <div class="overflow-y-auto">
        <h5 class="flex items-center px-8 py-6 text-lg font-bold sm:text-xl">
            {#if isSignIn}
                {getLocaleString(lang, "authenticationSignIn")}
            {:else}
                {getLocaleString(lang, "authenticationSignUp")}
            {/if}
        </h5>
        {#if isSignIn}
            <form
                method="post"
                class="relative flex max-h-[80vh] flex-col overflow-auto px-6 py-5"
                onsubmit={handleSignInSubmit}
            >
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="email">
                        {getLocaleString(lang, "authenticationEmail")}
                    </label>
                    <div
                        class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
                    >
                        <input
                            bind:value={singInEmail}
                            class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                            type="email"
                            name="email"
                            id="email"
                            placeholder={getLocaleString(
                                lang,
                                "authenticationEmail",
                            )}
                            autocomplete="email"
                            required
                        />
                    </div>
                    <p class=" font-normal text-red-600"></p>
                </div>
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="password">
                        {getLocaleString(lang, "authenticationPassword")}
                    </label>
                    <div
                        class="relative cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
                    >
                        <input
                            bind:value={singInPassword}
                            class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            id="password"
                            placeholder={getLocaleString(
                                lang,
                                "authenticationPassword",
                            )}
                            autocomplete="current-password"
                            required
                        />
                        <button
                            type="button"
                            class={`absolute ${lang === "EN" ? "right-0" : "left-0"} aspect-square h-full cursor-pointer rounded-[50%] p-3 text-[#0000008a]`}
                            onclick={toggleShowPassword}
                        >
                            {#if showPassword}
                                <Fa6RegularEyeSlash />
                            {:else}
                                <Fa6RegularEye />
                            {/if}
                        </button>
                    </div>
                    <p class=" font-normal text-red-600"></p>
                </div>
                {#if singInErrors?.length > 0}
                    <ul class="my-4 text-xs sm:text-sm">
                        {#each singInErrors as err (err)}
                            <li class=" font-normal text-red-600">{err}</li>
                        {/each}
                    </ul>
                {/if}
                <input
                    class="relative mt-6 mb-4 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-sm bg-[#bf6179] px-4 py-1.5 align-middle text-base leading-6 font-medium text-white uppercase shadow-md"
                    type="submit"
                    value={getLocaleString(lang, "authenticationSignIn")}
                />
                <a
                    class="relative mb-4 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-sm bg-[#bf6179] px-4 py-1.5 align-middle text-xs leading-6 font-medium text-white uppercase shadow-md sm:text-sm"
                    href="/admin/signup_seller.php"
                >
                    {getLocaleString(lang, "authenticationCreateSellerAccount")}
                </a>
                <p
                    class="text-center text-xs font-bold text-[#bf6179] sm:text-sm"
                >
                    {getLocaleString(lang, "authenticationDontHaveAnAccount")}
                    <button
                        type="button"
                        class="cursor-pointer px-1 py-1.5 uppercase hover:bg-[#e77f850a]"
                        onclick={gotoSignUp}
                    >
                        {getLocaleString(lang, "authenticationSignUp")}
                    </button>
                </p>

                {#if loading}
                    <LoadingOverlay />
                {/if}
            </form>
        {:else}
            <form
                method="post"
                class="relative flex max-h-[80vh] flex-col overflow-auto px-6 py-5"
                onsubmit={handleSignUpSubmit}
            >
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="full-name">
                        {getLocaleString(lang, "authenticationFullName")}
                    </label>
                    <div
                        class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
                    >
                        <input
                            bind:value={singUpName}
                            class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                            type="text"
                            name="full-name"
                            id="full-name"
                            placeholder={getLocaleString(
                                lang,
                                "authenticationFullName",
                            )}
                            autocomplete="name"
                            required
                        />
                    </div>
                    <p class=" font-normal text-red-600"></p>
                </div>
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="email">
                        {getLocaleString(lang, "authenticationEmail")}
                    </label>
                    <div
                        class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
                    >
                        <input
                            bind:value={singUpEmail}
                            class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                            type="email"
                            name="email"
                            id="email"
                            placeholder={getLocaleString(
                                lang,
                                "authenticationEmail",
                            )}
                            autocomplete="email"
                            required
                        />
                    </div>
                    <p class=" font-normal text-red-600"></p>
                </div>
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="phone">
                        {getLocaleString(lang, "authenticationPhone")}
                    </label>
                    <AdvancedPhoneInput setterFunc={updatePhone} />
                    <p class=" font-normal text-red-600"></p>
                </div>
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="password">
                        {getLocaleString(lang, "authenticationPassword")}
                    </label>
                    <div
                        class="relative cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
                    >
                        <input
                            bind:value={singUpPassword}
                            class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            id="password"
                            placeholder={getLocaleString(
                                lang,
                                "authenticationPassword",
                            )}
                            autocomplete="current-password"
                            required
                        />
                        <button
                            type="button"
                            class={`absolute ${lang === "EN" ? "right-0" : "left-0"} aspect-square h-full cursor-pointer rounded-[50%] p-3 text-[#0000008a]`}
                            onclick={toggleShowPassword}
                        >
                            {#if showPassword}
                                <Fa6RegularEyeSlash />
                            {:else}
                                <Fa6RegularEye />
                            {/if}
                        </button>
                    </div>
                    <p class=" font-normal text-red-600"></p>
                </div>
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="shopping-country">
                        {getLocaleString(
                            lang,
                            "authenticationCustomizeOffersBasedOnCountry",
                        )}
                    </label>
                    <select
                        name="shopping-country"
                        id="shopping-country"
                        class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 transition-all outline-none focus:border-[#e77f85]"
                        bind:value={singUpCountrySaleId}
                    >
                        {#each countries as country (country._id)}
                            <option
                                value={country._id}
                                selected={country._id === singUpCountrySaleId}
                            >
                                {country.name}
                            </option>
                        {/each}
                    </select>
                    <p class=" font-normal text-red-600"></p>
                </div>
                <div class="text-xs sm:text-sm">
                    <label class="my-4 block font-bold" for="language">
                        {getLocaleString(
                            lang,
                            "authenticationCustomizeLanguage",
                        )}
                    </label>
                    <select
                        name="language"
                        id="language"
                        class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 transition-all outline-none focus:border-[#e77f85]"
                        bind:value={signUpLanguage}
                    >
                        <option value="AR" selected={true}> العربية </option>
                        <option value="EN"> English </option>
                    </select>
                    <p class=" font-normal text-red-600"></p>
                </div>
                <div class="text-xs sm:text-sm">
                    <label
                        class="my-4 flex gap-4 font-bold"
                        for="influencer-account"
                    >
                        {getLocaleString(
                            lang,
                            "authenticationInfluencerAccount",
                        )}
                        <div
                            class="flex cursor-pointer flex-row-reverse items-center justify-between text-xl"
                        >
                            <div
                                class={`flex h-5 w-14 items-center rounded-full border border-gray-300 bg-[#e77f85] ${!singUpInfluencerAccount ? "bg-gray-300" : "flex-row-reverse"}`}
                            >
                                <div
                                    class="aspect-square w-[45%] rounded-full border border-gray-300 bg-white"
                                ></div>
                            </div>
                            <input
                                bind:checked={singUpInfluencerAccount}
                                type="checkbox"
                                class="text-base"
                                name="influencer-account"
                                id="influencer-account"
                                hidden
                            />
                        </div>
                    </label>
                    <p class=" font-normal text-red-600"></p>
                </div>
                {#if singUpInfluencerAccount}
                    <div class="text-xs sm:text-sm">
                        <label class="my-4 block font-bold" for="coupon">
                            {getLocaleString(lang, "authenticationCoupon")}
                        </label>
                        <div
                            class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
                        >
                            <input
                                bind:value={singUpInCoupon}
                                class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                                type="text"
                                name="coupon"
                                id="coupon"
                                placeholder={getLocaleString(
                                    lang,
                                    "authenticationCoupon",
                                )}
                                autocomplete="off"
                                required
                            />
                        </div>
                        <p class=" font-normal text-red-600"></p>
                    </div>
                {/if}
                {#if singUpErrors?.length > 0}
                    <ul class="my-4 text-xs sm:text-sm">
                        {#each singUpErrors as err (err)}
                            <li class=" font-normal text-red-600">{err}</li>
                        {/each}
                    </ul>
                {/if}
                <input
                    class="relative mt-6 mb-4 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-sm bg-[#bf6179] px-4 py-1.5 align-middle text-base leading-6 font-medium text-white uppercase shadow-md"
                    type="submit"
                    value={getLocaleString(lang, "authenticationSignUp")}
                />
                <a
                    class="relative mb-4 inline-flex w-full min-w-16 cursor-pointer items-center justify-center rounded-sm bg-[#bf6179] px-4 py-1.5 align-middle text-xs leading-6 font-medium text-white uppercase shadow-md sm:text-sm"
                    href="/admin/signup_seller.php"
                >
                    {getLocaleString(lang, "authenticationCreateSellerAccount")}
                </a>
                <p
                    class="text-center text-xs font-bold text-[#bf6179] sm:text-sm"
                >
                    {getLocaleString(
                        lang,
                        "authenticationAlreadyHaveAnAccount",
                    )}
                    <button
                        type="button"
                        class="cursor-pointer px-1 py-1.5 uppercase hover:bg-[#e77f850a]"
                        onclick={gotoSignIn}
                    >
                        {getLocaleString(lang, "authenticationSignIn")}
                    </button>
                </p>

                {#if loading}
                    <LoadingOverlay />
                {/if}
            </form>
        {/if}
    </div>
    <div
        style="background-image: url({signInImage});"
        class="relative hidden bg-cover bg-no-repeat md:block"
    >
        <button
            class="absolute end-0 top-0 m-2 cursor-pointer text-2xl text-white"
            onclick={closeFunc}
        >
            <IonMdClose />
        </button>
    </div>
</div>
