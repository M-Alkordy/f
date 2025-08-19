<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import SimpleIconsHey from "../../components/icons/SimpleIconsHey.svelte";
    import FaSolidEnvelope from "../../components/icons/FaSolidEnvelope.svelte";
    import FaSolidPhone from "../../components/icons/FaSolidPhone.svelte";
    import FaSolidUser from "../../components/icons/FaSolidUser.svelte";
    import FaSolidPlus from "../../components/icons/FaSolidPlus.svelte";
    import IcBaselinePerson from "../../components/icons/IcBaselinePerson.svelte";
    import RiLockPasswordLine from "../../components/icons/RiLockPasswordLine.svelte";
    import RiBox3Line from "../../components/icons/RiBox3Line.svelte";
    import CircumEdit from "../../components/icons/CircumEdit.svelte";
    import IonMdLogOut from "../../components/icons/IonMdLogOut.svelte";
    import MdiDeleteOutline from "../../components/icons/MdiDeleteOutline.svelte";
    import no_loc_img from "$lib/assets/images/no-loc.png";
    import myOrdersImg from "$lib/assets/images/myordersImg.webp";
    import ModalContainer from "../../components/ModalContainer.svelte";
    import UpdateProfileModal from "../../components/UpdateProfileModal.svelte";
    import ConfirmLogoutModal from "../../components/ConfirmLogoutModal.svelte";
    import ChangePasswordModal from "../../components/ChangePasswordModal.svelte";
    import AddNewAddressModal from "../../components/AddNewAddressModal.svelte";
    import EditAddressModal from "../../components/EditAddressModal.svelte";
    import DeleteAddressModal from "../../components/DeleteAddressModal.svelte";
    import UpdateToInfluencerModal from "../../components/UpdateToInfluencerModal.svelte";

    const { data } = $props();
    let profile = $state(data?.profile);

    const lang = getContext("lang");

    let logoutModal = $state(false);
    let editInformationModal = $state(false);
    let changePasswordModal = $state(false);
    let addAddressModal = $state(false);
    let editAddressModal = $state(false);
    let deleteAddressModal = $state(false);
    let updateToInfluencerModal = $state(false);

    let selectedLocationIndex = $state(-1);

    function openLogoutModal() {
        logoutModal = true;
    }

    function closeLogoutModal() {
        logoutModal = false;
    }

    function openEditInformationModal() {
        editInformationModal = true;
    }

    function closeEditInformationModal() {
        editInformationModal = false;
    }

    function openChangePasswordModal() {
        changePasswordModal = true;
    }

    function closeChangePasswordModal() {
        changePasswordModal = false;
    }

    function openAddAddressModal() {
        addAddressModal = true;
    }

    function closeAddAddressModal() {
        addAddressModal = false;
    }

    /**
     * @param {number} index
     */
    function openEditAddressModal(index) {
        selectedLocationIndex = index;
        editAddressModal = true;
    }

    function closeEditAddressModal() {
        selectedLocationIndex = -1;
        editAddressModal = false;
    }

    /**
     * @param {number} index
     */
    function openDeleteAddressModal(index) {
        selectedLocationIndex = index;
        deleteAddressModal = true;
    }

    function closeDeleteAddressModal() {
        selectedLocationIndex = -1;
        deleteAddressModal = false;
    }

    function openUpdateToInfluencerModal() {
        updateToInfluencerModal = true;
    }

    function closeUpdateToInfluencerModal() {
        updateToInfluencerModal = false;
    }
</script>

