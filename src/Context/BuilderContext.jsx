import { createContext, useState } from "react";
import { Steps } from "@/data/data";

export const BuilderContext = createContext()
export default function BuilderProvider({ children }) {
    const savedBundle = localStorage.getItem("builder");
    const initialBuilder = {
        cameras: {
            1: {
                product: Steps[0].data[0],
                selectedVariant: "Black",
                quantities: {
                    White: 0,
                    Gray: 0,
                    Black: 2,
                },
            },
            2: {
                product: Steps[0].data[1],
                selectedVariant: "White",
                quantities: {
                    White: 2,
                    Black: 0,
                },
            },

        },


        plans: {
            1: {
                product: Steps[1].data[0],
                selectedVariant: "default",
                quantities: {
                    default: 1,
                },
            },
        },

        sensors: {
            2: {
                product: Steps[2].data[1],
                selectedVariant: "default",
                quantities: {
                    default: 1,
                },
            },
        },

        accessories: {
            1: {
                product: Steps[3].data[0], // MicroSD Card
                selectedVariant: "default",
                quantities: {
                    default: 2,
                },
            },
        },
    };
    const [builder, setBuilder] = useState(
        savedBundle ? JSON.parse(savedBundle) : initialBuilder);

    const calculateTotalPrice = () => {
        let total = 0;
        let oldPrice = 0;
        let saved = 0;
        for (const section of Object.values(builder)) {
            for (const product of Object.values(section)) {
                const quantity = Object.values(product.quantities).reduce(
                    (sum, value) => sum + value,
                    0
                );
                total += product.product.price * quantity;
                oldPrice += (product.product.oldPrice ?? product.product.price) * quantity;
            }
        }
        saved = oldPrice - total;
        const monthlyFee = (total / 12).toFixed(2);
        return {
            total,
            saved,
            monthlyFee
        };
    };

    const saveBuilder = () => {
        localStorage.setItem("builder", JSON.stringify(builder));
    };
    const addproduct = (section, product) => {
        setBuilder((prev) => {
            if (section === "plans") {
                return {
                    ...prev,
                    [section]: {
                        [product.id]: {
                            product,
                            selectedVariant:
                                product?.variants?.length > 0
                                    ? product.variants[0].color
                                    : "default",
                            quantities:
                                product?.variants?.length > 0
                                    ? createVariantQuantities(product.variants)
                                    : { default: 1 },
                        },
                    },
                }
            }
            return {
                ...prev,

                [section]: {

                    ...prev[section],

                    [product.id]: {
                        product,
                        selectedVariant:
                            product?.variants?.length > 0
                                ? product.variants[0].color
                                : "default",
                        quantities:
                            product?.variants?.length > 0
                                ? createVariantQuantities(product.variants)
                                : { default: 1 },
                    },
                },
            };
        });
    };
    const createVariantQuantities = (variants) => {
        const quantities = {};
        variants.forEach((variant, index) => {
            quantities[variant.color] = index === 0 ? 1 : 0;
        });
        return quantities;
    };
    const deleteproduct = (section, product) => {
        setBuilder((prev) => {
            const { [product.id]: _, ...restProducts } = prev[section];
            return {
                ...prev,
                [section]: restProducts,
            }

        });
    }
    const selectVariant = (section, productId, color) => {
        setBuilder((prev) => {
            const product = prev[section]?.[productId];

            if (!product) return prev;

            return {
                ...prev,
                [section]: {
                    ...prev[section],
                    [productId]: {
                        ...product,
                        selectedVariant: color,
                    },
                },
            };
        });
    };

    const updateQuantity = (section, productId, change, selectedVariant) => {

        setBuilder((prev) => {

            const product = prev[section]?.[productId];
            const newQuantity = {
                ...product.quantities,
                [selectedVariant]: Math.max(
                    0,
                    product?.quantities[selectedVariant] + change
                ),
            }
            const hasAnyQuantity = Object.values(newQuantity).some(
                (qty) => qty > 0
            );

            if (!hasAnyQuantity) {
                const newSection = { ...prev[section] };
                delete newSection[productId];

                return {
                    ...prev,
                    [section]: newSection,
                };
            }

            return {
                ...prev,
                [section]: {
                    ...prev[section],
                    [productId]: {
                        ...product,
                        quantities: newQuantity,

                    },
                },
            };
        });
    };

    return (
        <BuilderContext.Provider value={{
            builder, setBuilder,
            selectVariant,
            addproduct,
            updateQuantity,
            deleteproduct,
            calculateTotalPrice,
            saveBuilder,
        }}>
            {children}
        </BuilderContext.Provider>
    )
}
