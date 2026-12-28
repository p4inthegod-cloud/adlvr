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
          padding: "64px 72px",
          fontFamily: "sans-serif",
          border: "2px solid #1F1F23",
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
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                fontSize: "40px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
              }}
            >
              <span>ADLVR</span>
              <span style={{ color: "#C8FF00", marginLeft: "4px" }}>/</span>
            </div>
            <div
              style={{
                fontSize: "16px",
                color: "#A1A1AA",
                borderLeft: "1px solid #27272A",
                paddingLeft: "16px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              CREATIVE STRATEGY &amp; TRAFFIC LEVERAGE
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: "#C8FF00",
              color: "#000000",
              padding: "10px 20px",
              borderRadius: "999px",
              fontSize: "16px",
              fontWeight: 700,
              letterSpacing: "0.03em",
            }}
          >
            МАТРИЦА 3×3 ЗА 48 ЧАСОВ
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "980px" }}>
          <div
            style={{
              fontSize: "62px",
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.035em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Останавливаем выгорание рекламы</span>
            <span style={{ color: "#C8FF00" }}>и снижаем цену заявки без ТЗ.</span>
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#A1A1AA",
              lineHeight: 1.4,
            }}
          >
            30 дней креативной стратегии и производства связок под ключ для Meta, Telegram и РСЯ.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #27272A",
            paddingTop: "28px",
            fontSize: "20px",
            color: "#D4D4D8",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <span>15 мин бриф → старт 48ч</span>
            <span style={{ color: "#52525B" }}>•</span>
            <span>27–36 связок / мес</span>
            <span style={{ color: "#52525B" }}>•</span>
            <span>Гарантия пробития CTR</span>
          </div>
          <div style={{ color: "#C8FF00", fontWeight: 700 }}>adlvr.com</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
