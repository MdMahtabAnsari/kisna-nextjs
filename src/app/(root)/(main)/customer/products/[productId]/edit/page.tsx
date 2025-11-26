import { EditProductForm } from '@/components/products/form/edit-product';

import {api} from '@/trpc/server';

export default async function Page({ params }: { params: Promise<{ productId: string }> }) {
    const { productId } = await params;
    const product = await api.user.product.getProductById(productId)
    return <EditProductForm product={product} />;
}