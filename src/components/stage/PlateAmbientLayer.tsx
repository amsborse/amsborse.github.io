import { PLATE_MOTION, type CinematicPlateId } from "./plateMotion";
import "./plate-ambient.css";

interface PlateAmbientLayerProps {
  motif: CinematicPlateId;
  theme: "dark" | "light";
}

/**
 * Lightweight, compositor-only ambient overlays (`transform` + `opacity`) placed inside an
 * aspect-locked 1672x941 plate frame. Animations run only when an ancestor has `data-live="true"`.
 */
export function PlateAmbientLayer({ motif, theme }: PlateAmbientLayerProps) {
  const { lamps, falls, ripples } = PLATE_MOTION[motif];

  return (
    <div className={`plate-ambient plate-ambient--${theme}`} aria-hidden="true">
      {falls.map((fall) => (
        <span
          key={fall.id}
          className="plate-fall"
          style={{
            left: `${fall.left}%`,
            top: `${fall.top}%`,
            width: `${fall.width}%`,
            height: `${fall.height}%`,
          }}
        >
          <span
            className="plate-fall__stream"
            style={{
              animationDuration: `${fall.duration}s`,
              animationDelay: fall.delay ? `-${fall.delay}s` : undefined,
            }}
          />
          {fall.mist ? (
            <span
              className="plate-fall__mist"
              style={{
                animationDuration: `${(fall.duration * 2.4).toFixed(2)}s`,
                animationDelay: fall.delay ? `-${fall.delay}s` : undefined,
              }}
            />
          ) : null}
        </span>
      ))}

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="plate-ripple"
          style={{
            left: `${ripple.x}%`,
            top: `${ripple.y}%`,
            width: `${ripple.width}%`,
            height: `${ripple.height}%`,
            animationDuration: `${ripple.duration}s`,
            animationDelay: `-${ripple.delay}s`,
          }}
        />
      ))}

      {lamps.map((lamp) => (
        <span key={lamp.id} className="plate-lamp-group">
          <span
            className={`plate-lamp plate-lamp--${lamp.mode}`}
            style={{
              left: `${lamp.x}%`,
              top: `${lamp.y}%`,
              width: `${lamp.size}%`,
              height: lamp.height ? `${lamp.height}%` : undefined,
              aspectRatio: lamp.height ? undefined : "1",
              animationDuration: `${lamp.duration}s`,
              animationDelay: `-${lamp.delay}s`,
            }}
          />
          {lamp.reflection ? (
            <span
              className="plate-reflection"
              style={{
                left: `${lamp.x}%`,
                top: `${lamp.reflection.y}%`,
                width: `${lamp.reflection.width}%`,
                height: `${lamp.reflection.height}%`,
                animationDuration: `${lamp.duration}s`,
                animationDelay: `-${lamp.delay}s`,
              }}
            />
          ) : null}
        </span>
      ))}
    </div>
  );
}
