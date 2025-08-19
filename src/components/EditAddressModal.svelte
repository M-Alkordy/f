<script>
    import { getLocaleString } from "$lib/locals";
    import { getContext } from "svelte";
    import LeafletMap from "./LeafletMap.svelte";
    import { PUBLIC_API_URL } from "$env/static/public";
    import { invalidateAll } from "$app/navigation";
    import { setLocations } from "$lib/globalState.svelte";
    import toast from "svelte-french-toast";
    import LoadingOverlay from "./LoadingOverlay.svelte";

    const { closeFunc, data } = $props();

    const lang = getContext("lang");
    const token = getContext("token");

    let id = $state(data._id);
    let name = $state(data.name);
    let address = $state(data.address);
    let city = $state(data.city);
    // let addressState = $state(data.state);
    let country = $state(data.country);
    let zipCode = $state(data.zipCode ?? "");
    let lat = $state(data.coordinates.lat);
    let lng = $state(data.coordinates.lng);
    /**
     * @type {any[]}
     */
    let errors = $state([]);
    let loading = $state(false);

    /**
     * @param {{ preventDefault: () => void; }} e
     */
    async function addNewAddress(e) {
        e?.preventDefault();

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
                `${PUBLIC_API_URL}/user/editLocation?isWeb=1`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "Application/json",
                        Authorization: `Bearer ${token}`,
                        lang,
                    },
                    body: JSON.stringify({
                        locationId: id,
                        location: {
                            name: name,
                            address: address,
                            city: city,
                            // state: addressState,
                            country: country,
                            zipCode: zipCode,
                            coordinates: {
                                lat: lat,
                                lng: lng,
                            },
                        },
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
            errors = [data?.message, ...(data?.errors ?? [])];
            loading = false;
            toast.error(errors.toString(), {
                position: "top-end",
            });
        } else {
            setLocations(data?.data?.locations);
            await invalidateAll();
            loading = false;
            toast.success(
                getLocaleString(lang, "toastAddressEditedSuccessfully"),
                {
                    position: "top-end",
                },
            );
            closeFunc();
        }
    }

    /**
     * @param {number} newLat
     * @param {number} newLng
     */
    function handleUpdateLatLng(newLat, newLng) {
        lat = newLat;
        lng = newLng;
    }
</script>

<div class="rounded-lg bg-white p-6 shadow-2xl">
    <h3 class="mb-4 text-center text-lg font-bold sm:text-xl">
        {getLocaleString(lang, "profileAddNewAddress")}
    </h3>
    <form class="flex max-h-[80vh] flex-col gap-4 overflow-auto p-1">
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="address-name">
                {getLocaleString(lang, "profileAddressName")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={name}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type="text"
                    name="address-name"
                    id="address-name"
                    placeholder={getLocaleString(lang, "profileAddressName")}
                    autocomplete="name"
                    required
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="address-details">
                {getLocaleString(lang, "profileAddressDetails")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={address}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type="text"
                    name="address-details"
                    id="address-details"
                    placeholder={getLocaleString(lang, "profileAddressDetails")}
                    autocomplete="off"
                    required
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="address-city">
                {getLocaleString(lang, "profileAddressCity")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={city}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type="text"
                    name="address-city"
                    id="address-city"
                    placeholder={getLocaleString(lang, "profileAddressCity")}
                    autocomplete="off"
                    required
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        <!-- <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="address-state">
                {getLocaleString(lang, "profileAddressState")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={addressState}
                    class="w-full text-base rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 transition-all outline-none focus:border-[#e77f85]"
                    type="text"
                    name="address-state"
                    id="address-state"
                    placeholder={getLocaleString(lang, "profileAddressState")}
                    autocomplete="off"
                    required
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div> -->
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="address-country">
                {getLocaleString(lang, "profileAddressCountry")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={country}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type="text"
                    name="address-country"
                    id="address-country"
                    placeholder={getLocaleString(lang, "profileAddressCountry")}
                    autocomplete="off"
                    required
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        <div class="text-xs sm:text-sm">
            <label class="my-4 block font-bold" for="address-zip-code">
                {getLocaleString(lang, "profileAddressZipCode")}
            </label>
            <div
                class="cursor-text rounded-sm border border-[#ccc] bg-[#f3f6f9] font-normal"
            >
                <input
                    bind:value={zipCode}
                    class="w-full rounded-sm border border-[#e0e3e7] bg-[#f3f6f9] px-3 py-2.5 text-base transition-all outline-none focus:border-[#e77f85]"
                    type="text"
                    name="address-zip-code"
                    id="address-zip-code"
                    placeholder={getLocaleString(lang, "profileAddressZipCode")}
                    autocomplete="off"
                />
            </div>
            <p class=" font-normal text-red-600"></p>
        </div>
        <div class="">
            <LeafletMap {lat} {lng} updateLatLngFunc={handleUpdateLatLng} />
        </div>
        {#if errors?.length > 0}
            <ul class="my-4">
                {#each errors as err (err)}
                    <li class=" font-normal text-red-600">{err}</li>
                {/each}
            </ul>
        {/if}
        <div
            class="relative mt-2 flex justify-between gap-2 text-xs sm:text-sm"
        >
            <button
                type="button"
                class="w-full cursor-pointer rounded-lg bg-gray-500 px-4 py-2 font-bold text-white hover:bg-gray-600"
                onclick={closeFunc}
            >
                {getLocaleString(lang, "profileCancel")}
            </button>
            <button
                type="submit"
                onclick={addNewAddress}
                class="w-full cursor-pointer rounded-lg bg-[#e77f85] px-4 py-2 font-bold text-white hover:bg-[#e77f85ee]"
            >
                {getLocaleString(lang, "profileEditAddress")}
            </button>
            {#if loading}
                <LoadingOverlay />
            {/if}
        </div>
    </form>
</div>
