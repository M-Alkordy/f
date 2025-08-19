<script>
    import { getContext } from "svelte";
    import CircumMenuBurger from "./icons/CircumMenuBurger.svelte";
    import IcBaselineLocationOn from "./icons/IcBaselineLocationOn.svelte";
    import CircumEdit from "./icons/CircumEdit.svelte";
    import CircumLocationOn from "./icons/CircumLocationOn.svelte";
    import IcBaselinePerson from "./icons/IcBaselinePerson.svelte";
    import SidebarContainer from "./SidebarContainer.svelte";
    import logo from "$lib/assets/images/Logo.png";
    import ModalContainer from "./ModalContainer.svelte";
    import { getLocaleString } from "$lib/locals";
    import Sidebar from "./Sidebar.svelte";
    import AuthenticationModal from "./AuthenticationModal.svelte";
    import ShoppingCountryModal from "./ShoppingCountryModal.svelte";
    import DeliveringCountryModal from "./DeliveringCountryModal.svelte";
    import Search from "./Search.svelte";
    import WishlistLinkContent from "./WishlistLinkContent.svelte";
    import ProfileLinkContent from "./ProfileLinkContent.svelte";
    import CartLinkContent from "./CartLinkContent.svelte";
    import LogoutButtonContent from "./LogoutButtonContent.svelte";
    import NotificationsButton from "./NotificationsButton.svelte";
    import ConfirmLogoutModal from "./ConfirmLogoutModal.svelte";
    import { PUBLIC_API_URL } from "$env/static/public";
    import {
        getLocations,
        getSelectedLocationId,
    } from "$lib/globalState.svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    let {
        shoppingCountries,
        notifications,
        notificationsPagination,
        cartCount,
    } = $props();

    let sidebar = $state(false);
    let authenticationModal = $state(false);
    let shoppingCountryModal = $state(false);
    let deliveringToCountryModal = $state(false);
    let logoutModal = $state(false);

    const lang = getContext("lang");
    const shoppingCountryId = getContext("country_sale_id");
    const token = getContext("token");
    let selectedShoppingCountryId = $state(shoppingCountryId);
    const selectedLocation = $derived(
        getLocations()?.find((i) => i._id === getSelectedLocationId())?.name ??
            "Undefined",
    );
    let loading = $state(false);

    async function changeLang() {
        document.cookie = `lang=${lang === "EN" ? "AR" : "EN"};path=/`;

        loading = true;

        if (token !== "") {
            try {
                await fetch(`${PUBLIC_API_URL}/user/update_profile?isWeb=1`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        language: lang === "EN" ? "AR" : "EN",
                    }),
                });
            } catch (/** @type {any} */ err) {
                loading = false;
                toast.error(err.toString(), {
                    position: "top-end",
                });
            }
        }

        loading = false;
        toast.success(
            getLocaleString(lang, "toastLanguageChangedSuccessfully"),
            {
                position: "top-end",
            },
        );
        window.location.reload();
    }

    function openAuthenticationModal() {
        authenticationModal = true;
    }

    function closeAuthenticationModal() {
        authenticationModal = false;
    }

    function openLogoutModal() {
        logoutModal = true;
    }

    function closeLogoutModal() {
        logoutModal = false;
    }

    function openSidebar() {
        sidebar = true;
    }

    function closeSidebar() {
        sidebar = false;
    }

    function openSoppingCountryModal() {
        shoppingCountryModal = true;
    }

    function closeShoppingCountryModal() {
        shoppingCountryModal = false;
    }

    function openDeliveringToCountryModal() {
        deliveringToCountryModal = true;
    }

    function closeDeliveringToCountryModal() {
        deliveringToCountryModal = false;
    }
</script>

