import React from "react";

export default function Screenshot(props: { src: string; alt: string }) {
  return (
    <img
      src={props.src}
      alt={props.alt}
      style={{
        display: "block",
        margin: "auto",
        height: "auto",
        maxWidth: "150%",
        zoom: 2 / 3,
      }}
    />
  );
}
