import Container from "../common/Container";
import Badge from "../common/Badge";
import Breadcrumbs from "./Breadcrumbs";

export default function PageHeader({
  badge,
  title,
  description,
  align = "left",
}) {
  const isCentered = align === "center";

  return (
    <section className="relative overflow-hidden border-b border-[#29292E] bg-[#0E0E11] py-14 sm:py-20">
      {/* Subtle architectural gold glow & hairline framing */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.1),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent"
      />

      <Container className="relative">
        <div
          className={
            isCentered ? "mx-auto flex max-w-3xl flex-col items-center text-center" : "max-w-3xl"
          }
        >
          <Breadcrumbs />

          {badge && (
            <div className="mb-4">
              <Badge>{badge}</Badge>
            </div>
          )}

          <h1 className="font-serif text-4xl font-semibold leading-[1.1] tracking-tight text-[#F5F5F0] sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>

          {description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B4B4BE] sm:text-lg">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
