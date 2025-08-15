interface EmptyStateProps {
  message?: string
}

export function EmptyState({ message = "No cards found matching your criteria." }: EmptyStateProps) {
  return (
    <div className="text-center py-8 text-gray-500">
      {message}
    </div>
  )
}