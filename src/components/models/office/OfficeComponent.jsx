import {
  useAnimations,
  SpotLight,
  useGLTF,
  useDepthBuffer,
  useCursor,
} from "@react-three/drei";
import { useSpring, a, config } from "@react-spring/three";
import { useState, useEffect, useLayoutEffect, useReducer } from "react";
import { Object3D, Vector3 } from "three";
import { renderOutline, renderTooltip } from "@components/utils/scene-utils";

const initialState = {
  laptop: {
    open: false,
    hovered: false,
  },
  lampLight: {
    on: false,
  },
};

const reducer = (state, action) => {
  switch (action.type) {
    case "laptopHoverAction":
      return {
        ...state,
        laptop: {
          hovered: true,
        },
      };
    case "laptopNotHoverAction":
      return {
        ...state,
        laptop: {
          hovered: false,
        },
      };
    case "laptopOpenAction":
      return {
        ...state,
        laptop: {
          open: !state.laptop.open,
        },
      };

    case "lampLightAction": {
      return {
        ...state,
        lampLight: {
          on: !state.lampLight.on,
        },
      };
    }
    default:
      return;
  }
};

export function OfficeComponent(props) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [isHovered, setIsHovered] = useState(false);
  const [target] = useState(() => new Object3D());

  useCursor(isHovered, "pointer", "auto");
  const [springs, api] = useSpring(
    () => ({
      rotation: [0, 0, 0],
      config: (key) => {
        switch (key) {
          case "rotation":
            return {
              duration: 2000,
            };

          default:
            break;
        }
      },
    }),
    []
  );
  const { nodes, materials } = useGLTF("./models/office-transformed.glb");

  useEffect(() => {
    api.start({
      rotation: [-Math.PI / 2, 0, 0],
    });
  }, []);

  const handleClick = (event, action) => {
    event.nativeEvent.preventDefault();
    event.nativeEvent.stopPropagation();
    switch (action) {
      case "laptopClick": {
        dispatch({ type: "laptopOpenAction" });
        api.start({
          rotation: [!state.laptop.open ? 0.001 : -Math.PI / 2, 0, 0],
        });

        break;
      }

      case "lampLightClick": {
        dispatch({ type: "lampLightAction" });
      }

      default:
        break;
    }
  };

  const renderPhone = () => {
    return (
      <group
        onPointerOver={() => setIsHovered(true)}
        onPointerOut={() => setIsHovered(false)}
        name="phonegroup"
        position={[0.4739663303, 1.7495238781, -2.0225086212]}
        rotation={[-Math.PI / 2, 0.000003126, 2.9263251733]}
        scale={[0.0423384011, 0.087093316, 0.017011309]}
      >
        <mesh
          name="Cube009"
          castShadow
          receiveShadow
          geometry={nodes?.Cube009?.geometry}
          material={materials?.PaletteMaterial003}
        />
        <mesh
          name="Cube009_1"
          castShadow
          receiveShadow
          geometry={nodes?.Cube009_1?.geometry}
          material={materials?.phonebody}
        ></mesh>
      </group>
    );
  };

  const renderLaptop = () => {
    return (
      <group
        name="laptop"
        onPointerOver={() => setIsHovered(true)}
        onPointerOut={() => setIsHovered(false)}
        onClick={(event) => handleClick(event, "laptopClick")}
      >
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.laptoptouchpad.geometry}
          material={materials.laptoptouchpad}
          position={[0.0416277163, 1.7480000257, -1.9930164814]}
          scale={[0.1381946653, 0.0010369719, 0.0800372139]}
        >
          {renderTooltip("works bro", undefined, false, [0, 100, 0])}
        </mesh>
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.laptopbody.geometry}
          material={materials.laptopbody}
          rotation={[0, 0, 0]}
          position={[0.0504568815, 1.7397300005, -2.126139164]}
          scale={[0.3084389865, 0.0067190002, 0.237688005]}
          onPointerOver={() => dispatch({ type: "laptopHoverAction" })}
          onPointerOut={() => dispatch({ type: "laptopNotHoverAction" })}
        >
          {renderOutline("#ffffff", 0.01, state.laptop.hovered)}
        </mesh>
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube052.geometry}
          material={materials.laptopkey}
          position={[-0.1499554217, 1.7465788126, -2.3104145527]}
          rotation={[0, 0.0012594468, 0]}
          scale={[0.0146105001, 0.0011481425, 0.0169060137]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.esckey.geometry}
          material={materials.laptopkey}
          position={[-0.1955101937, 1.7465788126, -2.3104145527]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0233902745, 0.0011481425, 0.0169060342]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.deletekey.geometry}
          material={materials.laptopkey}
          position={[0.2958641946, 1.7465788126, -2.2720527649]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0233902745, 0.0011481425, 0.0169060342]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.tabkey.geometry}
          material={materials.laptopkey}
          position={[-0.1955101937, 1.7465788126, -2.2327384949]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0233902745, 0.0011481425, 0.0169060342]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.capslockkey.geometry}
          material={materials.laptopkey}
          position={[-0.1922617108, 1.7465788126, -2.1929905415]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0267438479, 0.0011481425, 0.0169060379]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.returnkey.geometry}
          material={materials.laptopkey}
          position={[0.2914380729, 1.7465788126, -2.1935257912]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0289634634, 0.0011697566, 0.0173139889]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.rightshiftkey.geometry}
          material={materials.laptopkey}
          position={[0.2798447311, 1.7465788126, -2.154450655]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0407536104, 0.0011481425, 0.0169060566]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.leftshiftkey.geometry}
          material={materials.laptopkey}
          position={[-0.178186208, 1.7465788126, -2.1538083553]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0407536104, 0.0011481425, 0.0169060566]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.spacebarkey.geometry}
          material={materials.laptopkey}
          position={[0.0322360694, 1.7465788126, -2.1154386997]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.0990941525, 0.0011481425, 0.0169061162]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.upkey.geometry}
          material={materials.laptopkey}
          position={[0.2831194103, 1.7465788126, -2.1237177849]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.011039516, 0.0011481425, 0.0079958187]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube054.geometry}
          material={materials.laptopkey}
          position={[-0.204832375, 1.7465788126, -2.2714166641]}
          rotation={[0, 0.0012594468, 0]}
          scale={[0.0146105001, 0.0011481425, 0.0169060137]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube057.geometry}
          material={materials.laptopkey}
          position={[-0.1499554217, 1.7465788126, -2.2327384949]}
          rotation={[0, 0.0012594468, 0]}
          scale={[0.0146105001, 0.0011481425, 0.0169060137]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube058.geometry}
          material={materials.laptopkey}
          position={[-0.1435394287, 1.7465788126, -2.1931266785]}
          rotation={[0, 0.0012594468, 0]}
          scale={[0.0146105001, 0.0011481425, 0.0169060137]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube061.geometry}
          material={materials.laptopkey}
          position={[-0.1142278463, 1.7465788126, -2.1537261009]}
          rotation={[0, 0.0012594468, 0]}
          scale={[0.0146105001, 0.0011481425, 0.0169060137]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube062.geometry}
          material={materials.laptopkey}
          position={[-0.2040018141, 1.7465788126, -2.1152088642]}
          rotation={[0, 0.0012594468, 0]}
          scale={[0.0146105001, 0.0011481425, 0.0169060137]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube065.geometry}
          material={materials.laptopkey}
          position={[0.1542897075, 1.7465788126, -2.1152088642]}
          rotation={[0, 0.0012594468, 0]}
          scale={[0.0146105001, 0.0011481425, 0.0169060137]}
        />
        <mesh
          name="laptop"
          castShadow
          receiveShadow
          geometry={nodes.Cube067.geometry}
          material={materials.laptopkey}
          position={[0.2589237988, 1.7465788126, -2.1061573029]}
          rotation={[0, 0.0012594467, 0]}
          scale={[0.011039516, 0.0011481425, 0.0079958187]}
        />
        <a.group
          name="laptop"
          position={[0.0691354275, 1.7400995493, -2.3603265285]}
          rotation={springs.rotation}
          scale={[0.3059999943, 0.0067172614, 0.2358999997]}
        >
          <mesh
            name="laptop"
            castShadow
            receiveShadow
            geometry={nodes.Mesh_5.geometry}
            material={materials.Laptopscreen}
          >
            <directionalLight
              width={13}
              height={20}
              rotation={[Math.PI / 2, 0, 0]}
              position={[0, 0, 1.95]}
              intensity={1}
            />
            <rectAreaLight
              width={13}
              height={20}
              rotation={[Math.PI / 2, 0, 0]}
              position={[0, 0, 1.95]}
              intensity={1}
            />
          </mesh>
          <mesh
            name="laptop"
            castShadow
            receiveShadow
            geometry={nodes.Mesh_6.geometry}
            material={materials.laptopbody2}
          />
        </a.group>
      </group>
    );
  };

  const renderLamp = () => {
    return (
      <group
        name="lamp"
        onPointerOver={() => setIsHovered(true)}
        onPointerOut={() => setIsHovered(false)}
      >
        <mesh
          name="lamp"
          castShadow
          receiveShadow
          geometry={nodes.lampbase.geometry}
          material={materials.lambodybase}
          position={[0.5612925887, 1.738705039, -2.23107481]}
          rotation={[0, 0.0004837142, 0]}
          scale={[0.0723552927, 0.0041897409, 0.0629947409]}
        ></mesh>
        <mesh
          name="lamp"
          castShadow
          receiveShadow
          geometry={nodes.lambottomarm.geometry}
          material={materials.PaletteMaterial001}
          position={[0.5612926483, 1.738705039, -2.2310745716]}
          rotation={[0, 0.0004837142, 0]}
          scale={[0.0213229321, 0.0016671509, 0.0213229321]}
        />
        <group
          name="lamp"
          position={[0.5612928271, 1.738705039, -2.23107481]}
          rotation={[0, 0.0004837141, 0]}
          scale={[0.0111665092, 0.0004906462, 0.0111665092]}
        >
          <mesh
            name="lamp"
            castShadow
            receiveShadow
            geometry={nodes.Cylinder050.geometry}
            material={materials.PaletteMaterial002}
          ></mesh>
          <mesh
            name="lamp"
            castShadow
            receiveShadow
            geometry={nodes.Cylinder050_1.geometry}
            material={materials.PaletteMaterial002}
          />
        </group>
        <mesh
          name="lamp"
          castShadow
          receiveShadow
          geometry={nodes.Cylinder037.geometry}
          material={materials.PaletteMaterial001}
          position={[0.5612927079, 1.738705039, -2.2310745716]}
          rotation={[-Math.PI / 2, 0, -3.1411089395]}
          scale={[-0.0049204356, -0.0048108902, -0.0049204356]}
        />
        <mesh
          name="lamp"
          castShadow
          receiveShadow
          geometry={nodes.lamptoparm.geometry}
          material={materials.PaletteMaterial001}
          position={[0.5612925887, 1.7387049198, -2.2310743332]}
          rotation={[0, 0.0004837249, -2.246583409]}
          scale={[0.0213229302, 0.0016671508, 0.0213229321]}
        />
        <group
          name="lamp"
          position={[0.5612924695, 1.738705039, -2.2310743332]}
          rotation={[0, 0.0004837067, -0.3546405595]}
          scale={[0.0734740198, 0.0018267808, 0.0427509919]}
        >
          {/* <SpotLight
            castShadow
            penumbra={0.2}
            radiusTop={0.4}
            radiusBottom={40}
            distance={80}
            angle={0.45}
            attenuation={20}
            anglePower={5}
            intensity={1}
            opacity={0.2}
            position={[-5, 290, 0]}
            color={"red"}
            rotation={[0, 0, -3]}
          /> */}

          <mesh
            name="lamp"
            castShadow
            receiveShadow
            geometry={nodes.Cube029.geometry}
            material={materials.lamplight}
          />
          <mesh
            name="lamp"
            castShadow
            receiveShadow
            geometry={nodes.Cube029_1.geometry}
            material={materials.PaletteMaterial001}
          />
          <mesh
            name="lamp"
            castShadow
            receiveShadow
            geometry={nodes.Cylinder035.geometry}
            material={materials.PaletteMaterial001}
            position={[0.5612927079, 1.7387049198, -2.2310745716]}
            rotation={[-1.5705477693, -0.4745663728, -3.1410488103]}
            scale={[-0.0038441701, -0.002475844, -0.0028605021]}
          />
        </group>
      </group>
    );
  };

  return (
    <group
      scale={20}
      position={[-1, -39, 20]}
      rotation={[0, 0, 0]}
      dispose={null}
    >
      <group name="Scene">
        {renderLamp()}
        <group name="speakers">
          <mesh
            name="speakerbottomsphere"
            castShadow
            receiveShadow
            geometry={nodes.speakerbottomsphere.geometry}
            material={materials.PaletteMaterial002}
            position={[0.4779926538, 1.8169932365, -2.4271531105]}
            rotation={[0, -0.3306175807, 0]}
            scale={[0.0315127969, 0.0315127932, 0.0256862454]}
          />
          <group
            name="speakerbody"
            position={[-0.4066037238, 1.8672631979, -2.4921422005]}
            rotation={[0, 0.2282928184, 0]}
            scale={[0.0844483748, 0.1369741112, 0.0844483748]}
          >
            <mesh
              name="Cube043"
              castShadow
              receiveShadow
              geometry={nodes.Cube043.geometry}
              material={materials.speakerbody}
            />
            <mesh
              name="Cube043_1"
              castShadow
              receiveShadow
              geometry={nodes.Cube043_1.geometry}
              material={materials.speakerinterior}
            />
          </group>
          <mesh
            name="speakertopsphere"
            castShadow
            receiveShadow
            geometry={nodes.speakertopsphere.geometry}
            material={materials.PaletteMaterial002}
            position={[0.4737653136, 1.9404406548, -2.4220166206]}
            rotation={[0, -0.3306175807, 0]}
            scale={[0.0263035707, 0.0253745969, 0.0181991942]}
          />
        </group>
        {renderPhone()}
        <group
          name="cactusplantpot"
          position={[-0.59985888, 1.8005310297, -2.4127914906]}
          rotation={[0, -1.4563385691, 0]}
          scale={[0.091069214, 0.0714040846, 0.091069214]}
        >
          <mesh
            name="Mesh"
            castShadow
            receiveShadow
            geometry={nodes["Mesh"]?.geometry}
            material={materials.plantpotbody2}
          />
          <mesh
            name="Mesh_1"
            castShadow
            receiveShadow
            geometry={nodes.Mesh_1.geometry}
            material={materials.PaletteMaterial002}
            position={[0, 0.1, 0]}
            scale={1.1}
          />
        </group>
        <group
          name="plantpot2"
          position={[0.665448308, 1.827957901, -2.4021646976]}
          rotation={[0, 1.3162924475, 0]}
          scale={[0.0629998147, 0.05154109, 0.0616648942]}
        >
          <mesh
            name="Mesh_2"
            castShadow
            receiveShadow
            geometry={nodes["Mesh_2"]?.geometry}
            material={materials.plantpotbody2}
            scale={[1.1, 1.2, 1.1]}
          ></mesh>
          <mesh
            scale={1.1}
            position={[0, 0.05, 0]}
            name="Mesh_3"
            castShadow
            receiveShadow
            geometry={nodes.Mesh_3?.geometry}
            material={materials?.PaletteMaterial002}
          ></mesh>
        </group>
        <group position={[0, -0.01, 0]}>
          <mesh
            name="Plantleave008"
            castShadow
            receiveShadow
            geometry={nodes.Plantleave008.geometry}
            material={materials.PaletteMaterial004}
            position={[0.6561586261, 1.8579072952, -2.3948025703]}
            rotation={[-9.1e-9, 0.2172021855, 2.0426305445]}
            scale={[0.0413574018, 0.0940905362, 0.1502788663]}
          />
          <mesh
            name="Plantleave001"
            castShadow
            receiveShadow
            geometry={nodes.Plantleave001.geometry}
            material={materials.PaletteMaterial004}
            position={[0.693754673, 1.8545209169, -2.4110171795]}
            rotation={[Math.PI, -0.1091314152, -1.0989623301]}
            scale={[0.0271020886, 0.1018465608, 0.1288030297]}
          />
          <mesh
            name="Plantleave002"
            castShadow
            receiveShadow
            geometry={nodes.Plantleave002.geometry}
            material={materials.PaletteMaterial004}
            position={[0.6559082866, 1.8553752899, -2.4270961285]}
            rotation={[-7.26e-8, -0.9285601077, -1.0989627525]}
            scale={[-0.0359619334, -0.0956439078, -0.1690901965]}
          />
          <mesh
            name="Plantleave003"
            castShadow
            receiveShadow
            geometry={nodes.Plantleave003.geometry}
            material={materials.PaletteMaterial004}
            position={[0.6829721928, 1.874756217, -2.3941302299]}
            rotation={[Math.PI, 1.115539624, -1.0989621719]}
            scale={[0.0289470404, 0.072508648, 0.113797076]}
          />
          <mesh
            name="Plantleave004"
            castShadow
            receiveShadow
            geometry={nodes.Plantleave004.geometry}
            material={materials.PaletteMaterial004}
            position={[0.6832307577, 1.8612170219, -2.4141290188]}
            rotation={[-Math.PI, -1.2328851625, -1.0989626223]}
            scale={[0.0426796079, 0.07563667, 0.1061343402]}
          />
        </group>
        <group
          name="cactus2"
          position={[-0.5817199349, 1.8474866152, -2.390329361]}
          rotation={[-Math.PI, 1.370831899, -Math.PI]}
          scale={[0.0221136902, 0.0234267525, 0.0221136902]}
        >
          <mesh
            name="Cylinder042"
            castShadow
            receiveShadow
            geometry={nodes.Cylinder042.geometry}
            material={materials.cactus}
          />
          <lineSegments
            name="Cylinder042_1"
            geometry={nodes.Cylinder042_1.geometry}
            material={materials.PaletteMaterial005}
            material-color="black"
          />
        </group>
        <group
          name="cactus3"
          position={[-0.5967911482, 1.8677251339, -2.4334700108]}
          rotation={[Math.PI, -1.1391501651, Math.PI]}
          scale={[0.0204076208, 0.0449925214, 0.0204076208]}
        >
          <mesh
            name="Cylinder042"
            castShadow
            receiveShadow
            geometry={nodes.Cylinder042.geometry}
            material={materials.cactus}
          />
          <lineSegments
            name="Cylinder042_1"
            geometry={nodes.Cylinder042_1.geometry}
            material={materials.PaletteMaterial005}
            material-color="black"
          />
        </group>
        <group
          name="cactus"
          position={[-0.6273351908, 1.875916481, -2.4049084187]}
          rotation={[Math.PI, -1.2768342853, Math.PI]}
          scale={[0.0220243819, 0.0575037301, 0.0220243819]}
        >
          <mesh
            name="Cylinder042"
            castShadow
            receiveShadow
            geometry={nodes.Cylinder042.geometry}
            material={materials.cactus}
          />
          <lineSegments
            name="Cylinder042_1"
            geometry={nodes.Cylinder042_1.geometry}
            material={materials.PaletteMaterial005}
            material-color="black"
          />
        </group>
        {renderLaptop()}
        <group
          name="book"
          position={[-0.4106641412, 1.7324018478, -2.097358942]}
          rotation={[Math.PI, -0.2241030119, Math.PI]}
          scale={[-0.0958646834, -0.0041651395, -0.1408180445]}
        >
          <mesh
            name="Cube006"
            castShadow
            receiveShadow
            geometry={nodes.Cube006.geometry}
            material={materials.bookpaper}
          />
          <mesh
            name="Cube006_1"
            castShadow
            receiveShadow
            geometry={nodes.Cube006_1.geometry}
            material={materials.bookcolor}
          />
        </group>
        <mesh
          name="portugalsticker"
          castShadow
          receiveShadow
          geometry={nodes.portugalsticker.geometry}
          material={materials.Material}
          position={[-0.4656293988, 1.7650681734, -2.1765012741]}
          rotation={[0, -0.6214091198, 0]}
          scale={[0.0370029993, 0.002, 0.0370029882]}
          onPointerOver={() => setIsHovered(true)}
          onPointerOut={() => setIsHovered(false)}
        ></mesh>
        <mesh
          name="sportssticker"
          castShadow
          receiveShadow
          geometry={nodes.sportssticker.geometry}
          material={materials["Material.008"]}
          position={[-0.3772321641, 1.7650681734, -2.1264019012]}
          rotation={[0, -0.6214091198, 0]}
          scale={[0.0370029993, 0.002, 0.0370029882]}
          onPointerOver={() => setIsHovered(true)}
          onPointerOut={() => setIsHovered(false)}
        ></mesh>
        <mesh
          name="travelsticker"
          castShadow
          receiveShadow
          geometry={nodes.travelsticker.geometry}
          material={materials["Material.032"]}
          position={[-0.4467387795, 1.7650104761, -2.0517585278]}
          rotation={[0, -0.6214091198, 0]}
          scale={[0.0370029993, 0.002, 0.0370029882]}
          onPointerOver={() => setIsHovered(true)}
          onPointerOut={() => setIsHovered(false)}
        ></mesh>
        <mesh
          name="musicsticker"
          castShadow
          receiveShadow
          geometry={nodes.musicsticker.geometry}
          material={materials["Material.037"]}
          position={[-0.3495823443, 1.7650104761, -2.0140593052]}
          rotation={[0, -0.6214091198, 0]}
          scale={[0.0370029993, 0.002, 0.0370029882]}
          onPointerOver={() => setIsHovered(true)}
          onPointerOut={() => setIsHovered(false)}
        ></mesh>
      </group>
    </group>
  );
}
useGLTF.preload("../../public/models/office-transformed.glb");
