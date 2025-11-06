import Experience from "./components/Experience"
import { Canvas } from '@react-three/fiber'



const App = () => {
  return (
    <Canvas shadows  camera ={{ position: [3,3,3], fov: 30}}>
      <color attach="background" args={["#fffff"]} />
      <Experience />
    </Canvas>
  )
}

export default App
