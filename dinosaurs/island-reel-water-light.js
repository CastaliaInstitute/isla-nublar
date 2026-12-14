// Reuse the same refraction pattern on the lagoon bed, reptiles and hull.
export function addLagoonLight(material,clock,footprint,lagoon) {
  const prepare=material.onBeforeCompile.bind(material);
  const cacheKey=material.customProgramCacheKey();
  material.customProgramCacheKey=()=>cacheKey+'-lagoon-light';
  material.onBeforeCompile=shader=>{
    prepare(shader);
    shader.uniforms.lagoonClock=clock;
    shader.vertexShader='varying vec3 lagoonPoint;\n'+shader.vertexShader.replace(
      '#include <worldpos_vertex>',`#include <worldpos_vertex>
        vec4 lagoonVertex=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          lagoonVertex=instanceMatrix*lagoonVertex;
        #endif
        lagoonPoint=(modelMatrix*lagoonVertex).xyz;`);
    shader.fragmentShader=`varying vec3 lagoonPoint;
      uniform float lagoonClock;
      vec2 causticSeed(vec2 p) {
        return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);
      }
    `+shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      vec2 lakeUv=(lagoonPoint.xz-vec2(${(lagoon.x*footprint).toFixed(3)},${(lagoon.z*footprint).toFixed(3)}))
        /vec2(${(lagoon.rx*footprint).toFixed(3)},${(lagoon.rz*footprint).toFixed(3)});
      float waterDepth=${lagoon.y.toFixed(3)}-lagoonPoint.y;
      float wet=(1.-smoothstep(.81,1.08,dot(lakeUv,lakeUv)))*smoothstep(0.,.36,waterDepth);
      if(wet>.001){
      vec2 beamPoint=lagoonPoint.xz+vec2(-.68,.54)*waterDepth;
      float warp=sin(beamPoint.x*.38+beamPoint.y*.29+lagoonClock*.54);
      vec2 cells=beamPoint*.74+vec2(warp,sin(beamPoint.y*.64-lagoonClock*.55))*.67;
      vec2 id=floor(cells), uv=fract(cells);
      float nearest=10.,second=10.;
      for(int y=-1;y<=1;y++){
        for(int x=-1;x<=1;x++){
          vec2 neighbor=vec2(float(x),float(y));
          vec2 seed=causticSeed(id+neighbor);
          vec2 wobble=.5+.37*sin(seed*6.283+vec2(lagoonClock*.86,-lagoonClock*.66));
          vec2 delta=neighbor+wobble-uv;
          float distance=dot(delta,delta);
          if(distance<nearest){second=nearest;nearest=distance;}
          else second=min(distance,second);
        }
      }
      float band=second-nearest;
      float modulation=.39+.61*sin(beamPoint.x*.61+beamPoint.y*.31+warp*1.83+lagoonClock*.41)*.5+.30;
      float caustic=(1.-smoothstep(.018,.165,band))*modulation;
      vec3 worldNormal=inverseTransformDirection(normal,viewMatrix);
      float incidence=max(0.,dot(worldNormal,normalize(vec3(-.48,1.,.38))));
      totalEmissiveRadiance+=vec3(.17,.34,.25)*caustic*wet*incidence*exp(-max(0.,waterDepth)*.17);
      }
    `);
  };
}
