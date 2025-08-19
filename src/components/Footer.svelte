<script>
    import lightLogo from "$lib/assets/images/light-logo.png";
    import SocialPlatformIcon from "./SocialPlatformIcon.svelte";
    import IcOutlinePhoneEnabled from "./icons/IcOutlinePhoneEnabled.svelte";
    import IcOutlinePhone from "./icons/IcOutlinePhone.svelte";
    import { getContext } from "svelte";
    import { getLocaleString } from "$lib/locals";

    let { socialLinks, numbers } = $props();

    const twitterLink = socialLinks?.find(
        (/** @type {{ title: string; }} */ i) => i.title === "twitter",
    );
    const facebookLink = socialLinks?.find(
        (/** @type {{ title: string; }} */ i) => i.title === "facebook",
    );
    const instagramLink = socialLinks?.find(
        (/** @type {{ title: string; }} */ i) => i.title === "instagram",
    );
    const lang = getContext("lang");
</script>

<footer class="bg-[#e77f85] p-4 text-white">
    <div class="w-[95%]">
        <div
            class="-mt-2 -ml-2 flex flex-row flex-wrap items-center justify-between text-center sm:items-start sm:text-start"
        >
            <div
                class="max-w-full min-w-full pt-2 pl-2 sm:max-w-[50%] sm:basis-[50%] md:max-w-[25%] md:basis-[25%] lg:min-w-[unset]"
            >
                <div
                    class="mt-4 flex flex-col items-center justify-center text-center"
                >
                    <img
                        src={lightLogo}
                        alt="Logo"
                        class="w-full max-w-52 sm:max-w-72"
                    />
                    <div class="mt-4 flex justify-center gap-2">
                        <a
                            href={twitterLink
                                ? twitterLink.value.startsWith("http")
                                    ? twitterLink.value
                                    : `https://${twitterLink.value}`
                                : "#"}
                            title={twitterLink ? twitterLink.title : "X"}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="cursor-pointer"
                        >
                            <SocialPlatformIcon key="x" />
                        </a>
                        <a
                            href={facebookLink
                                ? facebookLink.value.startsWith("http")
                                    ? facebookLink.value
                                    : `https://${facebookLink.value}`
                                : "#"}
                            title={facebookLink
                                ? facebookLink.title
                                : "Facebook"}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="cursor-pointer"
                        >
                            <SocialPlatformIcon key="facebook" />
                        </a>
                        <a
                            href={instagramLink
                                ? instagramLink.value.startsWith("http")
                                    ? instagramLink.value
                                    : `https://${instagramLink.value}`
                                : "#"}
                            title={instagramLink
                                ? instagramLink.title
                                : "Instagram"}
                            target="_blank"
                            rel="noopener noreferrer"
                            class="cursor-pointer"
                        >
                            <SocialPlatformIcon key="instagram" />
                        </a>
                    </div>
                </div>
            </div>
            <div
                class="flex max-w-full grow-0 basis-full flex-col items-center gap-2 pt-2 pl-2 sm:max-w-[50%] sm:basis-[50%] sm:items-start md:max-w-[25%] md:basis-[25%]"
            >
                <h6 class="text-lg font-bold">
                    {getLocaleString(lang, "footerOurPolicies")}
                </h6>
                <a
                    class="hover:color-white block w-fit transition-all hover:ml-1.5"
                    href="/privacy-policy"
                >
                    {getLocaleString(lang, "footerPrivacyPolicy")}
                </a>
                <a
                    class="hover:color-white block w-fit transition-all hover:ml-1.5"
                    href="/refund-policy"
                >
                    {getLocaleString(lang, "footerRefundPolicy")}
                </a>
                <a
                    class="hover:color-white block w-fit transition-all hover:ml-1.5"
                    href="/terms-of-sale"
                >
                    {getLocaleString(lang, "footerTermsOfSale")}
                </a>
                <a
                    class="hover:color-white block w-fit transition-all hover:ml-1.5"
                    href="/warranty-policy"
                >
                    {getLocaleString(lang, "footerWarrantyPolicy")}
                </a>
            </div>
            <div
                class="flex max-w-full grow-0 basis-full flex-col items-center gap-2 pt-2 pl-2 sm:max-w-[50%] sm:basis-[50%] sm:items-start md:max-w-[25%] md:basis-[25%]"
            >
                <h6 class="text-lg font-bold">
                    {getLocaleString(lang, "footerFindMoreAboutUs")}
                </h6>
                <a
                    class="hover:color-white block w-fit transition-all hover:ml-1.5"
                    href="/about-us"
                >
                    {getLocaleString(lang, "footerAboutUs")}
                </a>
                <a
                    class="hover:color-white block w-fit transition-all hover:ml-1.5"
                    href="/wishlist"
                >
                    {getLocaleString(lang, "footerWishlist")}
                </a>
                <a
                    class="hover:color-white block w-fit transition-all hover:ml-1.5"
                    href="/terms-of-use"
                >
                    {getLocaleString(lang, "footerTermsOfUse")}
                </a>
            </div>
            {#if numbers?.length > 0}
                <div
                    class="max-w-full grow-0 basis-full pt-2 pl-2 sm:max-w-[50%] sm:basis-[50%] md:max-w-[25%] md:basis-[25%]"
                >
                    <h6 class="text-lg font-bold">
                        {getLocaleString(lang, "footerContactUs")}
                    </h6>
                    {#each numbers as number, idx (idx)}
                        <div class="mt-2 flex flex-col">
                            <h6 class="text-lg font-bold">{number.country}</h6>
                            <ul>
                                {#each number.phones as phone, jdx (jdx)}
                                    <li
                                        class="flex items-center justify-center gap-0.5 sm:justify-start"
                                    >
                                        {#if lang === "EN"}
                                            <IcOutlinePhone />
                                        {:else if lang === "AR"}
                                            <IcOutlinePhoneEnabled />
                                        {/if}
                                        <p class="text-sm">{phone}</p>
                                    </li>
                                {/each}
                            </ul>
                        </div>
                    {/each}
                </div>
            {/if}
        </div>
    </div>
</footer>
