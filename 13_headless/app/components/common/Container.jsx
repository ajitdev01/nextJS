export default function Container({
  children,
  className = "",
  as: Component = "div",
  ...props
}) {
  return (
    <Component className={`luxury-container ${className}`.trim()} {...props}>
      {children}
    </Component>
  );
}
