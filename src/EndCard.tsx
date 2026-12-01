import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {z} from 'zod';

// Everything the end card needs comes from this schema.
// Values are read from data/*.json and can be overridden on the command line.
export const endCardSchema = z.object({
  brand: z.string(),
  headline: z.string(),
  tagline: z.string(),
  cta: z.string(),
  url: z.string(),
  logo: z.string().optional(), // file inside /public, e.g. "logo.png"
  colors: z.object({
    background: z.string(),
    accent: z.string(),
    text: z.string(),
  }),
});

export type EndCardProps = z.infer<typeof endCardSchema>;

// Kinetic type: each word slides up and fades in, one after the other.
const KineticLine: React.FC<{
  text: string;
  startFrame: number;
  size: number;
  color: string;
  weight?: number;
}> = ({text, startFrame, size, color, weight = 800}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const words = text.split(' ');

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: size * 0.28,
        fontSize: size,
        fontWeight: weight,
        lineHeight: 1.05,
        color,
        textAlign: 'center',
      }}
    >
      {words.map((word, i) => {
        const progress = spring({
          frame: frame - startFrame - i * 4,
          fps,
          config: {damping: 14, stiffness: 120},
        });
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: progress,
              transform: `translateY(${(1 - progress) * size * 0.6}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

export const EndCard: React.FC<EndCardProps> = ({
  brand,
  headline,
  tagline,
  cta,
  url,
  logo,
  colors,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height, durationInFrames} = useVideoConfig();

  // Layout scales from the shortest side, so the same code works in 16:9, 1:1 and 9:16.
  const unit = Math.min(width, height) / 100;
  const isVertical = height > width;

  // Accent bar wipes in from the left.
  const barWidth = interpolate(frame, [0, 18], [0, 100], {
    extrapolateRight: 'clamp',
  });

  // Logo pops in with a spring.
  const logoScale = spring({frame: frame - 6, fps, config: {damping: 10}});

  // CTA button arrives last.
  const ctaStart = 45;
  const ctaIn = spring({frame: frame - ctaStart, fps, config: {damping: 12}});

  // Fade to black over the last 10 frames.
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    {extrapolateLeft: 'clamp'}
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.background,
        fontFamily: 'Inter, Helvetica, Arial, sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: unit * 1.6,
          width: `${barWidth}%`,
          backgroundColor: colors.accent,
        }}
      />

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: unit * (isVertical ? 6 : 4),
          padding: unit * 8,
          maxWidth: width * 0.9,
        }}
      >
        {logo ? (
          <Img
            src={staticFile(logo)}
            style={{height: unit * 14, transform: `scale(${logoScale})`}}
          />
        ) : (
          <div
            style={{
              fontSize: unit * (isVertical ? 8 : 6),
              fontWeight: 900,
              letterSpacing: unit * 0.4,
              textAlign: 'center',
              color: colors.accent,
              transform: `scale(${logoScale})`,
            }}
          >
            {brand.toUpperCase()}
          </div>
        )}

        <KineticLine
          text={headline}
          startFrame={12}
          size={unit * (isVertical ? 11 : 9)}
          color={colors.text}
        />

        <KineticLine
          text={tagline}
          startFrame={30}
          size={unit * (isVertical ? 6 : 4.2)}
          color={colors.text}
          weight={400}
        />

        <div
          style={{
            marginTop: unit * 2,
            padding: `${unit * 2.2}px ${unit * 6}px`,
            borderRadius: unit * 10,
            backgroundColor: colors.accent,
            color: colors.background,
            fontSize: unit * (isVertical ? 6.5 : 4.5),
            fontWeight: 800,
            opacity: ctaIn,
            transform: `scale(${0.8 + ctaIn * 0.2})`,
          }}
        >
          {cta}
        </div>

        <div
          style={{
            fontSize: unit * (isVertical ? 4.5 : 3.2),
            color: colors.text,
            opacity: ctaIn * 0.8,
          }}
        >
          {url}
        </div>
      </div>
    </AbsoluteFill>
  );
};
