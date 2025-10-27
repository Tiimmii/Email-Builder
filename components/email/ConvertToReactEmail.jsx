// src/lib/convertTemplateToReactEmail.tsx
import React from "react";
import { Section, Row, Column, Text, Button } from "@react-email/components";

export const convertTemplateToReactEmail = (templateLayout) => {
  return templateLayout.map((layout, index) => (
    <Section key={index}>
      <Row>
        {layout.columns.map((col, colIndex) => (
          <Column key={colIndex}>
            {col.map((el, elIndex) => {
              switch (el.type) {
                case "Text":
                  return <Text key={elIndex}>{el.textarea}</Text>;
                case "Button":
                  return (
                    <Button key={elIndex} href={el.url || "#"} style={{ background: "#7C3AED", color: "#fff" }}>
                      {el.content}
                    </Button>
                  );
                default:
                  return null;
              }
            })}
          </Column>
        ))}
      </Row>
    </Section>
  ));
};
