import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'

export default function App() {
  return (
    <Canvas camera={{ position: [4, 3, 6], fov: 40 }} dpr={[1, 2]}>
      <color attach="background" args={['#ffffff']} />

      <hemisphereLight args={['#ffffff', '#e8e8e8', 1.6]} />
      <directionalLight position={[2, 8, 6]} intensity={1.6} />

      {/* 임시 오브젝트: 공간감 확인용 */}
      <mesh position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#d9dde3" roughness={0.6} />
      </mesh>

      {/* 바닥 메시 없음: 배경과 같은 흰색이라 경계가 없고, 그림자만 y=0에 깔린다 */}
      <ContactShadows position={[0, 0, 0]} scale={12} blur={2.6} opacity={0.45} far={4} />

      <OrbitControls
        target={[0, 0.5, 0]}
        enablePan={false}
        minDistance={3}
        maxDistance={14}
        maxPolarAngle={Math.PI / 2 - 0.08}
      />
    </Canvas>
  )
}
