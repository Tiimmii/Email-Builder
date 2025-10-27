"use client";
import { dragDropElementStore, selectedElementStore, templateElementStore, useScreenStore } from '@/store/ZStore'
import React, { useEffect, useRef, useState } from 'react'
import ColumnLayout from './LayoutElements/ColumnLayout';
import { sanitizeEmailHTML } from '@/lib/sanitizeHTML';
import { convertToEmailHTML } from '@/lib/manualEmailConverter';
import { convertTemplateToEmailJSX } from '@/lib/reactEmailConverter';
import { renderToStaticMarkup } from "react-dom/server";
import { Html, Head, Preview, Body, Container } from "@react-email/components";

const Canvas = ({ viewHTMLCode, setViewHTMLCode }) => {
    const { screenSize } = useScreenStore();
    const { dragElementLayout, setDragElementLayout } = dragDropElementStore();
    const { templateLayout, setTemplateLayout } = templateElementStore();
    const [dragOver, setDragOver] = useState(false);
    const { selectedElement, setSelectedElement } = selectedElementStore();
    const htmlRef = useRef();

    useEffect(() => {
        if (viewHTMLCode) {
            GetHTMLCode();
        }
        setViewHTMLCode(false);

    }, [viewHTMLCode])

    const dragOverHandler = (e) => {
        e.preventDefault();
        setDragOver(true);
    }

    const onDropHandle = (e) => {
        setDragOver(false);
        if (e.target.closest("[data-layout-container='true']")) return;
        if (dragElementLayout?.dragLayout) {
            setTemplateLayout([
                ...templateLayout, dragElementLayout.dragLayout
            ])
        }
    }

    const getLayoutComponent = (layout) => {
        if (layout.type == "column") {
            return <ColumnLayout layout={layout} />
        }
    }

    const GetHTMLCode = () => {
        if (htmlRef.current) {
            const htmlContent = htmlRef.current.innerHTML;
            const cleanHTML = sanitizeEmailHTML(htmlContent);
            // const emailCompatibleHTML = convertTemplateToEmailJSX(templateLayout);
            // const emailCompatibleHTML = convertTemplateToEmailJSX(templateLayout);
            // console.log(cleanHTML);
            // console.log("email compatible", emailCompatibleHTML)
            const emailJSX = convertTemplateToEmailJSX(templateLayout);
            const htmlString = renderToStaticMarkup(
                <Html>
                    <Head />
                    <Preview>This is a preview of your email</Preview>
                    <Body style={{ backgroundColor: "#f6f9fc" }}>
                        <Container style={{ backgroundColor: "#ffffff", padding: "5px" }}>
                            {emailJSX}
                        </Container>
                    </Body>
                </Html>
            );
            console.log("📧 Email HTML Output:\n", htmlString);
        }
    }

    useEffect(() => {
        if (typeof window === "undefined") return;

        const savedTemplate = localStorage.getItem("templateData");
        if (savedTemplate) {
            try {
                setTemplateLayout(JSON.parse(savedTemplate));
            } catch (error) {
                console.error("Failed to parse template data:", error);
            }
        }
    }, []);

    useEffect(() => {
        if (typeof window === "undefined") return;
        localStorage.setItem("templateData", JSON.stringify(templateLayout));
        console.log(templateLayout);
    }, [templateLayout]);
    

    useEffect(() => {
        if (!selectedElement || !selectedElement.element) return;

        const templateCopy = [...templateLayout]

        const layoutIndex = templateCopy.findIndex((L) => L?.id === selectedElement.layoutId);

        const layout = { ...templateCopy[layoutIndex] }

        const columns = [...(layout.columns || [])]

        const columnElements = [...(columns[selectedElement.columnIndex] || [])];

        columnElements[selectedElement.index] = selectedElement.element;

        columns[selectedElement.columnIndex] = columnElements;

        layout.columns = columns;

        templateCopy[layoutIndex] = layout;

        setTemplateLayout(templateCopy);

    }, [selectedElement])

    return (
        <div className='mt-20 flex justify-center px-3'>
            <div
                className={`bg-white p-6 w-full ${screenSize == "desktop" ? "max-w-2xl" : "max-w-md"} ${dragOver && "bg-purple-100!"}`}
                onDragOver={dragOverHandler}
                onDrop={(e) => onDropHandle(e)}
                onDragLeave={() => setDragOver(false)}
                ref={htmlRef}
            >
                {
                    templateLayout.length > 0 ? (
                        templateLayout.map((layout, index) => (
                            <div key={index}>
                                {getLayoutComponent(layout)}
                            </div>
                        ))
                    ) : (
                        <h2 className='p-4 text-center font-bold text-lg bg-gray-100 border border-dashed'>Add Layout Here</h2>
                    )
                }
            </div>
        </div>
    )
}

export default Canvas