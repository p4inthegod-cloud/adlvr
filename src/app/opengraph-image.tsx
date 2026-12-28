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
          backgroundColor: "#000000",
          color: "#FFFFFF",
          padding: "68px 76px",
          fontFamily: "sans-serif",
          border: "2px solid #1C1C21",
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
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "38px", fontWeight: 700, letterSpacing: "-0.03em" }}>
              ADLVR
            </span>
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#C8FF00",
                marginTop: "10px",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#C8FF00",
              color: "#09090B",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "17px",
              fontWeight: 600,
            }}
          >
            Meta · Telegram · РСЯ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "60px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Останавливаем выгорание рекламы</span>
            <span style={{ color: "#C8FF00" }}>и снижаем цену заявки без ТЗ</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#B8B8C2",
              lineHeight: 1.45,
            }}
          >
            Первая матрица 3×3 через 48 часов · До 36 связок в месяц под ключ
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #232329",
            paddingTop: "26px",
            fontSize: "21px",
            color: "#D4D4D8",
          }}
        >
          <span>15 минут на старте → запуск за 48 часов</span>
          <span style={{ color: "#C8FF00", fontWeight: 600 }}>adlvr.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
