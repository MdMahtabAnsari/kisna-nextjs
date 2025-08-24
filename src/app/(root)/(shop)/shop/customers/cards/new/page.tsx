'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form'
import { toast } from 'sonner'
import { CreditCard, Save, QrCode } from 'lucide-react'
import { Filter } from '@/components/shop-owner/card/new/filter'
import { customAlphabet } from 'nanoid';
import { createCardSchemaShopOwner, CreateCardSchemaShopOwner } from '@/lib/schema/shop-owner/card'
import { createCard } from '@/lib/api/shop-owner/card'
import { isCardNoAvailable as cardAvailiblity } from '@/lib/api/card'
import { useDebounceCallback } from 'usehooks-ts'
import { useEffect, useState } from 'react'
import { cardNoObj } from '@/lib/schema/card'


export default function IssueNewCardPage() {
    const form = useForm<CreateCardSchemaShopOwner>({
        resolver: zodResolver(createCardSchemaShopOwner),
        defaultValues: {
            cardNo: '',
            type: 'STANDARD',
            userId: '',
            points: '0'
        },
        mode: 'all'
    })

    const [isCardNoAvailable, setIsCardNoAvailable] = useState<boolean>(false);
    const [debounceCardNo, setDebounceCardNo] = useState<string>('');
    const debounceCardNoCheck = useDebounceCallback(setDebounceCardNo, 500)

    const generateCardNumber = () => {
        const cardNumber = customAlphabet('1234567890', 16)()
        form.setValue('cardNo', cardNumber)
    }

    const onSubmit = async (data: CreateCardSchemaShopOwner) => {
        const response = await createCard(data);
        if (response.status === 'success') {
            toast.success('Card issued successfully!')
            form.reset()
        }
        else {
            toast.error('Failed to issue card')
        }
    }

    const handleUserChange = (userId: string) => {
        form.setValue('userId', userId)
    }

    const resetForm = () => {
        form.reset()
    }

    const cardNo = form.watch('cardNo')
    const points = form.watch('points')
    const type = form.watch('type')
    const userId = form.watch('userId')

    useEffect(() => {
        debounceCardNoCheck(cardNo);

    }, [cardNo, debounceCardNoCheck])

    useEffect(() => {
        const checkAvailability = async () => {
            if (debounceCardNo) {
                if (!cardNoObj.safeParse({ cardNo: debounceCardNo }).success) {
                    setIsCardNoAvailable(false);
                    return;
                }
                const result = await cardAvailiblity({ cardNo: debounceCardNo });
                if (result.status === "success") {
                    setIsCardNoAvailable(result.data.available);
                    if (!result.data.available) {
                        form.setError("cardNo", {
                            type: "manual",
                            message: "Email is already taken",
                        });
                    }

                } else {
                    setIsCardNoAvailable(false);
                    toast.error(result.message || "Failed to check card number availability");
                }
            }
        };
        checkAvailability();
    }, [debounceCardNo, form])

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">

                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Add New Card</h1>
                        <p className="text-gray-600">Create a new Card</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <div className="space-y-6">
                            {/* Customer and Shop Selection */}

                            <Filter
                                onUserChange={handleUserChange}
                                userId={userId}
                            />

                            {/* Hidden form fields for validation */}
                            <div className="hidden">
                                <FormField
                                    control={form.control}
                                    name="userId"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormControl>
                                                <Input {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            {/* Display validation errors */}
                            {form.formState.errors.userId && (
                                <p className="text-sm text-red-600 mt-2">{form.formState.errors.userId.message}</p>
                            )}
                            {/* Card Configuration */}
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center">
                                        <CreditCard className="h-5 w-5 mr-2" />
                                        Card Configuration
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        <FormField
                                            control={form.control}
                                            name="type"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Card Type *</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Select card type" />
                                                            </SelectTrigger>
                                                        </FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="STANDARD">Standard Card</SelectItem>
                                                            <SelectItem value="PREMIUM">Premium Card</SelectItem>
                                                            <SelectItem value="VIP">VIP Card</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="cardNo"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Card Number *</FormLabel>
                                                    <div className="flex space-x-2">
                                                        <FormControl>
                                                            <Input
                                                                placeholder="Auto-generated"
                                                                {...field}
                                                                readOnly
                                                                className="bg-gray-100"
                                                            />
                                                        </FormControl>
                                                        <Button
                                                            type="button"
                                                            variant="outline"
                                                            onClick={generateCardNumber}
                                                            disabled={form.formState.isSubmitting}
                                                        >
                                                            Generate
                                                        </Button>
                                                    </div>
                                                    <FormDescription>
                                                        Click generate to create a unique card number
                                                    </FormDescription>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="points"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Initial Points</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            placeholder='Enter the initial points'
                                                            {...field}
                                                        />
                                                    </FormControl>
                                                    <FormDescription>
                                                        Optional initial points for the card
                                                    </FormDescription>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />
                                    </div>
                                </CardContent>
                            </Card>

                            {/* Card Preview */}
                            {userId && cardNo && (
                                <Card>
                                    <CardHeader>
                                        <CardTitle className="flex items-center">
                                            <QrCode className="h-5 w-5 mr-2" />
                                            Card Preview
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white max-w-md">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-lg font-bold">KISNA REWARD CARD</h3>
                                                    <p className="text-sm opacity-90">{type}</p>
                                                </div>
                                                <div className="w-8 h-8 bg-white/20 rounded"></div>
                                            </div>
                                            <div className="mb-4">
                                                <p className="text-lg font-mono tracking-wider">{cardNo}</p>
                                            </div>
                                            <div className="flex justify-between">
                                                <div className="text-right">
                                                    <p className="text-xs opacity-75">POINTS {points || 0}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            )}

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
                                    disabled={!form.formState.isValid || form.formState.isSubmitting || !isCardNoAvailable}
                                    className="min-w-32"
                                >
                                    {form.formState.isSubmitting ? (
                                        <div className="flex items-center">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                            Issuing...
                                        </div>
                                    ) : (
                                        <>
                                            <Save className="h-4 w-4 mr-2" />
                                            Issue Card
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