"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import Link from "next/link"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardFooter, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { EmailAuthSchema, emailAuthSchema } from "@/lib/schema/auth"
import { signIn, } from "next-auth/react"
import { Loader } from "lucide-react"


export default function Page() {
    const form = useForm<EmailAuthSchema>({
        resolver: zodResolver(emailAuthSchema),
        defaultValues: {
            email: "",
        },
        mode: "onChange",
    })

    const onSubmit = async (data: EmailAuthSchema) => {
        const result = await signIn("email", {
            redirect: false,
            email: data.email,
            callbackUrl: "/",
        })
        if (result?.error) {
            console.error("Sign in error:", result.error);
            toast.error("Sign in failed. Please check your email.", {
                description: result.error,
            });
        } else {
            toast.success("Sign in successful! Check your email for the link.");
        }
    }

    return (
        <div className="flex justify-center items-center min-h-screen bg-gray-100">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Sign In with Email</CardTitle>
                    <CardDescription>Enter your email to receive a sign-in link</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Enter your email" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="w-full cursor-pointer" disabled={form.formState.isSubmitting || !form.formState.isValid}>
                                {
                                    form.formState.isSubmitting ? (
                                        <Loader className="animate-spin mr-2" />
                                    ) : (
                                        "Send Sign In Link"
                                    )}

                            </Button>
                        </form>
                    </Form>
                </CardContent>
                <CardFooter className="flex flex-col items-center justify-center">
                    <Link href="/auth/signin">
                        <Button variant="link" className="cursor-pointer">
                            Sign in with Password
                        </Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
    )
}