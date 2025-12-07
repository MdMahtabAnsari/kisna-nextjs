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
import { CreateStatus, createStatus } from "@/lib/schema/status"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner";
import { Spinner } from "@/components/ui/spinner"
import { CldUploadWidget, CloudinaryUploadWidgetResults, CloudinaryUploadWidgetError } from "next-cloudinary";
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { Media } from "@/components/media/media"
import { MediaType } from "@/generated/prisma/client";
import { OrderStatusName } from "@/generated/prisma/client"
import { ImageIcon, Plus } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Role } from "@/generated/prisma/client"
import { useRouter } from "next/navigation"

import { api } from '@/trpc/react';


export interface StatusFormProps {
    orderId: string;
    userRole: Role;
}

export const rolePrefix = (role: Role) => {
    switch (role) {
        case 'ADMIN':
            return 'admin';
        case 'SHOP_OWNER':
            return 'shop';
        case 'USER':
            return 'customer';
        default:
            return 'customer';
    }
}

export function StatusForm({ orderId, userRole }: StatusFormProps) {
    const form = useForm<CreateStatus>({
        resolver: zodResolver(createStatus),
        defaultValues: {
            orderId: orderId,
            name: undefined,
            description: '',
            media: [],
        }
    });

    const router = useRouter();

    const createStatusMutation = api.user.orderStatus.createOrderStatus.useMutation();

    const media = useWatch({
        control: form.control,
        name: "media"
    });

    const onSubmit = async (data: CreateStatus) => {
        const formatData = {
            ...data,
            media: media && media.length > 0 ? data.media : undefined,
            description: data.description?.trim() === '' ? undefined : data.description
        };
        toast.promise(
            createStatusMutation.mutateAsync(formatData, {
                onSuccess: () => {
                    router.push(`/${rolePrefix(userRole)}/orders/${orderId}`)
                }
            }),
            {
                loading: 'Creating order status...',
                success: 'Order status created successfully!',
                error: (err) => `Error: ${err.message}`,
            }
        );
    }

    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Create Order Status</CardTitle>
                <CardDescription>Update the status of your order to keep your customers informed.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Status *</FormLabel>
                                    <FormControl>
                                        <Select
                                            onValueChange={field.onChange}
                                            value={field.value}
                                        >
                                            <SelectTrigger>
                                                <SelectValue placeholder="Select Level" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectLabel>Status</SelectLabel>
                                                    {Object.values(OrderStatusName).map((status) => (
                                                        <SelectItem key={status} value={status}>
                                                            {status}
                                                        </SelectItem>
                                                    ))}
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    <FormDescription>
                                        Select the status of the order.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Enter status description" {...field} />
                                    </FormControl>
                                    <FormDescription>
                                        Provide additional details about the status update.
                                    </FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="media"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Media</FormLabel>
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
                                                maxFiles: 5,
                                                multiple: true,
                                                maxImageFileSize: 10 * 1024 * 1024, // 10MB
                                                maxFileSize: 20 * 1024 * 1024, // 20MB
                                                sources: ["local", "camera"],
                                                resourceType: "auto",
                                                folder: "kisna-card/status-media",
                                                clientAllowedFormats: ["jpg", "jpeg", "png",]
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
                                        Upload images to showcase the order status.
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
                                        Create Status
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}


