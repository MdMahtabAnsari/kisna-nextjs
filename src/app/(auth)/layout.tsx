import { ReactNode } from "react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/app/api/auth/[...nextauth]/options"; // adjust path as needed

export default async function Layout({ children }: { children: ReactNode }) {
    const session = await getServerSession(authOptions);

    if (session) {
        console.log("User is authenticated:", session.user);
        if (session.user.role === "ADMIN") {
            redirect("/admin/dashboard");
        } else if (session.user.role === "SHOP_OWNER") {
            redirect("/shop/dashboard");
        } else if (session.user.role === "USER") {
            redirect("/customer/dashboard");
        } else {
            redirect("/unauthorized");
        }
    }

    return (
        <>
        {children}
        </>
    );
}