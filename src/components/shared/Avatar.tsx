import { cn, initials } from "@/lib/utils";

export default function Avatar({
  name,
  image,
  className,
}: {
  name?: string | null;
  image?: string | null;
  className?: string;
}) {
  return image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={image} alt={name ?? "Profile"} referrerPolicy="no-referrer" className={cn("size-9 rounded-full object-cover", className)} />
  ) : (
    <span className={cn("grid size-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground", className)}>
      {initials(name)}
    </span>
  );
}
