"use client";
import Canvas from "@/components/Canvas";
import EditorHeader from "@/components/EditorHeader";
import ElementsSidebar from "@/components/ElementsSidebar";
import Settings from "@/components/Settings";
import Image from "next/image";
import { useState } from "react";

export default function Page() {
  const [viewHTMLCode, setViewHTMLCode] = useState(false);
  return (
    <div className="">
      <EditorHeader setViewHTMLCode={setViewHTMLCode}/>
      <div className="grid grid-cols-5">
        <ElementsSidebar/>
        <div className="col-span-3 bg-gray-100">
          <Canvas viewHTMLCode={viewHTMLCode} setViewHTMLCode={setViewHTMLCode} />
        </div>
        <Settings />
      </div>
    </div>
  );
}
