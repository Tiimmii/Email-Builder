import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Layout({
  children,
}) {
  return (
    <>
      <div className="">
        {children}
      </div>
    </>
  );
}
