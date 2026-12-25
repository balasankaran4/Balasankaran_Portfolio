import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { AdditiveBlending, Color, MathUtils, Matrix4, Vector3 } from 'three'

// Batch the entire graph into one line buffer and two point buffers.
function graph(kind, compact) {
  const points = [],
    edges = [],
    lights = [],
    paths = []
  let seed = 42
  const random = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  const pt = (p, size = 1) => {
    points.push(...p, size)
    return p
  }
  const edge = (a, b) => edges.push(...a, ...b)
  const sphere = (r) => {
    const y = random() * 2 - 1,
      a = random() * Math.PI * 2,
      xz = Math.sqrt(1 - y * y)
    return [r * xz * Math.cos(a), y * r, r * xz * Math.sin(a)]
  }
  if (kind === 0) {
    const nodes = []
    for (let i = 0; i < (compact ? 190 : 340); i++) {
      const p = pt(sphere(1.44 + random() * 0.1), 0.35 + random() ** 4 * 1.4)
      nodes.forEach((q) => {
        if (Math.hypot(...q.map((n, j) => n - p[j])) < (compact ? 0.56 : 0.41)) edge(p, q)
      })
      nodes.push(p)
    }
    for (let i = 0; i < (compact ? 700 : 2300); i++) pt(sphere(1.48 + random() * 0.09), random() * 0.33)
    for (let i = 0; i < 60; i++) pt(sphere(random() * 1.4), random() * 0.6)
  } else if (kind === 1) {
    let previous = []
    ;[4, 7, 9, 7, 4].forEach((count, l) => {
      const layer = []
      for (let j = 0; j < count; j++) {
        const p = pt([(l - 2) * 0.84, (j - (count - 1) / 2) * 0.39, Math.sin(j + l) * 0.22], 2.6)
        previous.forEach((q) => {
          edge(q, p)
          if (random() < 0.19) paths.push([q, p])
        })
        layer.push(p)
      }
      previous = layer
    })
  } else if (kind === 2) {
    for (let x = -1; x <= 1; x++)
      for (let z = -1; z <= 1; z++)
        for (let y = -1; y <= 1; y++) {
          const center = [x * 0.81, y * 0.92, z * 0.81]
          lights.push(center)
          for (let i = 0; i < 8; i++) {
            const p = pt(
              center.map((n, j) => n + ((i >> j) & 1 ? 0.33 : -0.33)),
              0.55,
            )
            for (let k = 0; k < 3; k++)
              if (!((i >> k) & 1))
                edge(
                  p,
                  p.map((n, j) => (j === k ? n + 0.66 : n)),
                )
          }
          if (y < 1) edge(center, [center[0], center[1] + 0.92, center[2]])
        }

  }
  return { edges: new Float32Array(edges), points: new Float32Array(points), lights, paths }
}

