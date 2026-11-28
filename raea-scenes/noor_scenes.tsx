import { AbsoluteFill, Composition, Easing, interpolate, registerRoot, staticFile, useCurrentFrame, useVideoConfig } from "raea";
import { Bloom, Model, Sphere, ToneMapping } from "raea/3d";
import { LinearRgba, Srgba } from "raea/color";
import { Affine2 } from "raea/math";
import { StandardMaterial } from "raea/pbr";
import { Cuboid, Mesh3d, Plane3d } from "raea/mesh";
import { AmbientLight, DirectionalLight, PointLight } from "raea/light";
import { Quat, Transform } from "raea/transform";
import { Camera3d } from "raea/camera";

const TRAVERTINE_TEX = staticFile("travertine_marble_albedo.png");
const MASHRABIYA_SCREEN = staticFile("mashrabiya_screen.png");
const MEDALLION_GLB = staticFile("noor_medallion.glb");

const GOLD_MOTE_EMISSIVE = LinearRgba.from(Srgba.hex("#e6cc8e")).mul(2.2);

function GoldenDustMotes({ count, tNorm, loop }: { count: number; tNorm: number; loop: boolean }) {
  const motes = [];
  for (let i = 0; i < count; i++) {
    // Deterministic seeded layout
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const s2 = Math.sin(i * 78.233) * 43758.5453;
    const s3 = Math.sin(i * 39.425) * 43758.5453;
    const rx = (s1 - Math.floor(s1)) * 2 - 1;
    const ry = s2 - Math.floor(s2);
    const rz = (s3 - Math.floor(s3)) * 2 - 1;

    const x = rx * 2.2 + Math.sin(tNorm * Math.PI * 2 + i) * 0.14;
    const baseY = 0.35 + ry * 2.6;
    const y = loop
      ? 0.35 + ((ry + tNorm * 0.35) % 1.0) * 2.6
      : baseY + tNorm * 0.45;
    const z = rz * 2.6 - 0.4;
    const radius = 0.012 + (i % 4) * 0.004;

    motes.push(
      <Mesh3d key={i} name={`mote-${i}`} transform={Transform.fromXyz(x, y, z)}>
        <Sphere radius={radius} />
        <StandardMaterial base_color="#f5e1a4" emissive={GOLD_MOTE_EMISSIVE} />
      </Mesh3d>,
    );
  }
  return <>{motes}</>;
}

function SunlitArchColonnade() {
  const zPositions = [1.8, 0.0, -1.8, -3.6];
  return (
    <>
      {/* Honed Travertine Marble Floor */}
      <Mesh3d
        name="travertine-floor"
        transform={Transform.IDENTITY.withRotation(Quat.fromEuler("XYZ", -Math.PI / 2, 0, 0))}
      >
        <Plane3d normal={[0, 0, 1]} half_size={[8, 10]} />
        <StandardMaterial
          base_color="#f5efe6"
          base_color_texture={TRAVERTINE_TEX}
          perceptual_roughness={0.34}
          clearcoat={0.25}
          uv_transform={Affine2.fromScale([4, 5])}
        />
      </Mesh3d>

      {/* Rear Sunlit Alabaster Wall */}
      <Mesh3d name="rear-wall" transform={Transform.fromXyz(0, 3.0, -5.8)}>
        <Cuboid half_size={[7, 3.5, 0.2]} />
        <StandardMaterial
          base_color="#faf7f2"
          base_color_texture={TRAVERTINE_TEX}
          perceptual_roughness={0.45}
          uv_transform={Affine2.fromScale([3, 2])}
        />
      </Mesh3d>

      {/* Carved Alabaster Columns & Arch Lintels (stacked cleanly with zero overlap) */}
      {zPositions.map((z, idx) => (
        <group key={idx}>
          {/* Left Pillar: y = 0..3.56 */}
          <Mesh3d name={`pillar-l-${idx}`} transform={Transform.fromXyz(-1.65, 1.78, z)}>
            <Cuboid half_size={[0.22, 1.78, 0.22]} />
            <StandardMaterial
              base_color="#f5efe6"
              base_color_texture={TRAVERTINE_TEX}
              perceptual_roughness={0.38}
              uv_transform={Affine2.fromScale([1, 3])}
            />
          </Mesh3d>
          {/* Right Pillar: y = 0..3.56 */}
          <Mesh3d name={`pillar-r-${idx}`} transform={Transform.fromXyz(1.65, 1.78, z)}>
            <Cuboid half_size={[0.22, 1.78, 0.22]} />
            <StandardMaterial
              base_color="#f5efe6"
              base_color_texture={TRAVERTINE_TEX}
              perceptual_roughness={0.38}
              uv_transform={Affine2.fromScale([1, 3])}
            />
          </Mesh3d>
          {/* Champagne Gold Capital Trim: y = 3.56..3.64 */}
          <Mesh3d name={`trim-l-${idx}`} transform={Transform.fromXyz(-1.65, 3.60, z)}>
            <Cuboid half_size={[0.25, 0.04, 0.25]} />
            <StandardMaterial base_color="#c49d52" metallic={0.92} perceptual_roughness={0.24} />
          </Mesh3d>
          <Mesh3d name={`trim-r-${idx}`} transform={Transform.fromXyz(1.65, 3.60, z)}>
            <Cuboid half_size={[0.25, 0.04, 0.25]} />
            <StandardMaterial base_color="#c49d52" metallic={0.92} perceptual_roughness={0.24} />
          </Mesh3d>
          {/* Upper Arch Lintel: y = 3.64..4.20 */}
          <Mesh3d name={`lintel-${idx}`} transform={Transform.fromXyz(0, 3.92, z)}>
            <Cuboid half_size={[1.92, 0.28, 0.24]} />
            <StandardMaterial
              base_color="#faf7f2"
              base_color_texture={TRAVERTINE_TEX}
              perceptual_roughness={0.40}
              uv_transform={Affine2.fromScale([2, 1])}
            />
          </Mesh3d>
        </group>
      ))}
    </>
  );
}

