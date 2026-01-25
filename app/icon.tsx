import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 18,
          background: "#D4745B",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#FAF7F0",
          fontWeight: 700,
          fontFamily: "Georgia, serif",
          borderRadius: 6,
          letterSpacing: "-0.5px",
        }}
      >
        AQ
      </div>
    ),
    {
      ...size,
    }
  );
}
