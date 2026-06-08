import ParallaxBlurImage from './ParallaxBlurImage';

/**
 * Convenience wrapper: a full-width band with a blurred parallax background
 * image behind transparent / glass content.
 *
 * @param {{ image: string, speed?: number, blur?: number, overlay?: string,
 *           minHeight?: string, className?: string, children: React.ReactNode }} props
 */
export default function ParallaxSection({
  image,
  speed = 0.25,
  blur = 4,
  overlay,
  minHeight = '440px',
  className = '',
  children,
}) {
  return (
    <section className={`relative overflow-hidden flex items-center ${className}`} style={{ minHeight }}>
      <ParallaxBlurImage image={image} speed={speed} blur={blur} overlay={overlay} />
      <div className="relative z-10 w-full">{children}</div>
    </section>
  );
}
