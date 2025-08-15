interface LoaderProps {
    message?: string;
}

export function Loader({ message }: LoaderProps) {
    return (
        <div className="flex items-center justify-center h-64">
            <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
                <p className="mt-4 text-gray-600">{message || 'Loading...'}</p>
            </div>
        </div>
    )
}