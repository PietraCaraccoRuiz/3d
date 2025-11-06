import { CameraControls, Environment, OrbitControls, Text } from '@react-three/drei'
import { Vacumm } from './Vacumm'
import { useEffect, useRef } from 'react'



const Experience = () => {

    const controls = useRef();

    const intro =  async () => {
        controls.current.dolly(-22)
        controls.
        controls.current.dolly(22, true)
    }

    useEffect(() =>{
        intro();
    }, []);
  return (
    <>
    <CameraControls ref={controls} />
        <Vacumm scale={0.3} position-y={-0.5} />
        <Environment preset='sunset' />
    </>
  )
}

export default Experience
