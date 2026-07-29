interface Props {
  src: string
  alt?: string
  width?: number
}

export function Thumbnail({ src, alt = '', width = 100 }: Props) {
  return <img src={src} alt={alt} width={width} />
}

export default Thumbnail
