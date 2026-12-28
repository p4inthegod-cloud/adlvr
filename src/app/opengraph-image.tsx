import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FFFFFF",
          color: "#1D1D1F",
          padding: "64px 74px",
          fontFamily: "sans-serif",
          border: "2px solid #E5E5EA",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor: "#1D1D1F",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "12px",
                  height: "12px",
                  borderRadius: "999px",
                  backgroundColor: "#C8FF00",
                }}
              />
            </div>
            <span style={{ fontSize: "34px", fontWeight: 700, letterSpacing: "-0.03em" }}>
              ADLVR
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#1D1D1F",
              color: "#FFFFFF",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            Meta · Telegram · РСЯ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "1000px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Реклама, которая приносит заявки,</span>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <span style={{ color: "#636368" }}>а не</span>
              <span
                style={{
                  backgroundColor: "#C8FF00",
                  color: "#1D1D1F",
                  padding: "2px 20px",
                  borderRadius: "18px",
                }}
              >
                выгорает.
              </span>
            </div>
          </div>
          <div
            style={{
              fontSize: "25px",
              color: "#636368",
              lineHeight: 1.45,
            }}
          >
            15 минут на бриф без ТЗ → первая матрица 3×3 через 48 часов · До 36 связок в месяц
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E5E5EA",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#636368",
          }}
        >
          <span>Креативная стратегия и сопровождение трафика под ключ</span>
          <span style={{ color: "#1D1D1F", fontWeight: 700 }}>adlvr.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
