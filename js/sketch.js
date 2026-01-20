let video;
let ascii = ['$', '@', '#', 'S', '%', '?', '*', '+', ';:', ',', '.', ' '];
let s = 0;
let imgPrecedante;
let augmentation = 2;
let tailleCarre = 150;
let etuEnCours=1;

function preload() {
}

function setup() {
  pixelDensity(0.5)
  angleMode(DEGREES);
  createCanvas(windowWidth, windowHeight);
  video = createCapture(VIDEO,{ flipped:true });
  video.hide();
  imgPrecedante = video.get();

 // luciaJadeSetup()
//  loulaCyannSetup()
oliviaSarhaSetup()
}

function draw() {

  let compteurGlobal = frameCount%80;
  if(compteurGlobal==1){
    etuEnCours++;
    if (etuEnCours>5) {
      etuEnCours==1
    }
  }
  background(255);
//reste à chaque fois
  

  video.loadPixels();
  ////
  if (etuEnCours ==1) {
    seleneJuliette()
    print('selene juliette')
  }else if (etuEnCours == 2) {
    luciaJade()
    print('Lucia Jade')
  }else if (etuEnCours == 3) {
    loulaCyann()
    print('Loula Cyann')
  }else if (etuEnCours == 4) {
    dianeOceane()
    print('Diane Océane')
  }else if (etuEnCours == 4) {
    oliviaSarha()
    print('Olivia Sarha')
  }





  

  //imgPrecedante = video.get();
}



///FONCTION UTILITAIRE

