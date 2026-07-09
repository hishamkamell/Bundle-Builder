import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";
import { useContext } from "react";
import { BuilderContext } from "@/Context/BuilderContext";

export default function ProductCard({ product }) {
    const { selectVariant, builder, addproduct, updateQuantity, deleteproduct } = useContext(BuilderContext);
    const isSelectedProduct = builder?.[product?.section]?.[product?.id];
    const selectedVariant =
        builder?.[product?.section]?.[product?.id]?.selectedVariant ??
        (isSelectedProduct
            ? product.variants?.[0]?.color
            : product.variants?.[0]?.default);
    const quantity = builder?.[product?.section]?.[product?.id]?.quantities?.[selectedVariant] ?? 0;
    const handleSelectVariant = (section, id, color) => {
        selectVariant(section, id, color)
    };
    const handleProduct = (section, product) => {
        if (isSelectedProduct) {
            deleteproduct(section, product);
        } else {
            addproduct(section, product);
        }
    };

    const handleUpdate = (section, productId, change, selectedVariant) => {
        if (isSelectedProduct) {
            updateQuantity(section, productId, change, selectedVariant);
        }
        else return
    };

    return (
        <Card className={`relative flex w-full bg-white max-w-[362px] rounded-[10px] p-[11px] shadow-none ${isSelectedProduct && "border-2 border-[#6C5CE7]"}`}
            onClick={() => handleProduct(product?.section, product)}>
            <div className="flex flex-col lg:flex-row w-full gap-[19px]">
                <div className="flex items-center justify-center">
                    {product?.save &&
                        <div className="absolute left-[11px] top-[11px] rounded-full bg-primary px-[6px] py-[2px] text-xs font-semibold text-white">
                            Save  {product?.save}%
                        </div>
                    }
                    <div className="flex w-[101px] h-[137px] items-center justify-center">
                        <img src={product?.image} className="h-[90px] object-contain" />
                    </div>
                </div>
                <div className="flex flex-col w-full gap-[8px]">

                    <h3 className="cardtitle">
                        {product?.name}
                    </h3>

                    <span className="cardplain text-[12px]">
                        {product?.description}
                        <button className=" text-xs font-semibold text-primary underline">
                            Learn More
                        </button>
                    </span>
                    <div className="flex gap-1.5 flex-wrap">
                        {product?.variants && product.variants.map((variant) => (
                            <Button
                                key={variant?.color}
                                variant="outline"
                                className={`h-[26px] rounded-[2px] border-[0.5] border-[#CCCCCC] w-[65px] px-1 py-[1px] text-[10px] font-medium ${selectedVariant === variant?.color ? "border-[#0AA288] bg-[#0AA288]/5" : ""}`}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleSelectVariant(product.section, product.id, variant.color);
                                }}
                            >
                                <img
                                    src={variant?.image}
                                    alt={variant?.color}
                                    className="h-5 w-5 object-contain"
                                />
                                {variant?.color}
                            </Button>
                        ))}
                    </div>
                    <div className=" flex items-center justify-between flex-wrap">
                        {product?.noStepper != true &&
                            <div className="flex items-center lg:gap-2">
                                <Button
                                    size="icon"
                                    variant="secondary"
                                    disabled={quantity === 0}
                                    className="h-[25px] w-[25px] rounded-sm bg-[#F0F4F7]"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleUpdate(product?.section, product?.id, -1, selectedVariant)
                                    }}
                                >
                                    <Minus size={15} />
                                </Button>

                                <span className="text-[16px] tracking-[0.6px] px-1 text-center font-medium">
                                    {quantity}
                                </span>

                                <Button
                                    size="icon"
                                    variant="secondary"
                                    className="h-[25px] w-[25px] rounded-sm bg-[#F0F4F7]"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleUpdate(product?.section, product?.id, 1, selectedVariant)
                                    }}
                                >
                                    <Plus size={15} />
                                </Button>
                            </div>
                        }

                        <div className="flex lg:flex-col lg:gap-0 gap-2 pt-[10px]">
                            <span className="text-[16px] tracking-[0.6px] line-through text-[#D8392B]">
                                {product?.oldPrice && `$${product?.oldPrice}`}
                            </span>
                            <span className="text-[16px] tracking-[0.6px] text-[#575757]">
                                ${product?.price}
                            </span>
                        </div>

                    </div>
                </div>
            </div>

        </Card>
    );
};