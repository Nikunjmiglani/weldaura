import Link from "next/link";
import { getMaterial, type Product } from "@/lib/data";
import Photo from "./Photo";

export default function ProductCard({
  product,
  ratio = "aspect-[4/3]",
  sizes,
  priority = false,
}: {
  product: Product;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const material = getMaterial(product.material);
  return (
    <article className="group">
      <Link href={`/property/${product.slug}`} aria-label={`${product.title}, view details`} className="block">
        <div className={`plate relative w-full overflow-hidden bg-paper-2 ${ratio}`}>
          <Photo
            src={product.image}
            alt={product.alt}
            sizes={sizes}
            priority={priority}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-6">
        <div>
          <h3 className="display-md">
            <Link href={`/property/${product.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-4">
              {product.title}
            </Link>
          </h3>
          <p className="mt-1 text-ink/70">
            {product.type}
            {material && (
              <>
                {" "}
                in{" "}
                <Link href={`/status/${material.slug}`} className="link-line">
                  {material.label}
                </Link>
              </>
            )}
          </p>
        </div>
        <Link href={`/property/${product.slug}`} className="link-line mt-2 shrink-0 font-semibold" tabIndex={-1} aria-hidden="true">
          Details
        </Link>
      </div>
    </article>
  );
}
