interface Props {
  message?: string | null
}

export function ErrorMessage({ message }: Props) {
  if (!message) return null
  return <div role="alert">Error: {message}</div>
}

export default ErrorMessage
