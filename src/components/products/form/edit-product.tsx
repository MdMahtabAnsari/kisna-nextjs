"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm, useWatch } from "react-hook-form"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { editProductSchema, EditProductSchema, EditProductServerSide } from "@/lib/schema/product";
import { MinimalTiptapEditor } from "@/components/ui/minimal-tiptap"
import {
    Card,
    CardContent,
} from "@/components/ui/card"
import { PickupAddressSelect } from "./pickup-address"
import { toast } from "sonner";
import { FileText, Package, MapPin, Camera, Image as ImageIcon, Plus } from 'lucide-react';
import { uploadToCloudinary } from "@/lib/api/cloudinary"
import { Spinner } from "@/components/ui/spinner"
import { Separator } from "@/components/ui/separator"
import { CldUploadWidget, CloudinaryUploadWidgetResults, CloudinaryUploadWidgetError } from "next-cloudinary";
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Media } from "@/components/media/media"
import { MediaType } from "@/generated/prisma/client";

import { api } from '@/trpc/react';

import { ProductRouterOutputs } from "@/server/api/routers/user/product"
import { useRouter } from "next/navigation"

interface EditProductFormProps {
    product: ProductRouterOutputs['getProductById'];
}

function arraysEqualAsSet(a: string[], b: string[]) {
    if (!a || !b) return false;
    if (a.length !== b.length) return false;

    const setA = new Set(a);
    for (const item of b) {
        if (!setA.has(item)) return false;
    }
    return true;
}


