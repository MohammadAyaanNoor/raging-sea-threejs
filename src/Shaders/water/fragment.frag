uniform vec3 uDepthColor;
uniform vec3 uSurfaceColor;
uniform float uColorOffset;
uniform float uColorMultiplier;

varying float vElevation;
varying vec3 vNormal;
varying vec3 vPosition;

#include ../includes/pointLight.frag;

void main(){
    vec3 viewDirection = normalize(vPosition - cameraPosition);
    vec3 normal = normalize(vNormal);
    
    //base color
    float mixStrength = (vElevation + uColorOffset) * uColorMultiplier;
    mixStrength = smoothstep(0.0,1.0,mixStrength);
    vec3 color = mix(uDepthColor,uSurfaceColor,mixStrength);

    vec3 light = vec3(0.0);
    light += pointLight(
        vec3(1.0),                     //lightColor
        10.0,                                //lightIntensity
        normal,                              //normal
        vec3(0.0,0.25,0.0),       //lightPosition
        viewDirection,                      //viewDirection
        30.0,                               //specularPower
        vPosition,                          //position
        0.95                                //decay
    );
    color *= light;
    


    //final color
    gl_FragColor = vec4(color,1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}