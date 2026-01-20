
let odPrecision;
let odAscii = ['.','*','✮','★'];
let odAugmentation = 0;
let odAffichage = 1;

// function setup() {
//   pixelDensity(0.3);
//   colorMode(HSL);
//   angleMode(DEGREES);
//   createCanvas(windowWidth, windowHeight);
//   video = createCapture(VIDEO);
//   video.hide();
//   imgPrecedante = video.get();
// }

// function draw() {
//  imgPrecedante = video.get();
// }



function dianeOceane(){
     if (frameCount % 65 == 0) {
    odAffichage++;
    if (odAffichage > 3) odAffichage = 1;
  }

  let odMouvement = mouvementDetect(video, imgPrecedante, 10, 54);
  odAugmentation += odMouvement;

  if (odAffichage == 1) {
    effet1();
  
  } else if (odAffichage == 2) {
    effet2();

  } else if (odAffichage == 3) {
    effet3();
  }

  
}


function effet1() {
  background(242, 76, 39, 0.05);
  odAugmentation = constrain(odAugmentation, 0, 30);
  video.loadPixels();
  let odLargeurVideo = video.width;
  let odHauteurVideo = video.height;
  let odPrecisionEffet = 2;

  for (let x = 0; x < odLargeurVideo; x += odPrecisionEffet) {
    for (let y = 0; y < odHauteurVideo; y += odPrecisionEffet) {
      let odC = getPixel(x, y, video);
      let odR = odC[0];
      let odG = odC[1];
      let odB = odC[2];

      let odAleatoire = random(2);
      let odXConverti = map(x, 0, odLargeurVideo, 0, height);
      let odYConverti = map(y, 0, odHauteurVideo, 0, height);

      push();
      if (odAleatoire > 1) {
        let odL = map(odR, 0, 255, 15, 0.01);
        stroke((frameCount * 7) % 360, 81, 68);
        strokeWeight(odL);
        noFill();
        line(odXConverti, odYConverti, odXConverti * 2, odYConverti);
      } else {
        noStroke();
        fill(242, 76, 39, 0.05);
        if (odAugmentation > 5) square(odXConverti, odYConverti, odXConverti, odYConverti);
      }
      pop();
    }
  }
}

function effet2() {
  background(0);
  odAugmentation = constrain(odAugmentation, 0, 30);
  video.loadPixels();
  let odLargeurVideo = video.width;
  let odHauteurVideo = video.height;
  let odPrecisionEffet = 3;

  for (let x = 0; x < odLargeurVideo; x += odPrecisionEffet) {
    for (let y = 0; y < odHauteurVideo; y += odPrecisionEffet) {
      let odC = getPixel(x, y, video);
      let odR = odC[0];

      let odAleatoire = random(2);
      let odXConverti = map(x, 0, odLargeurVideo, 0, height);
      let odYConverti = map(y, 0, odHauteurVideo, 0, height);

      push();
      let odL = map(odR, 0, 255, 15, 0.01);
      if (odAleatoire > 1) {
        fill(242, 91, 56, 500);
        ellipse(odXConverti, odYConverti, odL);
      } else {
        fill(174, 96, 56, 50);
        square(odXConverti, odYConverti, odL);
      }
      pop();
    }
  }
}

function effet3() {
  background(0, 0, 0);
  odAugmentation = constrain(odAugmentation, 0, 50);
  video.loadPixels();
  let odLargeurVideo = video.width;
  let odHauteurVideo = video.height;
  let odPrecisionEffet = 3;

  for (let x = 0; x < odLargeurVideo; x += odPrecisionEffet) {
    for (let y = 0; y < odHauteurVideo; y += odPrecisionEffet) {
      let odC = getPixel(x, y, video);
      let odR = odC[0];

      let odAleatoire = random(2);
      let odXConverti = map(x, 0, odLargeurVideo, 0, height);
      let odYConverti = map(y, 0, odHauteurVideo, 0, height);

      let odL = map(odR, 0, 255, 15, 0.01);
      let odTaille = map(odR, 0, 255, odAscii.length - 1, 0);
      odTaille = int(odTaille);

      textSize(50);
      text(odAscii[odTaille], odXConverti, odYConverti);

      fill(odR + 200, odG + 45, odB + 10, 10);
      textSize(40);
      ellipse(odXConverti + random(odAugmentation * 500), odYConverti, 25);

      push();
      if (odAleatoire > 1) {
        let odL2 = map(odR, 0, 255, 15, 0.01);
        stroke((frameCount * 7) % 360, 81, 68);
        strokeWeight(odL2);
        noFill();
        line(odXConverti, odYConverti, odXConverti * 2, odYConverti);
      } else {
        noStroke();
        fill(242, 76, 39, 0.05);
        if (odAugmentation > 5) square(odXConverti, odYConverti, odXConverti, odYConverti);
      }
      pop();
    }
  }
}
