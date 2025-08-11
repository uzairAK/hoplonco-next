import EclipseHeaderSmooth from "./EclipseHeaderSmooth";

export default function DemoSection() {
  return (
    <div
      style={{
        // Paint the section background so the fade blends into it
        // background: 'white',
        background: 'linear-gradient(180deg, #000000, #ffffff)',

      }}
    >
      <EclipseHeaderSmooth
        height={160}
        gradientStart="#000000"
        gradientEnd="#ffffff"
        colorDirection="horizontal"
        mode="fade"        // try "blur" for a soft glow bottom
        fadeStart={0.65}   // start fading around 65% down
        // blurStdDev={12}
      />

      <section style={{ color: 'white', padding: '2rem 1rem', textAlign: 'center', background: 'transparent' }}>
        <h1 style={{ margin: 0, fontWeight: 800 }}>Sharp Top, Smooth Bottom</h1>
        <p style={{ maxWidth: 800, margin: '0.75rem auto 0' }}>
          The top edge is crisp. The bottom gently fades into the section background, so it looks like one continuous piece.
        </p>
      </section>
    </div>
  );
}
