import { useGLTF } from "@react-three/drei";

export function OfficeComponent() {
  const { nodes, materials } = useGLTF(
    "../../public/models/office-transformed.glb"
  );

  return (
    <group
      scale={15}
      position={[0, -30, 10]}
      rotation={[0, 0, 0]}
      dispose={null}
    >
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.ragdoll.geometry}
        material={materials.ragdollskin}
        position={[0.4203959107, 1.8529785872, -2.3383452892]}
        scale={[0.0143023869, 0.0118408464, 0.0157436151]}
      />
      <group
        position={[0.4255452156, 1.8794596195, -2.3328757286]}
        rotation={[-1.5973477982, 0, 0]}
        scale={[0.0020861633, 0.0002186615, 0.0020900273]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder001.geometry}
          material={materials.PaletteMaterial001}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder001_1.geometry}
          material={materials.PaletteMaterial002}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.eyeglasses.geometry}
        material={materials.PaletteMaterial002}
        position={[0.4201950431, 1.8810790777, -2.3321242332]}
        rotation={[-Math.PI / 2, 0, -Math.PI]}
        scale={[-0.0046663703, -0.0001464951, -0.0033788309]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.lampbase.geometry}
        material={materials.lambodybase}
        position={[0.6004008055, 1.7366087437, -2.2495772839]}
        rotation={[0, 0.4368276406, 0]}
        scale={[0.0723552853, 0.0041897409, 0.0629947409]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.lambottomarm.geometry}
        material={materials.PaletteMaterial003}
        position={[0.766317904, 2.0370481014, -2.318669796]}
        rotation={[0, 0.4368276406, 0]}
        scale={[0.0213229302, 0.0016671509, 0.0213229302]}
      />
      <group
        position={[0.7810570598, 2.0370483398, -2.3257071972]}
        rotation={[0, 0.4368275799, 0]}
        scale={[0.0111665083, 0.0004906462, 0.0111665083]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder050.geometry}
          material={materials.PaletteMaterial002}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder050_1.geometry}
          material={materials.PaletteMaterial002}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder037.geometry}
        material={materials.PaletteMaterial003}
        position={[0.7663178444, 2.0370483398, -2.3186695576]}
        rotation={[-Math.PI / 2, 1.83e-8, -2.7047651407]}
        scale={[-0.0049204356, -0.0048108902, -0.0049204356]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.lamptoparm.geometry}
        material={materials.PaletteMaterial003}
        position={[0.7663178444, 2.0370483398, -2.3186695576]}
        rotation={[-1.4e-9, 0.4368275359, -2.2465834382]}
        scale={[0.0213229302, 0.0016671509, 0.0213229302]}
      />
      <group
        position={[0.5873122215, 2.337826252, -2.2427725792]}
        rotation={[2e-9, 0.4368275311, -0.3546405916]}
        scale={[0.0734740198, 0.0018267808, 0.0427509919]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube029.geometry}
          material={materials.lamplight}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube029_1.geometry}
          material={materials.PaletteMaterial003}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cylinder035.geometry}
        material={materials.PaletteMaterial003}
        position={[0.7663181424, 2.0370483398, -2.3186695576]}
        rotation={[-1.3567849858, -0.4268924995, -2.6582091622]}
        scale={[-0.0038441701, -0.002475844, -0.0028605021]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.speakerbottomsphere.geometry}
        material={materials.PaletteMaterial002}
        position={[0.5290079117, 1.8169932365, -2.4271531105]}
        rotation={[0, -0.3306175807, 0]}
        scale={[0.0315127969, 0.0315127932, 0.0256862454]}
      />
      <group
        position={[-0.4066037238, 1.8672631979, -2.4921422005]}
        rotation={[0, 0.2282928184, 0]}
        scale={[0.0844483748, 0.1369741112, 0.0844483748]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube043.geometry}
          material={materials.speakerbody}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube043_1.geometry}
          material={materials.speakerinterior}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.speakertopsphere.geometry}
        material={materials.PaletteMaterial002}
        position={[0.5265612602, 1.9404406548, -2.4220166206]}
        rotation={[0, -0.3306175807, 0]}
        scale={[0.0263035707, 0.0253745969, 0.0181991942]}
      />
      <group
        position={[0.4397804439, 1.7495238781, -2.1048784256]}
        rotation={[-Math.PI / 2, 0.000003126, 2.9263251733]}
        scale={[0.0423384011, 0.087093316, 0.017011309]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube009.geometry}
          material={materials.PaletteMaterial004}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube009_1.geometry}
          material={materials.phonebody}
        />
      </group>
      <group
        position={[-0.59985888, 1.8219032288, -2.4127914906]}
        rotation={[0, -1.4563385691, 0]}
        scale={[0.091069214, 0.0930506811, 0.091069214]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh.geometry}
          material={materials.plantpotbody2}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh_1.geometry}
          material={materials.PaletteMaterial002}
        />
      </group>
      <group
        position={[0.751006186, 1.8221058846, -2.411744833]}
        rotation={[Math.PI, -0.9030682652, Math.PI]}
        scale={[0.0629998147, 0.05154109, 0.0616648942]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh_2.geometry}
          material={materials.plantpotbody2}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh_3.geometry}
          material={materials.PaletteMaterial002}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plantleave008.geometry}
        material={materials.PaletteMaterial005}
        position={[0.7417165041, 1.8706173897, -2.4043827057]}
        rotation={[-9.1e-9, 0.2172021855, 2.0426305445]}
        scale={[0.0413574018, 0.0940905362, 0.1502788663]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plantleave001.geometry}
        material={materials.PaletteMaterial005}
        position={[0.779312551, 1.8672310114, -2.4205973148]}
        rotation={[Math.PI, -0.1091314152, -1.0989623301]}
        scale={[0.0271020886, 0.1018465608, 0.1288030297]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plantleave002.geometry}
        material={materials.PaletteMaterial005}
        position={[0.7414661646, 1.8680853844, -2.4366762638]}
        rotation={[-7.26e-8, -0.9285601077, -1.0989627525]}
        scale={[-0.0359619334, -0.0956439078, -0.1690901965]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plantleave003.geometry}
        material={materials.PaletteMaterial005}
        position={[0.7685300708, 1.8874663115, -2.4037103653]}
        rotation={[Math.PI, 1.115539624, -1.0989621719]}
        scale={[0.0289470404, 0.072508648, 0.113797076]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Plantleave004.geometry}
        material={materials.PaletteMaterial005}
        position={[0.7687886357, 1.8739271164, -2.4237091541]}
        rotation={[-Math.PI, -1.2328851625, -1.0989626223]}
        scale={[0.0426796079, 0.07563667, 0.1061343402]}
      />
      <group
        position={[-0.6254507899, 1.877990365, -2.390329361]}
        rotation={[-Math.PI, 1.370831899, -Math.PI]}
        scale={[0.0221136902, 0.0234267525, 0.0221136902]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder042.geometry}
          material={materials.cactus}
        />
        <lineSegments
          geometry={nodes.Cylinder042_1.geometry}
          material={materials.PaletteMaterial006}
        />
      </group>
      <group
        position={[-0.5730158091, 1.8923485279, -2.4049084187]}
        rotation={[Math.PI, -1.2768342853, Math.PI]}
        scale={[0.0220243819, 0.0575037301, 0.0220243819]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder042.geometry}
          material={materials.cactus}
        />
        <lineSegments
          geometry={nodes.Cylinder042_1.geometry}
          material={materials.PaletteMaterial006}
        />
      </group>
      <group
        position={[-0.6179984808, 1.8961484432, -2.4334700108]}
        rotation={[Math.PI, -1.1391501651, Math.PI]}
        scale={[0.0204076208, 0.0449925214, 0.0204076208]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cylinder045.geometry}
          material={materials.cactus}
        />
        <lineSegments
          geometry={nodes.Cylinder045_1.geometry}
          material={materials.PaletteMaterial006}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.laptoptouchpad.geometry}
        material={materials.laptoptouchpad}
        position={[0.0416277163, 1.7480000257, -1.9930164814]}
        scale={[0.1381946653, 0.0010369719, 0.0800372139]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.laptopbody.geometry}
        material={materials.laptopbody}
        position={[0.0504568815, 1.7397300005, -2.126139164]}
        scale={[0.3084389865, 0.0067190006, 0.2376880199]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube052.geometry}
        material={materials.laptopkey}
        position={[-0.1499554217, 1.7465788126, -2.3104145527]}
        rotation={[0, 0.0012594468, 0]}
        scale={[0.0146105001, 0.0011481425, 0.0169060137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube054.geometry}
        material={materials.laptopkey}
        position={[-0.204832375, 1.7465788126, -2.2714166641]}
        rotation={[0, 0.0012594468, 0]}
        scale={[0.0146105001, 0.0011481425, 0.0169060137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube057.geometry}
        material={materials.laptopkey}
        position={[-0.1499554217, 1.7465788126, -2.2327384949]}
        rotation={[0, 0.0012594468, 0]}
        scale={[0.0146105001, 0.0011481425, 0.0169060137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube058.geometry}
        material={materials.laptopkey}
        position={[-0.1435394287, 1.7465788126, -2.1931266785]}
        rotation={[0, 0.0012594468, 0]}
        scale={[0.0146105001, 0.0011481425, 0.0169060137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube061.geometry}
        material={materials.laptopkey}
        position={[-0.1142278463, 1.7465788126, -2.1537261009]}
        rotation={[0, 0.0012594468, 0]}
        scale={[0.0146105001, 0.0011481425, 0.0169060137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube062.geometry}
        material={materials.laptopkey}
        position={[-0.2040018141, 1.7465788126, -2.1152088642]}
        rotation={[0, 0.0012594468, 0]}
        scale={[0.0146105001, 0.0011481425, 0.0169060137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube065.geometry}
        material={materials.laptopkey}
        position={[0.1542897075, 1.7465788126, -2.1152088642]}
        rotation={[0, 0.0012594468, 0]}
        scale={[0.0146105001, 0.0011481425, 0.0169060137]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.Cube067.geometry}
        material={materials.laptopkey}
        position={[0.2589237988, 1.7465788126, -2.1061573029]}
        rotation={[0, 0.0012594467, 0]}
        scale={[0.011039516, 0.0011481425, 0.0079958187]}
      />
      <group
        position={[0.0684283972, 1.7443963289, -2.3605475426]}
        rotation={[-1.683660858, 0, 0]}
        scale={[0.3084389567, 0.0067172614, 0.230228439]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh_5.geometry}
          material={materials.Laptopscreen}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh_6.geometry}
          material={materials.laptopbody2}
        />
      </group>
      <group
        position={[-0.4106641412, 1.7324018478, -2.097358942]}
        rotation={[Math.PI, -0.2241030119, Math.PI]}
        scale={[-0.0958646834, -0.0041651395, -0.1408180445]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube006.geometry}
          material={materials.bookpaper}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Cube006_1.geometry}
          material={materials.bookcolor}
        />
      </group>
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.portugalsticker.geometry}
        material={materials.Material}
        position={[-0.4656293988, 1.7650681734, -2.1765012741]}
        rotation={[0, -0.6214091198, 0]}
        scale={[0.0370029993, 0.00001, 0.0370029882]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.sportssticker.geometry}
        material={materials["Material.008"]}
        position={[-0.3772321641, 1.7650681734, -2.1264019012]}
        rotation={[0, -0.6214091198, 0]}
        scale={[0.0370029993, 0.00001, 0.0370029993]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.travelsticker.geometry}
        material={materials["Material.032"]}
        position={[-0.4467387795, 1.7650104761, -2.0517585278]}
        rotation={[0, -0.6214091198, 0]}
        scale={[0.0370029993, 0.00001, 0.0370029993]}
      />
      <mesh
        castShadow
        receiveShadow
        geometry={nodes.musicsticker.geometry}
        material={materials["Material.037"]}
        position={[-0.3495823443, 1.7650104761, -2.0140593052]}
        rotation={[0, -0.6214091198, 0]}
        scale={[0.0370029993, 0.00001, 0.0370029993]}
      />
      <group
        position={[-0.5018147826, 1.835392952, -2.2993679047]}
        scale={[0.0372310244, 0.1064994857, 0.0372310244]}
      >
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh_7.geometry}
          material={materials.bottleblue}
        />
        <mesh
          castShadow
          receiveShadow
          geometry={nodes.Mesh_8.geometry}
          material={materials.bottlecapblue}
        />
      </group>
      <instancedMesh
        args={[nodes.Cube081.geometry, materials.laptopkey, 9]}
        castShadow
        receiveShadow
        instanceMatrix={nodes.Cube081.instanceMatrix}
      />
    </group>
  );
}
useGLTF.preload("../../public/models/office-transformed.glb");
