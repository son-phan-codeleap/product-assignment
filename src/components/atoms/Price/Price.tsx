interface Props {
  value: number
}

export function Price({ value }: Props) {
  const formatted = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)
  return <span>{formatted}</span>
}

export default Price
