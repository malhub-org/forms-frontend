export default function FormHeading({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h1 className="text-balance font-headline text-[40px] leading-none tracking-[-0.03em] text-foreground lg:text-[48px]">
      {children}
    </h1>
  );
}