<div class="my-4 mt-8 flex flex-col gap-4 px-4">
    <div class="flex items-center gap-1">
        <SimpleIconsHey class="text-2xl" />
        <h1 class="text-xl font-bold sm:text-2xl">
            {getLocaleString(lang, "profileHello")}
            {profile?.name}
        </h1>
    </div>
    <p class="mb-4 text-sm text-gray-500 sm:text-base">
        {getLocaleString(lang, "profileWeAreGlad")}
    </p>

    <div class="my-4 flex flex-col gap-4 lg:grid lg:grid-cols-3">
        <!-- Basic Info Section -->
        <div class="flex flex-col rounded-lg bg-white p-5 shadow-md">
            <h2 class="mb-4 text-lg font-bold text-[#bf6179] sm:text-xl">
                {getLocaleString(lang, "profileBasicInformation")}
            </h2>
            <div class="flex flex-col gap-6 text-sm sm:text-base">
                <div class="flex flex-nowrap items-center gap-2">
                    <FaSolidUser class="text-gray-600" />
                    <span class="">
                        <strong>{getLocaleString(lang, "profileName")}:</strong>
                        {profile?.name}
                    </span>
                </div>
                <div class="flex flex-nowrap items-center gap-2">
                    <FaSolidEnvelope class="text-gray-600" />
                    <span>
                        <strong>{getLocaleString(lang, "profileEmail")}:</strong
                        >
                        {profile?.email}
                    </span>
                </div>
                <div class="flex flex-nowrap items-center gap-2">
                    <FaSolidPhone class="text-gray-600" />
                    <span>
                        <strong
                            >{getLocaleString(
                                lang,
                                "profilePhoneNumber",
                            )}:</strong
                        >
                        {profile?.phone}
                    </span>
                </div>
            </div>
            <hr class="my-4 border-gray-300" />
            <div
                class="mt-auto flex flex-col items-center justify-between text-xs sm:flex-row sm:text-sm"
            >
                <button
                    class="flex cursor-pointer items-center gap-1 p-2 font-bold text-black uppercase hover:bg-[#e77f850a] hover:text-[#e77f85]"
                    onclick={openChangePasswordModal}
                >
                    <RiLockPasswordLine class="text-xl" />
                    {getLocaleString(lang, "profileChangePassword")}
                </button>
                <button
                    class="flex cursor-pointer items-center gap-1 p-2 font-bold text-black uppercase hover:bg-[#e77f850a] hover:text-[#e77f85]"
                    onclick={openEditInformationModal}
                >
                    <CircumEdit class="text-xl" />
                    {getLocaleString(lang, "profileEditInformation")}
                </button>
                <button
                    class="flex cursor-pointer items-center gap-1 p-2 font-bold text-red-700 uppercase hover:bg-[#e77f850a] hover:text-red-800"
                    onclick={openLogoutModal}
                >
                    <IonMdLogOut class="text-xl" />
                    {getLocaleString(lang, "profileLogout")}
                </button>
            </div>
        </div>

        <!-- Locations Section -->
        <div class="flex flex-col rounded-lg bg-white p-5 shadow-md">
            <h2 class="mb-4 text-lg font-bold text-[#bf6179] sm:text-xl">
                {getLocaleString(lang, "profileMyLocations")}
            </h2>
            <div class="grow lg:max-h-[30dvh]">
                {#if data?.profile?.locations?.length > 0}
                    <ul
                        class="flex max-h-full flex-col gap-4 overflow-y-auto px-1"
                    >
                        {#each data?.profile?.locations as location, idx (idx)}
                            <li
                                class="flex items-center justify-between border-b border-gray-300 p-4"
                            >
                                <div class="truncate overflow-hidden">
                                    <h3 class="text-sm font-bold sm:text-base">
                                        {location.name}
                                    </h3>
                                    <p class="text-xs text-gray-600 sm:text-sm">
                                        {location.address}
                                    </p>
                                </div>
                                <div class="flex gap-2">
                                    <button
                                        class="cursor-pointer rounded-lg bg-gray-100 p-2 hover:bg-gray-200"
                                        onclick={() =>
                                            openEditAddressModal(idx)}
                                    >
                                        <CircumEdit class="text-xl" />
                                    </button>
                                    <button
                                        class="cursor-pointer rounded-lg bg-red-100 stroke-red-300 p-2 hover:bg-red-200"
                                        onclick={() =>
                                            openDeleteAddressModal(idx)}
                                    >
                                        <MdiDeleteOutline class="text-xl" />
                                    </button>
                                </div>
                            </li>
                        {/each}
                    </ul>
                {:else}
                    <div
                        class="flex flex-1 flex-col items-center justify-center gap-4"
                    >
                        <img
                            src={no_loc_img}
                            alt="No Locations"
                            class="max-w-[100px]"
                        />
                        <p
                            class="text-center text-sm text-gray-600 sm:text-base"
                        >
                            {getLocaleString(
                                lang,
                                "profileYouDoNotHaveAnyLocationsYet",
                            )}
                        </p>
                    </div>
                {/if}
            </div>
            <button
                class="mt-4 flex cursor-pointer items-center justify-center gap-1 rounded-lg px-4 py-2 text-xs font-bold uppercase hover:bg-[#e77f850a] sm:text-sm"
                onclick={openAddAddressModal}
            >
                <FaSolidPlus class="text-xl" />
                {getLocaleString(lang, "profileAddLocation")}
            </button>
        </div>

        <!-- Orders Section -->
        <div class="flex flex-col rounded-lg bg-white p-5 shadow-md">
            <h2 class="mb-4 text-lg font-bold text-[#bf6179] sm:text-xl">
                {getLocaleString(lang, "profileOrders")}
            </h2>
            <div class="flex flex-1 flex-col items-center justify-center gap-4">
                <img src={myOrdersImg} alt="My Orders" class="max-w-[200px]" />
                <p
                    class="text-center text-xl font-bold text-gray-500 sm:text-2xl"
                >
                    {getLocaleString(lang, "profileCheckOutYourOrders")}
                </p>
                <a
                    href="/orders"
                    class="flex cursor-pointer items-center gap-1 rounded-full bg-[#e77f85] px-4 py-2 text-xs font-bold text-white uppercase shadow-[#e77f8533] transition-all hover:shadow-lg sm:text-sm"
                >
                    <RiBox3Line class="text-xl" />
                    {getLocaleString(lang, "profileViewOrders")}
                </a>
            </div>
        </div>
    </div>

    <!-- Influencer Section -->
    {#if profile?.isInfluencer === 1}
        <div class="flex flex-col items-center gap-4 text-base sm:text-lg">
            <p class="text-center font-bold text-[#4caf50]">
                {getLocaleString(lang, "profileThankYouForUpdating")}
            </p>
            <p class="text-center font-bold text-[#4caf50]">
                {getLocaleString(lang, "profileUseCoupon")}
            </p>
            <p class="text-center font-bold text-[#4caf50]">
                {profile?.infCode}
            </p>
            <a
                class="relative hidden min-w-16 cursor-pointer items-center justify-center rounded-sm bg-linear-[to_top_left,#bf6179_5%,#e77f85_100%] px-2.5 py-1.5 text-xs font-medium text-nowrap text-white shadow-md transition-all sm:inline-flex sm:text-sm"
                type="button"
                href="/admin/signup_seller.php"
                target="_blank"
            >
                {getLocaleString(lang, "authenticationCreateSellerAccount")}
                <span class={lang === "EN" ? "-mr-0.5 ml-2" : "mr-2 -ml-0.5"}>
                    <IcBaselinePerson />
                </span>
            </a>
        </div>
    {:else}
        <div class="flex flex-col items-center gap-4 p-4">
            <h3
                class="text-center text-base font-bold text-gray-800 sm:text-lg"
            >
                {getLocaleString(lang, "profileUpgradeAccountToInfluencer")}
            </h3>
            <p class="text-center text-xs text-gray-600 sm:text-sm">
                {getLocaleString(lang, "profileUnlockExclusiveFeatures")}
            </p>
            <button
                class="flex cursor-pointer items-center gap-1 rounded-full bg-[#e77f85] px-4 py-2 text-xs font-bold text-white uppercase shadow-[#e77f8533] transition-all hover:shadow-lg sm:text-sm"
                onclick={openUpdateToInfluencerModal}
            >
                {getLocaleString(lang, "profileApplyNow")}
            </button>
        </div>
    {/if}
</div>

<!-- Modals -->
{#if logoutModal}
    <ModalContainer closeFunc={closeLogoutModal}>
        <ConfirmLogoutModal closeFunc={closeLogoutModal} />
    </ModalContainer>
{/if}

{#if editInformationModal}
    <ModalContainer closeFunc={closeEditInformationModal}>
        <UpdateProfileModal
            closeFunc={closeEditInformationModal}
            data={profile}
        />
    </ModalContainer>
{/if}

{#if changePasswordModal}
    <ModalContainer closeFunc={closeChangePasswordModal}>
        <ChangePasswordModal closeFunc={closeChangePasswordModal} />
    </ModalContainer>
{/if}

{#if addAddressModal}
    <ModalContainer closeFunc={closeAddAddressModal}>
        <AddNewAddressModal closeFunc={closeAddAddressModal} />
    </ModalContainer>
{/if}

{#if editAddressModal}
    <ModalContainer closeFunc={closeEditAddressModal}>
        <EditAddressModal
            closeFunc={closeEditAddressModal}
            data={data?.profile?.locations[selectedLocationIndex]}
        />
    </ModalContainer>
{/if}

{#if deleteAddressModal}
    <ModalContainer closeFunc={closeDeleteAddressModal}>
        <DeleteAddressModal
            closeFunc={closeDeleteAddressModal}
            data={data?.profile?.locations[selectedLocationIndex]}
        />
    </ModalContainer>
{/if}

{#if updateToInfluencerModal}
    <ModalContainer closeFunc={closeUpdateToInfluencerModal}>
        <UpdateToInfluencerModal closeFunc={closeUpdateToInfluencerModal} />
    </ModalContainer>
{/if}
