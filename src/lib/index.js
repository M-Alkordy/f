// place files you want to import through the `$lib` alias in this folder.

/**
 * @param {{ type: any; productSlider: { _id: any; name: any; products: any; }; image: any; _id: any; package: { package: any; }[]; ads: any; offerSlider: { name: any; products: any; }; brandSlider: { products: any; }; }} i
 */
export function sanitizeServerRowByType(i) {
    const type = i.type;
    switch (type) {
        case "productSlider": {
            return {
                id: i.productSlider._id,
                type,
                image: i.image,
                name: i.productSlider.name,
                items: i.productSlider.products,
            };
        }
        case "package": {
            return {
                id: i._id,
                type,
                image: i.image,
                items: i.package,
            };
        }
        case "ads": {
            return {
                id: i._id,
                type,
                items: i.ads,
            };
        }
        case "offerSlider": {
            return {
                id: i._id,
                type,
                image: i.image,
                name: i.offerSlider.name,
                items: i.offerSlider.products,
            };
        }
        case "brandSlider":
            return {
                id: i._id,
                type,
                image: i.image,
                items: i.brandSlider,
            };
    }
}
