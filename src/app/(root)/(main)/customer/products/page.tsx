import { Products } from "@/components/products/products";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options"; // adjust path as needed
import { Role } from "../../../../../../generated/prisma";

export default async function Page(){
    const session = await getServerSession(authOptions);
    const userId = session?.user.id as string;
    const role = session?.user.role as Role;

    return <Products userId={userId} role={role} />;
}