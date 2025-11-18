'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { toast } from 'sonner'
import { User, Upload, FileImage, Save } from 'lucide-react'
import { CldUploadWidget, CldImage } from 'next-cloudinary'
import { CreateUserSchema, createUserSchema } from '@/lib/schema/user'
import { generateFromEmail } from "unique-username-generator";
import { useDebounceCallback } from 'usehooks-ts'
import { useState, useEffect } from 'react'
import { api } from '@/trpc/react'
import { identifierObj } from '@/lib/schema/user'

export default function AddUserPage() {

  const form = useForm<CreateUserSchema>({
    resolver: zodResolver(createUserSchema),
    defaultValues: {
      user: {
        role: 'USER',
        aadhaarNumber: '',
        name: '',
        email: '',
        phone: '',
        password: '',
        userId: '',
        address: ''
      },
      documents: {
        photo: '',
        aadhaarFront: '',
        aadhaarBack: ''
      }
    },
    mode: 'onChange',
  })

  const [debounceEmail, setDebounceEmail] = useState<string>("");
  const [debouncePhone, setDebouncePhone] = useState<string>("");
  const [debounceUserId, setDebounceUserId] = useState<string>("");
  const [debounceAadhaarNumber, setDebounceAadhaarNumber] = useState<string>("");

  const debounceEmailCheck = useDebounceCallback(setDebounceEmail, 500);
  const debouncePhoneCheck = useDebounceCallback(setDebouncePhone, 500);
  const debounceUserIdCheck = useDebounceCallback(setDebounceUserId, 500);
  const debounceAadhaarNumberCheck = useDebounceCallback(setDebounceAadhaarNumber, 500);
  const createUserMutation = api.admin.user.createUser.useMutation();

  const { data: emailData } = api.common.user.isAvailable.useQuery({ email: debounceEmail }, {
    enabled: identifierObj.safeParse({ email: debounceEmail }).success,
    staleTime: 0,
  })
  const { data: phoneData } = api.common.user.isAvailable.useQuery({ phone: debouncePhone }, {
    enabled: identifierObj.safeParse({ phone: debouncePhone }).success,
    staleTime: 0,
  })
  const { data: userIdData } = api.common.user.isAvailable.useQuery({ userId: debounceUserId }, {
    enabled: identifierObj.safeParse({ userId: debounceUserId }).success,
    staleTime: 0,
  })
  const { data: aadhaarNumberData } = api.common.user.isAvailable.useQuery({ aadhaarNumber: debounceAadhaarNumber }, {
    enabled: identifierObj.safeParse({ aadhaarNumber: debounceAadhaarNumber }).success,
    staleTime: 0,
  })

  useEffect(() => {
    if (emailData && !emailData.available) {
      form.setError('user.email', { type: 'manual', message: 'Email is already in use' });
    } else {
      form.clearErrors('user.email');
    }
  }, [emailData, form]);

  useEffect(() => {
    if (phoneData && !phoneData.available) {
      form.setError('user.phone', { type: 'manual', message: 'Phone number is already in use' });
    } else {
      form.clearErrors('user.phone');
    }
  }, [phoneData, form]);
  useEffect(() => {
    if (userIdData && !userIdData.available) {
      form.setError('user.userId', { type: 'manual', message: 'User ID is already in use' });
    } else {
      form.clearErrors('user.userId');
    }
  }, [userIdData, form]);

  useEffect(() => {
    if (aadhaarNumberData && !aadhaarNumberData.available) {
      form.setError('user.aadhaarNumber', { type: 'manual', message: 'Aadhaar Number is already in use' });
    } else {
      form.clearErrors('user.aadhaarNumber');
    }
  }, [aadhaarNumberData, form]);


  const generateUserId = () => {
    const email = form.getValues('user.email')
    if (!email) {
      toast.error("Email is required to generate User ID")
      return
    }
    const username = generateFromEmail(email, { randomDigits: 5, stripLeadingDigits: true })
    form.setValue('user.userId', username)
  }

  const onSubmit = async (data: CreateUserSchema) => {
    try {
      await createUserMutation.mutateAsync(data);
      toast.success("User created successfully");
      form.reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Failed to create user";
      toast.error(message);
    }
  }

  const aadhaarNumber = form.watch('user.aadhaarNumber')
  const role = form.watch('user.role')
  const email = form.watch('user.email')
  const photo = form.watch('documents.photo')
  const aadhaarFront = form.watch('documents.aadhaarFront')
  const aadhaarBack = form.watch('documents.aadhaarBack')
  const userId = form.watch('user.userId')
  const phone = form.watch('user.phone')

  useEffect(() => {
    debounceEmailCheck(email);
    debouncePhoneCheck(phone);
    debounceUserIdCheck(userId);
    debounceAadhaarNumberCheck(aadhaarNumber);

  }, [email, phone, userId, aadhaarNumber, debounceEmailCheck, debouncePhoneCheck, debounceUserIdCheck, debounceAadhaarNumberCheck]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="space-y-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="h-5 w-5 mr-2" />
                    Basic Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="user.name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="user.email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="Enter email address" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="user.phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number *</FormLabel>
                          <FormControl>
                            <Input placeholder="9876543210" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="user.userId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>User ID *</FormLabel>
                          <div className="flex space-x-2">
                            <FormControl>
                              <Input placeholder="Unique user ID" {...field} />
                            </FormControl>
                            <Button
                              type="button"
                              variant="outline"
                              onClick={generateUserId}
                              disabled={!email || form.formState.isSubmitting}
                            >
                              Generate
                            </Button>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="user.aadhaarNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Aadhaar Number {role === 'USER' ? "*" : ""}</FormLabel>
                          <FormControl>
                            <Input placeholder="12-digit Aadhaar number" {...field} />
                          </FormControl>
                          <FormMessage />
                          <FormDescription>
                            If provided, both Aadhaar front and back images will be required
                          </FormDescription>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="user.role"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Role *</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a role" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="USER">Customer</SelectItem>
                              <SelectItem value="SHOP_OWNER">Shop Owner</SelectItem>
                              <SelectItem value="ADMIN">Admin</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Security Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Security Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="user.password"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Password *</FormLabel>
                          <FormControl>
                            <Input type="password" placeholder="Enter password" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Additional Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Additional Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="user.address"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Address {role === 'USER' ? "*" : ""}</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Complete address" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Document Upload */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileImage className="h-5 w-5 mr-2" />
                    Document Upload
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormField
                      control={form.control}
                      name="documents.photo"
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
                              maxFiles: 1, maxFileSize: 2000000,
                              sources: ["local", "camera"],
                              resourceType: "image",
                              folder: "kisna-card/photo",
                              clientAllowedFormats: ["jpg", "jpeg", "png"]
                            }}
                          >
                            {({ open }) => (
                              <div
                                onClick={() => open()}
                                className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                              >
                                {
                                  photo.length > 0 ? (
                                    <CldImage src={photo} alt="Uploaded Photo" width={100} height={100} className="w-full h-full object-cover" crop="fit" />
                                  ) : (
                                    <>
                                      <Upload className="h-8 w-8 text-gray-400" />
                                      <span className="text-sm text-gray-600 mt-2">
                                        &quot;Upload Photo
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
                    <FormField
                      control={form.control}
                      name="documents.aadhaarFront"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Aadhaar Front {role === 'USER' ? '*' : aadhaarNumber ? '*' : ''}</FormLabel>

                          <CldUploadWidget
                            signatureEndpoint="/api/sign-cloudinary-params"
                            onSuccess={(result) => {
                              const secureUrl = typeof result?.info === "object" && "secure_url" in result.info
                                ? (result.info as { secure_url: string }).secure_url
                                : "";
                              field.onChange(secureUrl);
                              if (secureUrl) {
                                toast.success("Aadhaar front uploaded successfully");
                              } else {
                                toast.error("Failed to upload Aadhaar front");
                              }
                            }}
                            uploadPreset="kisna-card"
                            options={{
                              maxFiles: 1, maxFileSize: 2000000,
                              sources: ["local", "camera"],
                              resourceType: "image",
                              folder: "kisna-card/aadhaar-front",
                              clientAllowedFormats: ["jpg", "jpeg", "png"]
                            }}
                          >
                            {({ open }) => (
                              <div
                                onClick={() => open()}
                                className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                              >
                                {
                                  aadhaarFront ? (
                                    <CldImage src={aadhaarFront} alt="Uploaded Aadhaar Front" width={100} height={100} className="w-full h-full object-cover" crop="fit" />
                                  ) : (
                                    <>
                                      <Upload className="h-8 w-8 text-gray-400" />
                                      <span className="text-sm text-gray-600 mt-2">
                                        &quot;Upload Aadhaar Front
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
                    <FormField
                      control={form.control}
                      name="documents.aadhaarBack"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Aadhaar Back {role === 'USER' ? '*' : aadhaarNumber ? '*' : ''}</FormLabel>
                          <CldUploadWidget
                            signatureEndpoint="/api/sign-cloudinary-params"
                            onSuccess={(result) => {
                              const secureUrl = typeof result?.info === "object" && "secure_url" in result.info
                                ? (result.info as { secure_url: string }).secure_url
                                : "";
                              field.onChange(secureUrl);
                              if (secureUrl) {
                                toast.success("Aadhaar back uploaded successfully");
                              } else {
                                toast.error("Failed to upload Aadhaar back");
                              }
                            }}
                            uploadPreset="kisna-card"
                            options={{
                              maxFiles: 1, maxFileSize: 2000000,
                              sources: ["local", "camera"],
                              resourceType: "image",
                              folder: "kisna-card/aadhaar-back",
                              clientAllowedFormats: ["jpg", "jpeg", "png"]
                            }}
                          >
                            {({ open }) => (
                              <div
                                onClick={() => open()}
                                className="cursor-pointer flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400"
                              >
                                {
                                  aadhaarBack ? (
                                    <CldImage src={aadhaarBack} alt="Uploaded Aadhaar Back" width={100} height={100} className="w-full h-full object-cover" crop="fit" />
                                  ) : (
                                    <>
                                      <Upload className="h-8 w-8 text-gray-400" />
                                      <span className="text-sm text-gray-600 mt-2">
                                        &quot;Upload Aadhaar Back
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

                  </div>
                </CardContent>
              </Card>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => form.reset()}
                  disabled={form.formState.isSubmitting}
                >
                  Reset Form
                </Button>
                <Button
                  type="submit"
                  disabled={
                    form.formState.isSubmitting ||
                    !form.formState.isValid ||
                    emailData?.available === false ||
                    phoneData?.available === false ||
                    userIdData?.available === false ||
                    (role === 'USER' && aadhaarNumberData?.available === false) ||
                    ((role === 'ADMIN' || role === 'SHOP_OWNER') && aadhaarNumber.length > 0 && aadhaarNumberData?.available === false)
                  }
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
                      Create User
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
