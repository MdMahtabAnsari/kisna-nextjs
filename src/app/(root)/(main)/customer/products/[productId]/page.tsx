import { Product } from "@/components/products/product";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/options"; // adjust path as needed

export default async function ProductPage({ params }: { params: Promise<{ productId: string }> }) {
    const { productId } = await params;
    const session = await getServerSession(authOptions);
    const userId = session?.user?.id as string;
    return <Product productId={productId} userId={userId} />;
}