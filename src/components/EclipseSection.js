import EclipseFooter from "./EclipseFooter";
import EclipseHeader from "./EclipseHeader";

const EclipseSection = ({
  children,
  height = 120,
  gradientStart = '#FFB347',
  gradientEnd = '#FFCC33',
  includeFooter = true,
  style = {},
  contentStyle = {},
}) => {
  return (
    <div className="" style={{ position: 'relative', overflow: 'hidden', ...style }}>
      <EclipseHeader height={height} gradientStart={gradientStart} gradientEnd={gradientEnd} />
      
      <div style={{ position: 'relative', zIndex: 1, ...contentStyle }}>
        {children}
      </div>
      
      {includeFooter && (
        <EclipseFooter height={height} gradientStart={gradientStart} gradientEnd={gradientEnd} />
      )}
    </div>
  );
};

export default EclipseSection;