<header>
    <div
        class="flex flex-wrap items-center justify-between gap-2 bg-[#eeeeee] p-2 sm:p-4 xl:flex-nowrap"
    >
        <div
            class="flex min-w-full items-center justify-between sm:justify-center xl:min-w-fit"
        >
            <a class="inline-block h-fit w-fit" href="/">
                <img class="max-w-[13.5rem]" src={logo} alt="logo" />
            </a>
            <div class="flex sm:hidden">
                {#if token !== ""}
                    <NotificationsButton
                        data={notifications}
                        pagination={notificationsPagination}
                        isForSmallScreen={true}
                    />
                {/if}
                <button
                    class="inline-flex cursor-pointer items-center justify-center rounded-[50%] bg-transparent p-2 text-center text-2xl text-[#0000008a] transition-all hover:bg-[#0000000a]"
                    onclick={openSidebar}
                >
                    <CircumMenuBurger />
                </button>
            </div>
        </div>
        <div class="relative isolate">
            <button
                class="relative hidden min-w-16 cursor-pointer items-center justify-center rounded-[10px] bg-white px-2 py-1.5 font-medium text-[#e77f85] uppercase transition-all select-none sm:inline-flex"
                onclick={openSoppingCountryModal}
            >
                <span
                    class="absolute -top-0.5 -right-0.5 -bottom-0.5 -left-0.5 -z-10 rounded-xl bg-linear-[90deg,#bf6179,#e77f85]"
                >
                </span>
                <CircumLocationOn color="#bf6179" />
                <div class="">
                    <p
                        class="block text-[10px] font-normal text-nowrap text-black"
                    >
                        {getLocaleString(lang, "headerShoppingCountry")}
                    </p>
                    <p class="block text-[10px] font-normal text-black">
                        {shoppingCountries.find(
                            (/** @type {{ _id: any; }} */ i) =>
                                i._id === selectedShoppingCountryId,
                        )?.name}
                    </p>
                </div>
            </button>
        </div>
        <Search />
        {#if token !== ""}
            <div class="relative isolate">
                <button
                    class="relative hidden min-w-16 cursor-pointer items-center justify-center rounded-[10px] bg-white px-2 py-1.5 font-medium text-[#e77f85] uppercase transition-all select-none sm:inline-flex"
                    onclick={openDeliveringToCountryModal}
                >
                    <span
                        class="absolute -top-0.5 -right-0.5 -bottom-0.5 -left-0.5 -z-10 rounded-xl bg-linear-[90deg,#bf6179,#e77f85]"
                    >
                    </span>
                    <CircumLocationOn color="#bf6179" />
                    <div class="">
                        <p
                            class="block text-[10px] font-normal text-nowrap text-black"
                        >
                            {getLocaleString(lang, "headerDeliveringTo")}
                        </p>
                        <p
                            class="block w-full max-w-32 truncate overflow-hidden text-[10px] font-normal text-black"
                        >
                            {selectedLocation}
                        </p>
                    </div>
                </button>
            </div>
        {/if}
        {#if token === ""}
            <button
                onclick={openAuthenticationModal}
                class="relative hidden min-w-16 cursor-pointer items-center justify-center rounded-sm bg-linear-[to_top_left,#bf6179_5%,#e77f85_100%] px-2.5 py-1.5 text-sm font-medium text-nowrap text-white shadow-md transition-all sm:inline-flex"
                tabindex="0"
                type="button"
            >
                {getLocaleString(lang, "authenticationSignIn")}
                <span class={lang === "EN" ? "-mr-0.5 ml-2" : "mr-2 -ml-0.5"}>
                    <IcBaselinePerson />
                </span>
            </button>
            <a
                class="relative hidden min-w-16 cursor-pointer items-center justify-center rounded-sm bg-linear-[to_top_left,#bf6179_5%,#e77f85_100%] px-2.5 py-1.5 text-sm font-medium text-nowrap text-white shadow-md transition-all sm:inline-flex"
                type="button"
                href="/admin/signup_seller.php"
                target="_blank"
            >
                {getLocaleString(lang, "authenticationCreateSellerAccount")}
                <span class={lang === "EN" ? "-mr-0.5 ml-2" : "mr-2 -ml-0.5"}>
                    <IcBaselinePerson />
                </span></a
            >
        {/if}
        {#if token !== ""}
            <a
                href="/profile"
                class="hidden hover:text-[#e77f85] sm:inline-block"
            >
                <ProfileLinkContent />
            </a>
        {/if}
        <a href="/wishlist" class="hidden hover:text-[#e77f85] sm:inline-block">
            <WishlistLinkContent />
        </a>
        {#if token !== ""}
            <NotificationsButton
                data={notifications}
                pagination={notificationsPagination}
                isForSmallScreen={false}
            />
        {/if}
        {#if token !== ""}
            <a href="/cart" class="hidden hover:text-[#e77f85] sm:inline-block">
                <CartLinkContent count={cartCount} />
            </a>
        {/if}
        {#if token !== ""}
            <button
                onclick={openLogoutModal}
                class="hidden hover:text-[#e77f85] sm:inline-block"
            >
                <LogoutButtonContent />
            </button>
        {/if}
        <button
            onclick={changeLang}
            class="relative hidden cursor-pointer items-center justify-center rounded-[50%] p-2 text-2xl transition-all hover:bg-[#0000000a] sm:inline-flex"
            tabindex="0"
            type="button"
        >
            <p
                class="text-sm leading-6 font-normal"
                lang={lang === "EN" ? "AR" : "EN"}
            >
                {getLocaleString(lang, "headerLanguageButton")}
            </p>
            {#if loading}
                <LoadingOverlay />
            {/if}
        </button>
        <div class="mt-1 flex flex-col sm:hidden">
            <div class="mb-2 flex items-center gap-2">
                <IcBaselineLocationOn />
                <div class="flex items-center justify-start gap-1 text-sm">
                    <p class="flex items-center gap-1.5 font-semibold">
                        {getLocaleString(lang, "headerShoppingCountry")}
                        {shoppingCountries.find(
                            (/** @type {{ _id: any; }} */ i) =>
                                i._id === selectedShoppingCountryId,
                        )?.name}
                        <button
                            class="cursor-pointer"
                            onclick={openSoppingCountryModal}
                        >
                            <CircumEdit />
                        </button>
                    </p>
                </div>
            </div>
            {#if token !== ""}
                <div
                    class="mb-2 flex max-w-full items-center gap-2 overflow-hidden"
                >
                    <IcBaselineLocationOn />
                    <div class="flex items-center justify-start gap-1 text-sm">
                        <p
                            class="flex max-w-full items-center gap-1.5 truncate overflow-hidden font-semibold"
                        >
                            {getLocaleString(lang, "headerDeliveringTo")}
                            <span class="max-w-32 truncate overflow-hidden">
                                {selectedLocation}
                            </span>
                            <button
                                class="cursor-pointer"
                                onclick={openDeliveringToCountryModal}
                            >
                                <CircumEdit />
                            </button>
                        </p>
                    </div>
                </div>
            {/if}
        </div>
    </div>

    {#if sidebar}
        <SidebarContainer closeFunc={closeSidebar}>
            <Sidebar
                openAuthenticationFunc={openAuthenticationModal}
                changeLangFunc={changeLang}
                logoutFunc={openLogoutModal}
                {loading}
            />
        </SidebarContainer>
    {/if}

    {#if shoppingCountryModal}
        <ModalContainer closeFunc={closeShoppingCountryModal}>
            <ShoppingCountryModal
                closeFunc={closeShoppingCountryModal}
                countries={shoppingCountries}
            />
        </ModalContainer>
    {/if}

    {#if deliveringToCountryModal}
        <ModalContainer closeFunc={closeDeliveringToCountryModal}>
            <DeliveringCountryModal
                closeFunc={closeDeliveringToCountryModal}
                locations={getLocations()}
            />
        </ModalContainer>
    {/if}

    {#if authenticationModal}
        <ModalContainer closeFunc={closeAuthenticationModal}>
            <AuthenticationModal
                closeFunc={closeAuthenticationModal}
                countries={shoppingCountries}
            />
        </ModalContainer>
    {/if}

    {#if logoutModal}
        <ModalContainer closeFunc={closeLogoutModal}>
            <ConfirmLogoutModal closeFunc={closeLogoutModal} />
        </ModalContainer>
    {/if}
</header>