/**
 * Scene 1: Hero Opening Reveal (4s @ 60fps = 240 frames)
 * Camera glides through sunlit travertine arches as the 3D Rub el Hizb Medallion rotates into focus.
 */
function NoorHeroReveal() {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f / Math.max(durationInFrames - 1, 1);

  const camZ = interpolate(f, [0, durationInFrames - 1], [4.3, 2.15], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const camY = interpolate(f, [0, durationInFrames - 1], [1.25, 1.48], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const medRotY = interpolate(f, [0, durationInFrames - 1], [-Math.PI * 0.85, 0.12], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const medY = interpolate(f, [0, durationInFrames - 1], [1.15, 1.52], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const sunX = interpolate(f, [0, durationInFrames - 1], [5.5, 3.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: "#f5efe6" }}>
      <Camera3d
        transform={Transform.fromXyz(0, camY, camZ).lookingAt([0, 1.48, -0.6])}
        projection={{ Perspective: { fov: (46 * Math.PI) / 180 } }}
      />
      <ToneMapping mode="aces_fitted" />
      <Bloom intensity={0.35} threshold={0.95} />

      <AmbientLight brightness={200} color="#fff7ea" />
      <DirectionalLight
        color="#ffdfaa"
        transform={Transform.fromXyz(sunX, 4.8, 2.2).lookingAt([0, 0.5, -0.5])}
        illuminance={8200}
        shadow_maps_enabled
        soft_shadow_size={3.0}
      />
      <PointLight
        color="#ffe8bf"
        transform={Transform.fromXyz(0, 2.1, 0.6)}
        intensity={420000}
        range={7}
      />

      {/* Shadow-casting Mashrabiya lattice screen positioned in front of the golden-hour sun */}
      <Mesh3d
        name="mashrabiya-caster"
        shadow="only"
        transform={Transform.fromXyz(2.3, 2.8, 1.1)
          .withRotation(Quat.fromEuler("XYZ", 0.4, -0.8, 0))
          .withScale([2.6, 2.6, 1])}
      >
        <Plane3d normal={[0, 0, 1]} half_size={[1.4, 1.4]} />
        <StandardMaterial
          base_color="#ffffff"
          base_color_texture={MASHRABIYA_SCREEN}
          alpha_mode={{ Mask: 0.5 }}
          double_sided
        />
      </Mesh3d>

      <SunlitArchColonnade />
      <GoldenDustMotes count={26} tNorm={t} loop={false} />

      {/* Hero 3D Champagne-Gold Rub el Hizb Medallion */}
      <Model
        src={MEDALLION_GLB}
        position={[0, medY, -0.55]}
        rotation={[0.05, medRotY, 0]}
        scale={0.62}
      />
    </AbsoluteFill>
  );
}

/**
 * Scene 2: Ambient Sunlit Loop (6s @ 24fps = 144 frames)
 * Gentle dappled golden-hour sunlight shifting through the mashrabiya lattice onto warm travertine.
 */
function NoorAmbientLoop() {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const t = f / durationInFrames; // 0..1 periodic

  const driftX = 2.4 + Math.sin(t * Math.PI * 2) * 0.28;
  const driftY = 2.7 + Math.cos(t * Math.PI * 2) * 0.16;

  return (
    <AbsoluteFill style={{ background: "#f5efe6" }}>
      <Camera3d
        transform={Transform.fromXyz(0, 1.48, 1.45).lookingAt([0, 1.25, -1.5])}
        projection={{ Perspective: { fov: (46 * Math.PI) / 180 } }}
      />
      <ToneMapping mode="aces_fitted" />
      <Bloom intensity={0.28} threshold={0.95} />

      <AmbientLight brightness={210} color="#fff7ea" />
      <DirectionalLight
        color="#ffe1b0"
        transform={Transform.fromXyz(3.6, 4.6, 2.0).lookingAt([0, 0.5, -1.0])}
        illuminance={8000}
        shadow_maps_enabled
        soft_shadow_size={3.5}
      />

      <Mesh3d
        name="mashrabiya-loop-caster"
        shadow="only"
        transform={Transform.fromXyz(driftX, driftY, 1.0)
          .withRotation(Quat.fromEuler("XYZ", 0.35, -0.82, 0))
          .withScale([2.8, 2.8, 1])}
      >
        <Plane3d normal={[0, 0, 1]} half_size={[1.4, 1.4]} />
        <StandardMaterial
          base_color="#ffffff"
          base_color_texture={MASHRABIYA_SCREEN}
          alpha_mode={{ Mask: 0.5 }}
          double_sided
        />
      </Mesh3d>

      <SunlitArchColonnade />
      <GoldenDustMotes count={22} tNorm={t} loop={true} />
    </AbsoluteFill>
  );
}

registerRoot(() => (
  <>
    <Composition
      id="noor-hero-reveal"
      component={NoorHeroReveal}
      width={720}
      height={1280}
      fps={60}
      durationInFrames={240}
    />
    <Composition
      id="noor-ambient-loop"
      component={NoorAmbientLoop}
      width={720}
      height={1280}
      fps={24}
      durationInFrames={144}
    />
  </>
));
