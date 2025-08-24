'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect, use } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { toast } from 'sonner'
import { Store, Upload, Save, ArrowLeft, User as UserIcon } from 'lucide-react'
import { createShopSchema, CreateShopSchema, bussinessIdentifier, shopIdentifier } from '@/lib/schema/shop'
import { CldUploadWidget, CldImage } from 'next-cloudinary'
import { getAllCategoriesWithIdAndName } from '@/lib/api/category'
import { getAllActiveShopOwnerWithNameAndId, createShop, isShopAvailable, isShopBussinessAvailable } from '@/lib/api/shop'
import { useDebounceCallback } from 'usehooks-ts'


export default function AddShopPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<{ id: string; name: string }[] | null>(null);
  const [users, setUsers] = useState<{ id: string; name: string }[] | null>(null);

  const fetchDetails = async () => {
    const [categoryResponse, userResponse] = await Promise.all([
      getAllCategoriesWithIdAndName(),
      getAllActiveShopOwnerWithNameAndId()
    ]);

    if (categoryResponse.status === "success") {
      setCategories(categoryResponse.data.categories);
    } else {
      toast.error(categoryResponse.message);
    }

    if (userResponse.status === "success") {
      setUsers(userResponse.data.users);
    } else {
      toast.error(userResponse.message);
    }
  }

  useEffect(() => {
    fetchDetails();
  }, []);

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

  const [isEmailAvailable, setIsEmailAvailable] = useState<boolean>(false);
  const [isPhoneAvailable, setIsPhoneAvailable] = useState<boolean>(false);
  const [isGstNumberAvailable, setIsGstNumberAvailable] = useState<boolean>(false);
  const [isLicenseNumberAvailable, setIsLicenseNumberAvailable] = useState<boolean>(false);

  const debounceEmailCheck = useDebounceCallback(setDebounceEmail, 500);
  const debouncePhoneCheck = useDebounceCallback(setDebouncePhone, 500);
  const debounceGstNumberCheck = useDebounceCallback(setDebounceGstNumber, 500);
  const debounceLicenseNumberCheck = useDebounceCallback(setDebounceLicenseNumber, 500);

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

  useEffect(() => {
    const checkAvailability = async () => {
      if (debounceEmail) {
        if (!shopIdentifier.safeParse({ email: debounceEmail }).success) {
          setIsEmailAvailable(false);
          return;
        }
        const result = await isShopAvailable({ email: debounceEmail });
        if (result.status === "success") {
          setIsEmailAvailable(result.data.available);
          if (!result.data.available) {
            form.setError("email", {
              type: "manual",
              message: "Email is already taken",
            });
          }

        } else {
          setIsEmailAvailable(false);
          toast.error(result.message || "Failed to check email availability");
        }
      }
    };
    checkAvailability();
  }, [debounceEmail, form])

  useEffect(() => {
    const checkAvailability = async () => {
      if (debouncePhone) {
        if (!shopIdentifier.safeParse({ phone: debouncePhone }).success) {
          setIsPhoneAvailable(false);
          return;
        }
        const result = await isShopAvailable({ phone: debouncePhone });
        if (result.status === "success") {
          setIsPhoneAvailable(result.data.available);
          if (!result.data.available) {
            form.setError("phone", {
              type: "manual",
              message: "Phone number is already taken",
            });
          }

        } else {
          setIsPhoneAvailable(false)
          toast.error(result.message || "Failed to check phone availability");
        }
      }
    };
    checkAvailability();
  }, [debouncePhone, form])

  useEffect(() => {
    const checkAvailability = async () => {
      if (debounceGstNumber) {
        if (!bussinessIdentifier.safeParse({ gstNumber: debounceGstNumber }).success) {
          setIsGstNumberAvailable(false);
          return;
        }
        const result = await isShopBussinessAvailable({ gstNumber: debounceGstNumber });
        if (result.status === "success") {
          setIsGstNumberAvailable(result.data.available);
          if (!result.data.available) {
            form.setError("gstNumber", {
              type: "manual",
              message: "GST number is already taken",
            });
          }

        } else {
          setIsGstNumberAvailable(false);
          toast.error(result.message || "Failed to check GST number availability");
        }
      }
    };
    checkAvailability();
  }, [debounceGstNumber, form])


  useEffect(() => {
    const checkAvailability = async () => {
      if (debounceLicenseNumber) {
        if (!bussinessIdentifier.safeParse({ licenseNumber: debounceLicenseNumber }).success) {
          setIsLicenseNumberAvailable(false);
          return;
        }
        const result = await isShopBussinessAvailable({ licenseNumber: debounceLicenseNumber });
        if (result.status === "success") {
          setIsLicenseNumberAvailable(result.data.available);
          if (!result.data.available) {
            form.setError("licenseNumber", {
              type: "manual",
              message: "License number is already taken",
            });
          }

        } else {
          setIsLicenseNumberAvailable(false);
          toast.error(result.message || "Failed to check license number availability");
        }
      }
    };
    checkAvailability();
  }, [debounceLicenseNumber, form])

  const onSubmit = async (data: CreateShopSchema) => {
    const response = await createShop(data);
    if (response.status === "success") {
      toast.success("Shop created successfully");
      resetForm();
    } else {
      toast.error(response.message);
    }
  }

  const resetForm = () => {
    form.reset();
  }

  const photo = form.watch('photo')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Add New Shop</h1>
              <p className="text-sm text-gray-600">Register a new shop in the system</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="default"
                onClick={() => router.push('/admin/shops')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Shops
              </Button>
            </div>
          </div>
        </div>
      </header>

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
                                {categories && categories.map(category => (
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
                            {users && users.map(owner => (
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
                  disabled={form.formState.isSubmitting || !form.formState.isValid || !isEmailAvailable || !isPhoneAvailable || (gstNumber ? !isGstNumberAvailable : false) || (licenseNumber ? !isLicenseNumberAvailable : false)}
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
