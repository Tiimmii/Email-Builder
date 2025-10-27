"use client";

import { selectedElementStore } from "@/store/ZStore";
import React, { useState } from "react";
import InputField from "./settings/InputField";
import ColorPickerField from "./settings/ColorPickerField";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import InputStyleField from "./settings/InputStyleField";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  AlignVerticalSpaceBetween,
  AlignVerticalJustifyCenter,
  AlignVerticalJustifyStart,
  AlignVerticalJustifyEnd,
} from "lucide-react";
import ImagePreview from "./settings/ImagePreview";

const Settings = () => {
  const { selectedElement, setSelectedElement } = selectedElementStore();

  const [dimensionUnit, setDimensionUnit] = useState("px"); // toggle between px or %

  if (!selectedElement?.element)
    return <div className="p-5 text-sm text-gray-500">No element selected</div>;

  const { element } = selectedElement;

  const onHandleStyleChange = (fieldName, fieldValue) => {
    const selectedCopy = {
      ...selectedElement,
      element: {
        ...element,
        style: {
          ...element.style,
          [fieldName]: fieldValue,
        },
      },
    };
    setSelectedElement(selectedCopy);
  };

  const onHandleOuterStyleChange = (fieldName, fieldValue) => {
    const selectedCopy = {
      ...selectedElement,
      element: {
        ...element,
        outerStyle: {
          ...element.outerStyle,
          [fieldName]: fieldValue,
        },
      },
    };
    setSelectedElement(selectedCopy);
  };

  const onHandleInputChange = (fieldName, value) => {
    const selectedCopy = { ...selectedElement };
    selectedCopy.element[fieldName] = value;
    setSelectedElement(selectedCopy);
  };

  const getNumeric = (val) => parseInt(val?.replace(/\D/g, "") || "0");

  return (
    <div className="p-5 space-y-6 max-h-screen overflow-y-auto">
      <h2 className="font-bold text-xl mb-4">Settings</h2>

      {/* Content Field */}
      {element?.content !== undefined && (
        <InputField
          label="Content"
          value={element?.content ?? ""}
          onHandleChange={(value) => onHandleInputChange("content", value)}
        />
      )}

      {element?.textarea !== undefined && (
        <InputField
          label="Text Area"
          value={element?.textarea ?? ""}
          onHandleChange={(value) => onHandleInputChange("textarea", value)}
        />
      )}

      {/* URL Field */}
      {element?.url !== undefined && (
        <InputField
          label="URL"
          value={element?.url ?? ""}
          onHandleChange={(value) => onHandleInputChange("url", value)}
        />
      )}

      {element?.type == "Image" && element?.url !== undefined && (
        <ImagePreview
            url={element?.url}
        />
      )}

      {/* Style Fields */}
      <ColorPickerField
        label="Background Color"
        value={element?.style?.backgroundColor ?? "#ffffff"}
        onHandleStyleChange={(value) =>
          onHandleStyleChange("backgroundColor", value)
        }
      />

      <ColorPickerField
        label="Text Color"
        value={element?.style?.color ?? "#000000"}
        onHandleStyleChange={(value) => onHandleStyleChange("color", value)}
      />

      {element?.style?.fontSize !== undefined && (
        <InputStyleField
          label={"Font Size"}
          value={element?.style?.fontSize}
          onHandleChange={(value) => onHandleStyleChange("fontSize", value)}
        />
      )}

      {element?.style?.borderRadius && (
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">
            Border Radius
          </label>
          <Slider
            min={0}
            max={50}
            step={1}
            value={[parseInt(element?.style?.borderRadius) || 0]}
            onValueChange={([v]) =>
              onHandleStyleChange("borderRadius", `${v}px`)
            }
          />
          <span className="text-xs text-gray-500">
            {parseInt(element?.style?.borderRadius) || 0}px
          </span>
        </div>
      )}

      {/* Font Weight */}
      <div>
        <Label>Font Weight</Label>
        <Select
          onValueChange={(value) => onHandleStyleChange("fontWeight", value)}
          defaultValue={element?.style?.fontWeight ?? "normal"}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select weight" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="normal">Normal</SelectItem>
            <SelectItem value="bold">Bold</SelectItem>
            <SelectItem value="lighter">Lighter</SelectItem>
            <SelectItem value="bolder">Bolder</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Text Align — replaced with ToggleGroup */}
      <div>
        <Label>Text Align</Label>
        <ToggleGroup
          type="single"
          value={element?.style?.textAlign ?? "left"}
          onValueChange={(value) => value && onHandleStyleChange("textAlign", value)}
          className="flex justify-between mt-2"
        >
          <ToggleGroupItem value="left" aria-label="Align left">
            <AlignLeft className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Align center">
            <AlignCenter className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="Align right">
            <AlignRight className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="justify" aria-label="Justify">
            <AlignJustify className="h-4 w-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Text Transform */}
      <div>
        <Label>Text Transform</Label>
        <Select
          onValueChange={(value) => onHandleStyleChange("textTransform", value)}
          defaultValue={element?.style?.textTransform ?? "none"}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select transform" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">None</SelectItem>
            <SelectItem value="uppercase">Uppercase</SelectItem>
            <SelectItem value="lowercase">Lowercase</SelectItem>
            <SelectItem value="capitalize">Capitalize</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Width and Height */}
      <div className="space-y-2">
        <Label>Unit Type</Label>
        <Select
          defaultValue={dimensionUnit}
          onValueChange={(val) => setDimensionUnit(val)}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="px">Pixels (px)</SelectItem>
            <SelectItem value="%">Percent (%)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label>Width</Label>
        <Slider
          value={[getNumeric(element?.style?.width) || 100]}
          min={10}
          max={dimensionUnit === "px" ? 800 : 100}
          step={1}
          onValueChange={(val) =>
            onHandleStyleChange("width", `${val[0]}${dimensionUnit}`)
          }
        />
      </div>

      <div>
        <Label>Height</Label>
        <Slider
          value={[getNumeric(element?.style?.height) || 100]}
          min={10}
          max={dimensionUnit === "px" ? 800 : 100}
          step={1}
          onValueChange={(val) =>
            onHandleStyleChange("height", `${val[0]}${dimensionUnit}`)
          }
        />
      </div>

      {/* Object Fit */}
      {["Image", "Logo", "LogoHeader"].includes(element?.type) && (
        <div>
          <Label>Object Fit</Label>
          <Select
            onValueChange={(value) => onHandleStyleChange("objectFit", value)}
            defaultValue={element?.style?.objectFit ?? "contain"}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select fit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="contain">Contain</SelectItem>
              <SelectItem value="cover">Cover</SelectItem>
              <SelectItem value="fill">Fill</SelectItem>
              <SelectItem value="none">None</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* --- OUTER STYLE CONTROLS --- */}
      <hr className="my-4 border-gray-300" />
      <h3 className="font-semibold text-lg">Container (Outer Style)</h3>

      {/* Outer BG Color */}
      <ColorPickerField
        label="Outer Background"
        value={element?.outerStyle?.backgroundColor ?? "#ffffff"}
        onHandleStyleChange={(value) =>
          onHandleOuterStyleChange("backgroundColor", value)
        }
      />

      {/* Outer Width */}
      <div>
        <Label>Outer Width</Label>
        <Slider
          value={[getNumeric(element?.outerStyle?.width) || 100]}
          min={10}
          max={dimensionUnit === "px" ? 1000 : 100}
          step={1}
          onValueChange={(val) =>
            onHandleOuterStyleChange("width", `${val[0]}${dimensionUnit}`)
          }
        />
      </div>

      {/* Outer Justify Content — replaced with ToggleGroup */}
      <div>
        <Label>Justify Content</Label>
        <ToggleGroup
          type="single"
          value={element?.outerStyle?.justifyContent ?? "center"}
          onValueChange={(value) =>
            value && onHandleOuterStyleChange("justifyContent", value)
          }
          className="flex justify-between mt-2"
        >
          <ToggleGroupItem value="flex-start" aria-label="Start">
            <AlignLeft className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Center">
            <AlignCenter className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="flex-end" aria-label="End">
            <AlignRight className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="space-between" aria-label="Space Between">
            <AlignVerticalSpaceBetween className="h-4 w-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Outer Align Items — replaced with ToggleGroup */}
      <div>
        <Label>Align Items</Label>
        <ToggleGroup
          type="single"
          value={element?.outerStyle?.alignItems ?? "center"}
          onValueChange={(value) =>
            value && onHandleOuterStyleChange("alignItems", value)
          }
          className="flex justify-between mt-2"
        >
          <ToggleGroupItem value="flex-start" aria-label="Top">
            <AlignVerticalJustifyStart className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="Center">
            <AlignVerticalJustifyCenter className="h-4 w-4" />
          </ToggleGroupItem>
          <ToggleGroupItem value="flex-end" aria-label="Bottom">
            <AlignVerticalJustifyEnd className="h-4 w-4" />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {/* Outer Display */}
      <div>
        <Label>Display</Label>
        <Select
          onValueChange={(value) => onHandleOuterStyleChange("display", value)}
          defaultValue={element?.outerStyle?.display ?? "flex"}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select display" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="block">Block</SelectItem>
            <SelectItem value="flex">Flex</SelectItem>
            <SelectItem value="grid">Grid</SelectItem>
            <SelectItem value="inline-flex">Inline Flex</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default Settings;
