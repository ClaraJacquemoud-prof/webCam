
let ljS = 0;
let ljPrecision = 4; //échantillonnage caméra
let ljAugmentation = 0;
let ljMouvement;

let ljCouleur = [];



// function setup() {
//   angleMode(DEGREES)
//   createCanvas(windowWidth, windowHeight);

//   rectMode(CENTER)


//   ljCam = createCapture(VIDEO,{ flipped:true });
//   ljImgPrecedente = ljCam.get();

//   
// }

// function draw() {
//   luciaJade()
// }


function luciaJadeSetup(){
rectMode(CENTER)
  noStroke()
  pixelDensity(0.7)
    textAlign(CENTER, CENTER)
  textSize(20)
}


function luciaJade(){
  let ljCount = frameCount % 100;

  if(ljCount == 1){
    for (let i = 0; i < 5; i++) {
      ljCouleur[i] = color(random(255), random(255), random(255));
    }
  }

  background(0)

  ljMouvement = mouvementDetect(video, imgPrecedante, 30, 3)
  ljAugmentation += ljMouvement;
  ljAugmentation = constrain(ljAugmentation, 0, 45);


  let ljLargeurVideo = video.width;
  let ljHauteurVideo = video.height; 

  for (let x = 0; x < ljLargeurVideo; x += ljPrecision) {
    for (let y = 0; y < ljHauteurVideo; y += ljPrecision - 1) {

      let ljPixel = getPixel(x, y, video)

      let ljXConverti = map(x, 0, ljLargeurVideo, 0, height)
      let ljYConverti = map(y, 0, ljHauteurVideo, 0, height)

      if(ljXConverti < width && ljYConverti < height){
        let ljCouleurChoisie = int(map(ljPixel[1], 0, 255, 0, ljCouleur.length - 1))
        fill(ljCouleur[ljCouleurChoisie])
        push()
        translate(ljXConverti, ljYConverti)

        if(ljPixel[1] < 50){
          rotate(ljAugmentation)
        }

        square(0, 0, 18 - ljAugmentation * 0.1)
        pop()

        fill(ljCouleur[ljCouleurChoisie])   
        text('*', ljXConverti, ljYConverti)
      }
    }
  }

  imgPrecedante = video.get();
}