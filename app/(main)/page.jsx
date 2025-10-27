import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Page() {
    return (
        <div className="">
            <Link
                href={"/editor"}
            >
                <Button>
                    Create template
                </Button>
            </Link>
            Welcome to email builder
        </div>
    );
}
