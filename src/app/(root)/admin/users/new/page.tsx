'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { toast } from 'sonner'
import { User, Upload, FileImage, Save, ArrowLeft } from 'lucide-react'
import { CldUploadWidget, CldImage } from 'next-cloudinary'
import { CreateUserSchema, createUserSchema } from '@/lib/schema/user'
import { generateFromEmail } from "unique-username-generator";
import { createUser } from '@/lib/api/user'
import { useDebounceCallback } from 'usehooks-ts'
import {useState,useEffect} from 'react'
import { isIdentifierAvailable } from '@/lib/api/user'
import { identifierObj } from '@/lib/schema/user'

export default function AddUserPage() {
  const router = useRouter()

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
    const [isEmailAvailable, setIsEmailAvailable] = useState<boolean>(false);
    const [isPhoneAvailable, setIsPhoneAvailable] = useState<boolean>(false);
    const [isUserIdAvailable, setIsUserIdAvailable] = useState<boolean>(false);
    const [isAadhaarNumberAvailable, setIsAadhaarNumberAvailable] = useState<boolean>(false);

    const debounceEmailCheck = useDebounceCallback(setDebounceEmail, 500);
    const debouncePhoneCheck = useDebounceCallback(setDebouncePhone, 500);
    const debounceUserIdCheck = useDebounceCallback(setDebounceUserId, 500);
    const debounceAadhaarNumberCheck = useDebounceCallback(setDebounceAadhaarNumber, 500);
    useEffect(() => {
        const checkAvailability = async () => {
            if (debounceEmail) {
                if (!identifierObj.safeParse({ email: debounceEmail }).success) {
                    setIsEmailAvailable(false);
                    return;
                }
                const result = await isIdentifierAvailable({ email: debounceEmail });
                if (result.status === "success") {
                    setIsEmailAvailable(result.data.available);
                    if (!result.data.available) {
                        form.setError("user.email", {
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
                if (!identifierObj.safeParse({ phone: debouncePhone }).success) {
                    setIsPhoneAvailable(false);
                    return;
                }
                const result = await isIdentifierAvailable({ phone: debouncePhone });
                if (result.status === "success") {
                    setIsPhoneAvailable(result.data.available);
                    if (!result.data.available) {
                        form.setError("user.phone", {
                            type: "manual",
                            message: "Phone number is already taken",
                        });
                    }

                } else {
                    setIsPhoneAvailable(false);
                    toast.error(result.message || "Failed to check phone availability");
                }
            }
        };
        checkAvailability();
    }, [debouncePhone, form])
    useEffect(() => {
        const checkAvailability = async () => {
            if (debounceUserId) {
                if (!identifierObj.safeParse({ userId: debounceUserId }).success) {
                    setIsUserIdAvailable(false);
                    return;
                }
                const result = await isIdentifierAvailable({ userId: debounceUserId });
                if (result.status === "success") {
                    setIsUserIdAvailable(result.data.available);
                    if (!result.data.available) {
                        form.setError("user.userId", {
                            type: "manual",
                            message: "User ID is already taken",
                        });
                    }
                } else {
                    setIsUserIdAvailable(false);
                    toast.error(result.message || "Failed to check user ID availability");
                }
            }
        };
        checkAvailability();
    }, [debounceUserId, form])

    useEffect(() => {
        const checkAvailability = async () => {
            if (debounceAadhaarNumber) {
                if (!identifierObj.safeParse({ aadhaarNumber: debounceAadhaarNumber }).success) {
                    setIsAadhaarNumberAvailable(false);
                    return;
                }
                const result = await isIdentifierAvailable({ aadhaarNumber: debounceAadhaarNumber });
                if (result.status === "success") {
                    setIsAadhaarNumberAvailable(result.data.available);
                    if (!result.data.available) {
                        form.setError("user.aadhaarNumber", {
                            type: "manual",
                            message: "Aadhaar number is already taken",
                        });
                    }
                } else {
                    setIsAadhaarNumberAvailable(false);
                    toast.error(result.message || "Failed to check Aadhaar number availability");
                }
            }
        };
        checkAvailability();
    }, [debounceAadhaarNumber, form])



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
    const response = await createUser(data)
    if (response.status === 'success') {
      toast.success("User created successfully")
      form.reset()
    } else {
      toast.error(response.message || "Failed to create user")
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
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Add New User</h1>
              <p className="text-sm text-gray-600">Create a new user account</p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="default"
                onClick={() => router.push('/admin/users')}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Users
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
                    !isEmailAvailable ||
                    !isPhoneAvailable ||
                    !isUserIdAvailable ||
                    (role === 'USER' && !isAadhaarNumberAvailable) ||
                    ((role === 'ADMIN' || role === 'SHOP_OWNER') && aadhaarNumber.length>0 && !isAadhaarNumberAvailable)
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
