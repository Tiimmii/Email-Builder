"use client";
import Layout from '@/constants/Layout';
import { dragDropElementStore, selectedElementStore, templateElementStore } from '@/store/ZStore';
import React, { useEffect, useMemo, useRef, useState } from 'react'
import ButtonComponent from '../Elements/ButtonComponent';
import TextComponenet from '../Elements/TextComponenet';
import ImageComponent from '../Elements/ImageComponent';
import LogoComponent from '../Elements/LogoComponent';
import DividerComponent from '../Elements/DividerComponent';
import { ArrowDown, ArrowUp, Trash } from 'lucide-react';

const ColumnLayout = ({ layout }) => {
    const [dragOver, setDragOver] = useState(null);
    const { templateLayout, setTemplateLayout } = templateElementStore();
    const { dragElementLayout } = dragDropElementStore();
    const { selectedElement, setSelectedElement } = selectedElementStore();

    const handleDragOver = (e, index) => {
        e.preventDefault();
        e.stopPropagation();

        const draggedType =
            dragElementLayout?.dragLayout?.type || dragElementLayout?.dragElement?.type;

        // ❌ Block dropping "column" inside another column
        if (draggedType === "column") {
            e.dataTransfer.dropEffect = "none";
            setDragOver({ index, invalid: true });
            return;
        }

        // ✅ Allowed drop
        e.dataTransfer.dropEffect = "move";
        setDragOver({ index, columnId: layout?.id, invalid: false });
    };

    const handleDragLeave = () => setDragOver(null);

    const handleDragDrop = () => {
        // ❌ If invalid, ignore
        if (dragOver?.invalid) return;

        const index = dragOver?.index;
        const updatedTemplate = [...templateLayout];

        let layoutIndex = updatedTemplate.findIndex((L) => L.id === layout?.id);

        console.log(updatedTemplate)

        console.log(layoutIndex)
        if (layoutIndex === -1) {
            updatedTemplate.push({
                id: Date.now(),
                dragLayout: { ...Layout[0] },
            });
            layoutIndex = updatedTemplate.length - 1;
        }

        const layoutToUpdate = { ...updatedTemplate[layoutIndex] };
        const columnsCopy = layoutToUpdate.columns != undefined
            ? [...layoutToUpdate.columns]
            : Array.from({ length: layout.numOfCol }).map(() => []);

        const columnItems = [...(columnsCopy[index] || [])];

        const draggedItem = dragElementLayout.dragElement;

        if (draggedItem) columnItems.push(draggedItem);

        columnsCopy[index] = columnItems;
        layoutToUpdate.columns = columnsCopy;
        updatedTemplate[layoutIndex] = layoutToUpdate;

        setTemplateLayout(updatedTemplate);
        setDragOver(null);
    };

    const handleDeleteLayout = (id) => {
        const updatedTemplate = templateLayout.filter((T) => T.id !== id);
        setTemplateLayout(updatedTemplate);
        setSelectedElement(null);
    };

    const handleMoveUp = (id) => {
        const templateCopy = [...templateLayout];
        const index = templateCopy.findIndex((L)=>L.id === id);
        if(index > 0){
            [templateCopy[index - 1], templateCopy[index]] = [templateCopy[index], templateCopy[index - 1]];
        }
        setTemplateLayout(templateCopy);
    };

    const handleMoveDown = (id) => {
        const templateCopy = [...templateLayout];
        const index = templateCopy.findIndex((L)=>L.id === id);
        if(index !== -1 && index < templateCopy.length - 1){
            [templateCopy[index], templateCopy[index + 1]] = [templateCopy[index + 1], templateCopy[index]];
        }
        setTemplateLayout(templateCopy);
    };


    const getElementComponent = (element) => element?.type === "Button" ? <ButtonComponent {...element} /> : element?.type === "Text" ? <TextComponenet {...element} /> : element.type === "Image" ? <ImageComponent {...element} /> : element.type === "Logo" ? <LogoComponent {...element} /> : element.type === "Divider" ? <DividerComponent /> : element?.type;

    const currentLayout = templateLayout.find((L) => L.id === layout?.id);

    return (
        <div className='relative'>
            <div
                data-layout-container="true"
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${layout?.numOfCol}, 1fr)`,
                    gap: 0,
                }}
                className={`transition-all relative ${selectedElement?.layoutId === layout?.id
                    ? "border border-blue-400 border-dashed"
                    : "border border-transparent"
                    }`}
            >
                {Array.from({ length: layout?.numOfCol }).map((box, index) => {
                    const isInvalid = dragOver?.index === index && dragOver?.invalid;
                    const isActive = dragOver?.index === index && !dragOver?.invalid;
                    const columnContent = currentLayout?.columns?.[index] || [];

                    return (
                        <React.Fragment key={`${layout?.id}-${index}`}>
                            <div
                                onDragOver={(e) => { handleDragOver(e, index) }}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDragDrop}
                                onClick={() => {
                                    // Clicking empty column should also select the column itself
                                    setSelectedElement({
                                        layoutId: layout?.id,
                                        columnIndex: index,
                                        element: null,  // or undefined
                                    });
                                }}
                                className={`border-wrapper p-2 justify-center transition-all ${isInvalid
                                    ? "bg-red-100 cursor-not-allowed border border-dotted"
                                    : isActive
                                        ? "bg-green-100 cursor-move"
                                        : !columnContent.length > 0 && "bg-gray-100 cursor-pointer border border-dotted"
                                    }`}
                                key={index}
                            >
                                {templateLayout
                                    .find((L) => L.id === layout?.id)
                                    ?.columns?.[index]?.map((element, i) => (
                                        <div
                                            key={`${layout?.id}-${index}-${element?.id || i}`}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setSelectedElement({
                                                    layoutId: layout?.id,
                                                    columnIndex: index,
                                                    element: element,
                                                    index: i
                                                })
                                            }}
                                            className={`${selectedElement?.index === i && selectedElement?.element === element ? "border-2 border-blue-500" : ""}`}
                                        >
                                            {getElementComponent(element)}
                                        </div>
                                    ))}

                                <span
                                    className={`text-xs ${isInvalid ? "text-red-500" : "text-gray-400"
                                        }`}
                                >
                                    {isInvalid ? "Cannot drop column here" : "Drop element here"}
                                </span>
                            </div>
                            {
                                selectedElement?.layoutId === layout?.id && selectedElement?.columnIndex === index && (
                                    <div key={`${layout?.id}-${index}-${selectedElement?.element?.toString() ?? `${index}-${Math.random()}`}`} className='flex flex-col gap-1 absolute -right-7 layout-config'>
                                        <div
                                            className='p-2 hover:cursor-pointer hover:scale-[1.07] hover:shadow-sm transition-all'
                                            onClick={() => handleDeleteLayout(layout?.id)}
                                        >
                                            <Trash className='h-4 w-4 text-red-500 bg-gray-100 rounded-full' />
                                        </div>
                                        <div
                                            className='p-2 hover:cursor-pointer rounded-full hover:scale-[1.07] hover:shadow-sm transition-all'
                                            onClick={() => handleMoveUp(layout?.id)}
                                        >
                                            <ArrowUp className='h-4 w-4 text-black bg-gray-100 rounded-full' />
                                        </div>
                                        <div
                                            className='p-2 hover:cursor-pointer rounded-full hover:scale-[1.07] hover:shadow-sm transition-all'
                                            onClick={() => handleMoveDown(layout?.id)}
                                        >
                                            <ArrowDown className='h-4 w-4 text-black bg-gray-100 rounded-full' />
                                        </div>
                                    </div>
                                )
                            }
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};

export default ColumnLayout;
