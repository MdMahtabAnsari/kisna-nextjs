import DashboardLayout from '@/components/layout/dashboard-layout'
import { ReactNode } from 'react'
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options"; // adjust path as needed
import { redirect } from "next/navigation";

export default async function RootLayout({ children }: { children: ReactNode }) {
    const session = await getServerSession(authOptions);
    if (!session) {
        // If no session exists, redirect to the sign-in page
        redirect('/auth/signin');
    }
    const user = session.user;

    return (
        <DashboardLayout user={user}>
            {children}
        </DashboardLayout>
    )
}
