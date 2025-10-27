import React from "react";
import { Section, Column, Text, Button, Img, Hr } from "@react-email/components";

export const convertTemplateToEmailJSX = (templateLayout) => {
  if (!Array.isArray(templateLayout)) return null;

  const layouts = templateLayout.map((layout, i) => (
    <Section key={i} style={{ width: "100%" }}>
      <table role="presentation" width="100%" cellPadding="0" cellSpacing="0" border="0">
        <tbody>
          <tr>
            {Array.from({ length: layout.numOfCol }).map((_, colIndex) => {
              const columnElements = layout.columns?.[colIndex] || [];
              return (
                <td key={colIndex} align="center" valign="top" width={`${100 / layout.numOfCol}%`}>
                  {columnElements.map((element, elIndex) => {
                    switch (element.type) {
                      case "Text":
                        return (
                          <Text key={elIndex} style={element.style}>
                            {element.textarea || "Sample Text"}
                          </Text>
                        );

                      case "Button":
                        return (
                          <Button
                            key={elIndex}
                            href={element.url || "#"}
                            style={{
                              backgroundColor: element.style.backgroundColor,
                              color: element.style.color,
                              padding: element.style.padding,
                              borderRadius: element.style.borderRadius,
                              fontSize: element.style.fontSize,
                              width: element.style.width?.replace("%", ""),
                              height: element.style.height?.replace("%", ""),
                              textAlign: "center",
                              display: "inline-block",
                              textDecoration: "none",
                            }}
                          >
                            {element.content || "Click Here"}
                          </Button>
                        );

                      case "Image":
                        return (
                          <Img
                            key={elIndex}
                            src={element.url}
                            alt={element.alt || ""}
                            width={element.style.width?.replace("%", "")}
                            height={element.style.height?.replace("%", "")}
                            style={{
                              borderRadius: element.style.borderRadius,
                              padding: element.style.padding,
                              display: "block",
                              margin: "0 auto",
                            }}
                          />
                        );

                      case "Logo":
                        return (
                          <Img
                            key={elIndex}
                            src={element.url}
                            alt={element.alt || "Logo"}
                            width={element.style.width?.replace("%", "")}
                            height={element.style.height?.replace("%", "")}
                            style={{
                              padding: element.style.padding,
                              display: "block",
                              margin: `${element.style.margin ?? "0 auto"}`
                            }}
                          />
                        );

                      case "Divider":
                        return (
                          <Hr
                            key={elIndex}
                            style={{
                              width: "100%",
                              borderColor: "#e0e0e0",
                              margin: "10px 0",
                            }}
                          />
                        );

                      case "SocialIcons":
                        return (
                          <table
                            key={elIndex}
                            role="presentation"
                            align="center"
                            style={{ margin: "10px auto", textAlign: "center" }}
                          >
                            <tbody>
                              <tr>
                                {element.socialIcons.map((icon, sIndex) => (
                                  <td key={sIndex} style={{ padding: "0 5px" }}>
                                    <a href={icon.url || "#"}>
                                      <img
                                        src={icon.icon}
                                        alt=""
                                        width={element.style.width}
                                        height={element.style.height}
                                        style={{ display: "inline-block" }}
                                      />
                                    </a>
                                  </td>
                                ))}
                              </tr>
                            </tbody>
                          </table>
                        );

                      default:
                        return null;
                    }
                  })}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
    </Section>
  ));

  return layouts;
};
