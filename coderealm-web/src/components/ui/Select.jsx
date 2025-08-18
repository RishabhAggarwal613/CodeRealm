import { forwardRef } from "react";

const Select = forwardRef(function Select({ className = "", children, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={`h-10 w-full rounded-md border bg-background px-3 text-sm ${className}`}
      {...props}
    >
      {children}
    </select>
  );
});

export default Select;