const tint = `vec3 tint(vec3 p){
 float t=smoothstep(-1.65,1.65,p.x-.4*p.y);
 return mix(mix(vec3(.08,.87,1.),vec3(.23,.46,1.),min(1.,t*2.)),vec3(.78,.32,1.),max(0.,2.*t-1.));
}`
const lineShader = {
  vertexShader:
    tint +
    `varying vec4 v;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 v=vec4(tint(p.xyz),clamp(.32+(p.z+6.)*.14,.065,.65));
 gl_Position=projectionMatrix*p;
 }`,
  fragmentShader: 'varying vec4 v;void main(){gl_FragColor=v;}',
}
const spriteShader = {
  vertexShader:
    tint +
    `attribute float weight;varying vec3 c;
 uniform float scale;
 void main(){
 vec4 p=modelViewMatrix*vec4(position,1.);
 c=tint(p.xyz)*clamp(1.+(p.z+6.)*.37,.32,1.45);
 gl_Position=projectionMatrix*p;
 gl_PointSize=max(1.5,weight*scale*6./-p.z);
 }`,
  fragmentShader: `varying vec3 c;void main(){
 float d=length(gl_PointCoord-.5)*2.;
 float core=1.-smoothstep(.09,.22,d);
 gl_FragColor=vec4(c+core*.58,core+.58*pow(max(0.,1.-d),3.));
 }`,
}
const glow = { transparent: true, blending: AdditiveBlending, depthWrite: false }
function Field({ kind, compact }) {
  const { points, edges, lights, paths } = useMemo(() => graph(kind, compact), [kind, compact])
  const weights = useMemo(() => points.filter((_, i) => i % 4 === 3), [points])
  const coords = useMemo(() => points.filter((_, i) => i % 4 !== 3), [points])
  const signals = useRef(),
    sprites = useRef()
  const elapsed = useRef(0)
  const matrix = useRef(new Matrix4())
  const boxes = useRef()
  useLayoutEffect(() => {
    if (!boxes.current) return
    const color = new Color()
    lights.forEach(([x, y, z], i) => {
      boxes.current.setMatrixAt(i, matrix.current.makeTranslation(x, y, z))
      boxes.current.setColorAt(i, color.set(i % 3 === 0 ? '#17cbea' : '#785aff'))
    })
    boxes.current.instanceMatrix.needsUpdate = true
    boxes.current.instanceColor.needsUpdate = true
  }, [lights])
  useFrame(({ size, gl }, dt) => {
    const t = (elapsed.current += Math.min(dt, 0.05))
    sprites.current.uniforms.scale.value = size.width * gl.getPixelRatio() * 0.029
    if (signals.current) {
      paths.forEach(([a, b], i) => {
        const f = (i * 0.371 + t * 0.55) % 1
        matrix.current.makeTranslation(
          MathUtils.lerp(a[0], b[0], f),
          MathUtils.lerp(a[1], b[1], f),
          MathUtils.lerp(a[2], b[2], f),
        )
        signals.current.setMatrixAt(i, matrix.current)
      })
      signals.current.instanceMatrix.needsUpdate = true
    }
  })
  return (
    <>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[edges, 3]} />
        </bufferGeometry>
        <shaderMaterial {...lineShader} {...glow} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[coords, 3]} />
          <bufferAttribute attach="attributes-weight" args={[weights, 1]} />
        </bufferGeometry>
        <shaderMaterial ref={sprites} {...spriteShader} {...glow} uniforms={{ scale: { value: 16 } }} />
      </points>
      {kind === 0 && (
        <>
          <mesh>
            <sphereGeometry args={[1.48, 48, 32]} />
            <shaderMaterial
              {...glow}
              vertexShader={
                tint +
                `varying vec4 c;void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    float rim=1.-max(dot(normalize(-p.xyz),normalMatrix*normal),0.);
    c=vec4(tint(p.xyz),.025+.8*pow(rim,3.));
    gl_Position=projectionMatrix*p;}`
              }
              fragmentShader="varying vec4 c;void main(){gl_FragColor=c;}"
            />
          </mesh>
          {[
            [1.87, 1.19, 0.41],
            [2.04, 1.37, -0.53],
            [1.97, 1.23, 1.12],
          ].map(([radius, tilt, angle], i) => (
            <group key={angle} rotation={[tilt, 0, angle, 'ZXY']}>
              <mesh>
                <torusGeometry args={[radius, 0.004, 5, 168]} />
                <meshBasicMaterial
                  {...glow}
                  color={['#53caff', '#989aff', '#957aff'][i]}
                  opacity={0.74}
                />
              </mesh>
              <mesh position={[radius, 0, 0]}>
                <sphereGeometry args={[0.035, 10, 8]} />
                <meshBasicMaterial color="#c0fbff" />
              </mesh>
            </group>
          ))}
        </>
      )}
      {kind === 1 && (
        <instancedMesh ref={signals} args={[undefined, undefined, paths.length]}>
          <sphereGeometry args={[0.026, 8, 6]} />
          <meshBasicMaterial color="#c2faff" />
        </instancedMesh>
      )}
      {kind === 2 && (
        <instancedMesh ref={boxes} args={[undefined, undefined, lights.length]}>
          <boxGeometry args={[0.65, 0.65, 0.65]} />
          <meshBasicMaterial {...glow} opacity={0.14} />
        </instancedMesh>
      )}
    </>
  )
}
function Rig({ model, compact, setReady, setSupported }) {
  const group = useRef(),
    t = useRef(0),
    [scene, setScene] = useState(0)
  const kind = [null, 1, 2, 0][scene]
  const pointerRef = useRef(new Vector3())
  useEffect(() => {
    setReady(true)
    return () => setReady(false)
  }, [setReady])
  const gl = useThree((state) => state.gl)
  useEffect(() => {
    const lost = () => setSupported(false)
    gl.domElement.addEventListener('webglcontextlost', lost)
    return () => gl.domElement.removeEventListener('webglcontextlost', lost)
  }, [gl, setSupported])
  useFrame(({ camera, pointer }, dt) => {
    const cursor = pointerRef.current
    const p = model.current.position,
      next = Math.min(3, Math.round(p))
    if (scene !== next) setScene(next)
    if (kind === null) return
    const a = (t.current += Math.min(dt, 0.05)),
      obj = group.current
    const d = MathUtils.smoothstep(Math.abs(p - scene), 0.18, 0.5)
    cursor.x = MathUtils.damp(cursor.x, pointer.x, 4, dt)
    cursor.y = MathUtils.damp(cursor.y, pointer.y, 4, dt)
    camera.position.z = 6 - 0.42 * d
    camera.rotation.z = 0.055 * d
    obj.scale.setScalar((kind === 2 ? 0.91 : 1) * (1 - 0.84 * d))
    obj.rotation.set(
      [0.12, -0.13, 0.47][kind] - cursor.y * 0.12,
      [
        a * 0.067,
        0.28 + 0.17 * Math.sin(a * 0.4),
        0.78 + 0.29 * Math.sin(a * 0.35),
      ][kind] +
        cursor.x * 0.15 +
        d * 0.7,
      kind === 0 ? 0.12 * Math.sin(0.17 * a) : 0,
    )
  })
  return (
    <group ref={group}>
      {kind !== null && <Field kind={kind} compact={compact} />}
    </group>
  )
}
export default function Orb(props) {
  return (
    <div className="orb-wrap">
      <Canvas
        frameloop={props.visible ? 'always' : 'never'}
        dpr={[1, props.compact ? 1.15 : 1.5]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 6], fov: 42 }}
      >
        <Rig {...props} />
      </Canvas>
    </div>
  )
}
