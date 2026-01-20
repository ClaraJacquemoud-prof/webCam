
let clS = 0;
let clPrecision = 5;
let clAugmentation = 20;

let clColor = [
  [236, 70, 15],
  [222, 80, 30],
  [293, 100, 40],
  [222, 50, 75]
];

// function setup() {
//   colorMode(HSL);
//   createCanvas(windowWidth, windowHeight);

//   video = createCapture(VIDEO);
//   video.size(640, 480);
//   video.hide();
//   imgPrecedante = video.get();
// }

// function draw() {
//   video.loadPixels();
//     loulaCyann()
//   imgPrecedante = video.get();
// }


function loulaCyannSetup(){
    colorMode(HSL)
    pixelDensity(1)
}


function loulaCyann(){
    
    let clMouvement = mouvementDetect(video, imgPrecedante, 18, 2);
  clAugmentation += clMouvement;
  clAugmentation = constrain(clAugmentation, 1, height);

  background(0, 0.5);
  
  let clLargeurVideo = video.width;
  let clHauteurVideo = video.height; 

  for (let x = 0; x < clLargeurVideo; x += clPrecision) {
    for (let y = 0; y < clHauteurVideo; y += clPrecision) {
      let clC = getPixel(x, y, video);
      let clR = clC[0];
      let clG = clC[1];
      let clB = clC[2];

      fill((frameCount + 0) % 30, 100, 100, 0.5);
      noStroke();
      tint(0, 100, 60);

      let clXConverti = map(x, 0, clLargeurVideo, 0, height);
      let clYConverti = map(y, 0, clHauteurVideo, 0, height);

      let clS = map(clR, 0, 255, 50, 0.5);
      let clDecalage = map(clR, 0, 255, 0, 40);

      let clTaille = map(clR, 0, 255, 0, clAugmentation);

      push();
      translate(clXConverti + random(clAugmentation), clYConverti + clDecalage, clTaille);
      rotate(clTaille / 2);
      tint(0, clAugmentation, 60);
      strokeWeight(2.5);
      let clCouleurChoisie = int(map(clR, 0, 255, 0, clColor.length - 1));
      stroke(clColor[clCouleurChoisie]);
      line(5, 5, 100, 100);
      pop();
    }
  }
}