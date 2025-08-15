export default async function Page({ params }: { params: Promise<{ shopId: string }> }) {
    const { shopId } = await params;

    return <div>Shop ID: {shopId}</div>;
}
