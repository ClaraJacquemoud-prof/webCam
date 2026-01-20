
let osPrecision;
let osAscii = ['✿','⁂','✿','❀','  ¤  ','  ⁂  ','   ⁂   ','  ','  ','  '];
let osAugmentation = 0;    

// function setup() {
  
//   createCanvas(windowWidth, windowHeight);
//   video = createCapture(VIDEO);
//   video.hide();
//   imgPrecedante = video.get();
// }

// function draw() {
//     video.loadPixels();
//   imgPrecedante = video.get();
// }


function oliviaSarhaSetup(){
colorMode(HSL);
  angleMode(DEGREES);
}

function oliviaSarha(){
    clear();

  let osMouvement = mouvementDetect(video, imgPrecedante, 30, 3);
  osAugmentation += osMouvement;
  osAugmentation = constrain(osAugmentation, 0, 60);

  let osLargeurVideo = video.width;
  let osHauteurVideo = video.height;

  osPrecision = 5;

  for (let x = 0; x < osLargeurVideo; x += osPrecision * 3) {
    for (let y = 0; y < osHauteurVideo; y += osPrecision) {
      let osC = getPixel(x, y, video);
      let osR = osC[0];
      let osXConverti = map(x, 0, osLargeurVideo, 0, height);
      let osYConverti = map(y, 0, osHauteurVideo, 0, height);

      let osTaille = map(osR, 255, 0, osAscii.length, 1);
      osTaille = int(osTaille);

      let osL = map(osR, 50, 300, osAugmentation, 100);

      textSize(osL);
      fill(osR, 50, 70, 0.8);
      square(osXConverti, osYConverti, osL);
      text(osAscii[osTaille], osXConverti, osYConverti, 0.5);
    }
  }

  fill(0, 100, 57, 0.7);
  noStroke();
  textAlign(CENTER, CENTER);

}