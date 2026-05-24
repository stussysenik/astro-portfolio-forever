import { cva } from "class-variance-authority";
import { twMerge } from "tailwind-merge";
import clsx from "clsx";

export { cva, clsx, twMerge };
export const cx = (...i: any[]) => twMerge(clsx(i));

export const btn = cva("dib f6 ttn button-reset pointer", {
  variants: {
    intent: {
      ghost: "bg-transparent",
      outline:
        "bg-transparent ba br1",
    },
    size: {
      sm: "ph2 pv1",
      md: "ph3 pv2",
    },
  },
  defaultVariants: { intent: "ghost", size: "sm" },
});

export const navLink = cva("db f5 nav-link", {
  variants: {
    active: {
      true: "fw6 active-link",
      false: "",
    },
  },
});

export const chip = cva("dib f6 br1", {
  variants: {
    color: {
      default: "",
      subtle: "subtle-chip",
      tag: "tag-chip",
    },
  },
  defaultVariants: { color: "default" },
});
