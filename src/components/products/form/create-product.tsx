"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"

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
import { createProductSchema, CreateProductSchema } from "@/lib/schema/product";
import { MinimalTiptapEditor } from "@/components/ui/minimal-tiptap"
import {
    Card,
    CardContent,
} from "@/components/ui/card"
import { PickupAddressSelect } from "./pickup-address"
import { Dropzone, DropzoneContent, DropzoneEmptyState } from '@/components/ui/shadcn-io/dropzone';
import { toast } from "sonner";
import { ImageZoom } from '@/components/ui/shadcn-io/image-zoom';
import Image from 'next/image';
import { Trash, FileText, DollarSign, Package, MapPin, Camera, Video, Image as ImageIcon, Plus } from 'lucide-react';
import { useCallback } from 'react'
import {
    VideoPlayer,
    VideoPlayerContent,
    VideoPlayerControlBar,
    VideoPlayerMuteButton,
    VideoPlayerPlayButton,
    VideoPlayerTimeRange,
    VideoPlayerVolumeRange,
} from '@/components/ui/shadcn-io/video-player';
import { uploadToCloudinary } from "@/lib/api/cloudinary"
import { createProduct } from "@/lib/api/user/product";
import { Spinner } from "@/components/ui/spinner"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge";

export const CreateProductForm = () => {
    const form = useForm<CreateProductSchema>({
        resolver: zodResolver(createProductSchema),
        defaultValues: {
            name: "",
            price: "",
            quantity: "",
            pickupAddressId: "",
            media: undefined,
            description: "",
        },
        mode: "onChange"
    })

    const media = form.watch("media");

    const handleDrop = (acceptedFiles: File[]) => {
        form.setValue("media", acceptedFiles, { shouldValidate: true });
    }

    const handleRemoveMedia = useCallback((index: number) => {
        const updatedMedia = [...(media || [])];
        updatedMedia.splice(index, 1);
        form.setValue("media", updatedMedia, { shouldValidate: true });
    }, [media, form]);

    const onSubmit = async (data: CreateProductSchema) => {
        const response = await createProduct(data);
        if (response.status === "success") {
            toast.success("Product created successfully");
        } else {
            toast.error(response.message);
        }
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
            <Card>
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
                                                <PickupAddressSelect {...field} />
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
                                                <div className="border-2 border-dashed rounded-lg p-6">
                                                    <Dropzone
                                                        accept={{ 'image/*': [], 'video/*': [] }}
                                                        maxFiles={5}
                                                        maxSize={1024 * 1024 * 20}
                                                        minSize={1024}
                                                        onDrop={handleDrop}
                                                        onError={(error) => {
                                                            toast.error(error.message);
                                                            console.error(error);
                                                        }}
                                                        src={field.value}
                                                    >
                                                        <DropzoneEmptyState />
                                                        <DropzoneContent />
                                                    </Dropzone>
                                                </div>
                                            </FormControl>
                                            <FormDescription>
                                                Upload up to 5 images or videos (max 20MB each).
                                            </FormDescription>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />

                                {/* Media Preview */}
                                {media && media.length > 0 && (
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <h3 className="font-medium">Uploaded Files</h3>
                                            <Badge variant="secondary">
                                                {media.length} file{media.length > 1 ? 's' : ''}
                                            </Badge>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {media.map((file, index) => (
                                                <div key={index} className="relative border rounded-lg overflow-hidden">
                                                    {index === 0 && (
                                                        <div className="absolute top-2 left-2 z-10">
                                                            <Badge className="bg-blue-500">Primary</Badge>
                                                        </div>
                                                    )}

                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="destructive"
                                                        onClick={() => handleRemoveMedia(index)}
                                                        className="absolute top-2 right-2 z-10 h-8 w-8 p-0"
                                                    >
                                                        <Trash className="h-4 w-4" />
                                                    </Button>

                                                    <div className="aspect-video bg-gray-100">
                                                        {file.type.startsWith('video/') ? (
                                                            <VideoPlayer className="w-full h-full">
                                                                <VideoPlayerContent
                                                                    muted
                                                                    preload="metadata"
                                                                    src={URL.createObjectURL(file)}
                                                                    className="w-full h-full object-cover"
                                                                />
                                                                <VideoPlayerControlBar>
                                                                    <VideoPlayerPlayButton />
                                                                    <VideoPlayerTimeRange />
                                                                    <VideoPlayerMuteButton />
                                                                    <VideoPlayerVolumeRange />
                                                                </VideoPlayerControlBar>
                                                            </VideoPlayer>
                                                        ) : (
                                                            <ImageZoom>
                                                                <Image
                                                                    alt={`Product ${index + 1}`}
                                                                    className="object-cover w-full h-full"
                                                                    src={URL.createObjectURL(file)}
                                                                    unoptimized
                                                                    width={300}
                                                                    height={200}
                                                                />
                                                            </ImageZoom>
                                                        )}
                                                    </div>

                                                    <div className="p-3">
                                                        <p className="text-sm font-medium truncate">{file.name}</p>
                                                        <div className="flex items-center justify-between mt-1">
                                                            <span className="text-xs text-gray-500">
                                                                {(file.size / (1024 * 1024)).toFixed(1)} MB
                                                            </span>
                                                            <div className="flex items-center gap-1">
                                                                {file.type.startsWith('video/') ? (
                                                                    <Video className="w-3 h-3" />
                                                                ) : (
                                                                    <ImageIcon className="w-3 h-3" />
                                                                )}
                                                                <span className="text-xs">
                                                                    {file.type.split('/')[1]?.toUpperCase()}
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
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