export const EditProductForm = ({ product }: EditProductFormProps) => {
    const form = useForm<EditProductSchema>({
        resolver: zodResolver(editProductSchema),
        defaultValues: {
            id: product.id,
            name: product.name,
            price: product.price.toString(),
            quantity: product.quantity.toString(),
            pickupAddressId: product.pickupAddressId,
            media: product.media,
            description: product.description,
        },
        mode: "onChange"
    })

    const router = useRouter();

    const editProductMutation = api.user.product.editProduct.useMutation();

    const media = useWatch({
        control: form.control,
        name: "media",
    });


    const onSubmit = (data: EditProductSchema) => {
        const formatData = {
            id: data.id,
            name: data.name === product.name ? undefined : data.name,
            price: data.price === product.price.toString() ? undefined : data.price,
            quantity: data.quantity === product.quantity.toString() ? undefined : data.quantity,
            pickupAddressId: data.pickupAddressId === product.pickupAddressId ? undefined : data.pickupAddressId,
            description: data.description === product.description ? undefined : data.description,
            media: arraysEqualAsSet(data.media?.map((m) => m.url)??[], product.media.map((m) => m.url)) ? undefined : data.media,

        };

        toast.promise(
            editProductMutation.mutateAsync(formatData as EditProductServerSide,{
                onSuccess: () => {
                    router.push(`/customer/products/${product.id}`);
                }
            }),
            {
                loading: "Updating product...",
                success: "Product updated successfully!",
                error: (err) => `Error: ${err.message}`,
            }
        );
    }

    const uploader = async (file: File) => {
        const upload = await uploadToCloudinary({ file: file });
        return upload.data.url || "";
    }

    return (
        <div className="max-w-4xl mx-auto p-6">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Product</h1>
                <p className="text-gray-600">
                    Fill in the details below to create your product listing.
                </p>
            </div>

            {/* Form Card */}
            <Card >
                <CardContent className="p-6">
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                            {/* Pickup Address */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5 text-gray-600" />
                                    <h2 className="text-lg font-semibold">Pickup Location</h2>
                                </div>

                                <FormField
                                    control={form.control}
                                    name="pickupAddressId"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pickup Address *</FormLabel>
                                            <FormControl>
                                                <PickupAddressSelect {...field} value={field.value ?? ""} />
                                            </FormControl>
                                            <FormDescription>
                                                Select where customers can collect this product.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Separator />

                            {/* Product Details */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Package className="w-5 h-5 text-gray-600" />
                                    <h2 className="text-lg font-semibold">Product Information</h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormField
                                        control={form.control}
                                        name="name"
                                        render={({ field }) => (
                                            <FormItem className="md:col-span-2">
                                                <FormLabel>Product Name *</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="Enter product name"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="price"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Price (₹) *</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="0.00"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    <FormField
                                        control={form.control}
                                        name="quantity"
                                        render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Quantity *</FormLabel>
                                                <FormControl>
                                                    <Input
                                                        placeholder="1"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                            </div>

                            <Separator />

                            {/* Description */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-gray-600" />
                                    <h2 className="text-lg font-semibold">Description</h2>
                                </div>

                                <FormField
                                    control={form.control}
                                    name="description"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Product Description *</FormLabel>
                                            <FormControl>
                                                <div className="border rounded-lg overflow-hidden">
                                                    <MinimalTiptapEditor
                                                        {...field}
                                                        className="min-h-64"
                                                        editorContentClassName="p-4"
                                                        uploader={uploader}
                                                    />
                                                </div>
                                            </FormControl>
                                            <FormDescription>
                                                Write a detailed description of your product.
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <Separator />

                            {/* Media Upload */}
                            <div className="space-y-4">
                                <div className="flex items-center gap-2">
                                    <Camera className="w-5 h-5 text-gray-600" />
                                    <h2 className="text-lg font-semibold">Product Media</h2>
                                </div>


                                <FormField
                                    control={form.control}
                                    name="media"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Images & Videos *</FormLabel>
                                            <FormControl>
                                                <CldUploadWidget
                                                    signatureEndpoint="/api/sign-cloudinary-params"
                                                    onSuccess={(result: CloudinaryUploadWidgetResults) => {
                                                        if (typeof result.info !== 'string' && result.info?.secure_url && result.info.resource_type) {
                                                            field.onChange(field.value?.push({
                                                                url: result.info.secure_url,
                                                                type: result.info.resource_type.toUpperCase() as MediaType,
                                                            }) && field.value);
                                                            console.log("field value", field.value);
                                                            toast.success("Media uploaded successfully!");
                                                        }
                                                    }}
                                                    onError={(error: CloudinaryUploadWidgetError) => {
                                                        toast.error(`Image upload failed: ${error}`);
                                                    }}
                                                    uploadPreset="kisna-card"
                                                    options={{
                                                        maxFiles: 10,
                                                        multiple: true,
                                                        maxVideoFileSize: 50 * 1024 * 1024, // 50MB
                                                        maxImageFileSize: 10 * 1024 * 1024, // 10MB
                                                        maxFileSize: 50 * 1024 * 1024, // 50MB
                                                        sources: ["local", "camera"],
                                                        resourceType: "auto",
                                                        folder: "kisna-card/products",
                                                        clientAllowedFormats: ["jpg", "jpeg", "png", "mp4"]
                                                    }}
                                                >
                                                    {({ open }) => (
                                                        <Button type="button" onClick={() => open()} variant="outline" className="w-full cursor-pointer">
                                                            <ImageIcon />
                                                            Upload Photo
                                                        </Button>
                                                    )}
                                                </CldUploadWidget>
                                            </FormControl>
                                            <FormDescription>
                                                Upload up to 5 images or videos (max 20MB each).
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {media?.map((file, index) => (
                                        <div
                                            key={index}
                                            className="rounded-lg overflow-hidden"
                                        >
                                            <AspectRatio ratio={16 / 9}>
                                                <div className="overflow-hidden">
                                                    <div className="w-full h-full">
                                                        <Media
                                                            url={file.url}
                                                            type={file.type}
                                                        />
                                                    </div>
                                                </div>
                                            </AspectRatio>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <Separator />

                            {/* Submit */}
                            <div className="flex justify-end">
                                <Button
                                    type="submit"
                                    disabled={!form.formState.isValid || form.formState.isSubmitting}
                                    size="lg"
                                >
                                    {form.formState.isSubmitting ? (
                                        <>
                                            <Spinner className="mr-2" />
                                            Creating...
                                        </>
                                    ) : (
                                        <>
                                            <Plus className="mr-2 h-4 w-4" />
                                            Create Product
                                        </>
                                    )}
                                </Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </div>
    )
}