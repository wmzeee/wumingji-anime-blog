import { ImageResponse } from "next/og";

export const alt = "Wumingji Archive · Personal fantasy database";
export const size = {
  width: 1200,
  height: 630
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
          position: "relative",
          overflow: "hidden",
          background:
            "radial-gradient(circle at 82% 22%, rgba(126, 100, 230, .34), transparent 34%), linear-gradient(135deg, #080a17 0%, #151631 55%, #20204a 100%)",
          color: "#f0edf8",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 34,
            border: "1px solid rgba(183, 175, 235, .24)",
            display: "flex"
          }}
        />
        <div
          style={{
            width: "68%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "74px 82px"
          }}
        >
          <div
            style={{
              color: "#9f91ff",
              fontSize: 20,
              letterSpacing: 7,
              textTransform: "uppercase"
            }}
          >
            WUMINGJI ARCHIVE / ONLINE
          </div>
          <div
            style={{
              marginTop: 34,
              fontSize: 74,
              letterSpacing: 8,
              lineHeight: 1.1
            }}
          >
            WUMINGJI ARCHIVE
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 30,
              maxWidth: 730,
              color: "#b9b5cc",
              fontSize: 27,
              lineHeight: 1.65
            }}
          >
            <span>PERSONAL FANTASY DATABASE</span>
            <span>DRAFTS / STORIES / STRANGE THINGS</span>
          </div>
        </div>
        <div
          style={{
            width: "32%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <div
            style={{
              width: 250,
              height: 250,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(159, 145, 255, .5)",
              borderRadius: 32,
              background: "rgba(13, 15, 35, .72)",
              boxShadow: "0 0 80px rgba(108, 89, 223, .25)",
              fontSize: 74,
              color: "#b6aaff"
            }}
          >
            WMGJ
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            right: 78,
            bottom: 60,
            color: "#72c4d3",
            fontSize: 18,
            letterSpacing: 4
          }}
        >
          DATA SHADOW / ARCHIVE ADMINISTRATOR
        </div>
      </div>
    ),
    size
  );
}
