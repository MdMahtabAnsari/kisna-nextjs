'use client'

import { useState, useEffect} from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { toast } from 'sonner'
import { Store, Upload, Save, User as UserIcon } from 'lucide-react'
import { createShopSchema, CreateShopSchema, bussinessIdentifier, shopIdentifier } from '@/lib/schema/shop'
import { CldUploadWidget, CldImage } from 'next-cloudinary'
import { useDebounceCallback } from 'usehooks-ts'
import {api} from '@/trpc/react'


export default function AddShopPage() {


const form = useForm<CreateShopSchema>({
    resolver: zodResolver(createShopSchema),
    defaultValues: {
      name: '',
      address: '',
      phone: '',
      email: '',
      description: '',
      ownerId: '',
      categoryId: '',
      gstNumber: '',
      licenseNumber: '',
      photo: ''
    },
    mode: "onChange"
  })

  const [debounceEmail, setDebounceEmail] = useState<string>('');
  const [debouncePhone, setDebouncePhone] = useState<string>('');
  const [debounceGstNumber, setDebounceGstNumber] = useState<string>('');
  const [debounceLicenseNumber, setDebounceLicenseNumber] = useState<string>('');


  const debounceEmailCheck = useDebounceCallback(setDebounceEmail, 500);
  const debouncePhoneCheck = useDebounceCallback(setDebouncePhone, 500);
  const debounceGstNumberCheck = useDebounceCallback(setDebounceGstNumber, 500);
  const debounceLicenseNumberCheck = useDebounceCallback(setDebounceLicenseNumber, 500);

    const createShopMutation = api.admin.shop.createShop.useMutation();

  const { data: categoryData } = api.admin.category.getCategoriesIdAndName.useQuery();
  const { data: userData } = api.admin.shop.getShopOwnersIdAndName.useQuery();

  const {data:emailData} = api.admin.shop.isShopAvailable.useQuery({email: debounceEmail}, {enabled: shopIdentifier.safeParse({ email: debounceEmail }).success});
  const {data:phoneData} = api.admin.shop.isShopAvailable.useQuery({phone: debouncePhone}, {enabled: shopIdentifier.safeParse({ phone: debouncePhone }).success});
  const {data:gstData} = api.admin.shop.isBussinesDetailsAvailable.useQuery({gstNumber: debounceGstNumber}, {enabled: bussinessIdentifier.safeParse({ gstNumber: debounceGstNumber }).success});
  const {data:licenseData} = api.admin.shop.isBussinesDetailsAvailable.useQuery({licenseNumber: debounceLicenseNumber}, {enabled: bussinessIdentifier.safeParse({ licenseNumber: debounceLicenseNumber }).success});


  const email = form.watch('email');
  const phone = form.watch('phone');
  const gstNumber = form.watch('gstNumber');
  const licenseNumber = form.watch('licenseNumber');

  useEffect(() => {
    debounceEmailCheck(email);
    debouncePhoneCheck(phone);
    if (gstNumber)
      debounceGstNumberCheck(gstNumber);
    if (licenseNumber)
      debounceLicenseNumberCheck(licenseNumber);
  }, [email, phone, gstNumber, licenseNumber, debounceEmailCheck, debouncePhoneCheck, debounceGstNumberCheck, debounceLicenseNumberCheck]);


  const onSubmit = async (data: CreateShopSchema) => {
    try {
      await createShopMutation.mutateAsync(data);
      toast.success("Shop created successfully");
      form.reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create shop";
      toast.error(message);
    }
  }

  const resetForm = () => {
    form.reset();
  }

  const photo = form.watch('photo')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}


      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-6">
              {/* Basic Shop Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Store className="h-5 w-5 mr-2" />
                    Shop Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Shop Name *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Enter shop name"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Shop Address *</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Complete shop address"
                                rows={3}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div>
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="9876543210"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div>
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                placeholder="shop@example.com"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div>
                      <FormField
                        control={form.control}
                        name="categoryId"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category *</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {categoryData && categoryData.map(category => (
                                  <SelectItem key={category.id} value={category.id}>
                                    {category.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Brief description of the shop"
                                rows={3}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shop Owner Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <UserIcon className="h-5 w-5 mr-2" />
                    Shop Owner
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="ownerId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Select Shop Owner *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Choose a shop owner" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {userData && userData.map(owner => (
                              <SelectItem key={owner.id} value={owner.id}>
                                {owner.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                        <p className="text-sm text-gray-500 mt-1">
                          Only approved shop owners are listed here
                        </p>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Business Details */}
              <Card>
                <CardHeader>
                  <CardTitle>Business Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <FormField
                        control={form.control}
                        name="gstNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>GST Number</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="22AAAAA0000A1Z5"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div>
                      <FormField
                        control={form.control}
                        name="licenseNumber"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>License Number</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Business license number"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shop Image */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Upload className="h-5 w-5 mr-2" />
                    Shop Image
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <FormField
                    control={form.control}
                    name="photo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Photo *</FormLabel>
                        <CldUploadWidget
                          signatureEndpoint="/api/sign-cloudinary-params"
                          onSuccess={(result) => {
                            const secureUrl = typeof result?.info === "object" && "secure_url" in result.info
                              ? (result.info as { secure_url: string }).secure_url
                              : "";
                            field.onChange(secureUrl);
                            if (secureUrl) {
                              toast.success("Photo uploaded successfully");
                            } else {
                              toast.error("Failed to upload photo");
                            }
                          }}
                          uploadPreset="kisna-card"
                          options={{
                            maxFiles: 1, maxFileSize: 10 * 1024 * 1024, // 10MB
                            sources: ["local", "camera"],
                            resourceType: "image",
                            folder: "kisna-card/shop",
                            clientAllowedFormats: ["jpg", "jpeg", "png"]
                          }}
                        >
                          {({ open }) => (
                            <div
                              onClick={() => open()}
                              className="cursor-pointer flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                            >
                              {
                                photo?.length ? (
                                  <CldImage src={photo} alt="Uploaded Photo" width={100} height={100} className="w-fit h-full rounded-md" crop="fit" />
                                ) : (
                                  <>
                                    <Upload className="h-12 w-12 text-gray-400" />
                                    <span className="text-sm text-gray-600 mt-2">
                                      Click to upload shop image
                                    </span>
                                    <span className="text-xs text-gray-500 mt-1">
                                      JPG, PNG, GIF up to 10MB
                                    </span>
                                  </>
                                )
                              }
                            </div>
                          )}
                        </CldUploadWidget>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  disabled={form.formState.isSubmitting}
                >
                  Reset Form
                </Button>
                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting || !form.formState.isValid || !emailData?.available || !phoneData?.available || (gstNumber ? !gstData?.available : false) || (licenseNumber ? !licenseData?.available : false)}
                  className="min-w-32"
                >
                  {form.formState.isSubmitting ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </div>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Create Shop
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>
        </Form>
      </main>
    </div>
  )
}
