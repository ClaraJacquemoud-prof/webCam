let video;
let ascii = ['$','@','#','S','%','?','*','+',';:',',','.',' '];
//let sound,amp ,timeCode;
let s=0;
let imgPrecedante;
let augmentation=2;
let tailleCarre = (150);
function preload() {
}
function setup() {
    angleMode(DEGREES)
    createCanvas(windowWidth,windowHeight)
    video = createCapture(VIDEO)
    video.hide()
    loadImage()
    imgPrecedante = video.get();
}
function mousePressed() {
    video.loadPixels();
    //print(x);

    }

function draw() {

    background(255);
let mouvement= mouvementDetect(video,imgPrecedante,30,5);
augmentation+=mouvement;
augmentation=constrain(augmentation,0,30);

   //image(video, 0,0 ,width,height)
   
    video.loadPixels();
    
    let precision = 3;
    let aleatoire = random(2)
    let largeurVideo = video.height
    let hauteurVideo = video.height
    ////photonegatif
         imgPrecedante = video.get();
    for (let x = width/2; x < largeurVideo; x+=precision) {
        for (let y = 0; y < hauteurVideo/2; y+=precision) {
            
            let c = getPixel(x, y, video)
            let r = c[0]
            let g = c[1]
            let b = c[2]
            let a = c[3]    
            
            let xConverti = map(x,0,largeurVideo,0,width)
            let yConverti = map(y,0,hauteurVideo,0,height)
            
            // let decalage = map(r,0,255,-50,50)
            let taille = map(r,0,255,0,ascii.length-1)
            taille = int(taille)
        //    square(xConverti,yConverti,frameCount %10)
        //     fill(255)
        //     textSize(30)
        //     fill(r,g,b)       
        //     square(xConverti,yConverti,1)   
        //     text(ascii[taille],xConverti+decalage,yConverti+decalage)
        //     push()
        //    translate(xConverti,yConverti)
        //       fill(r,g,b)
        //     rotate(ampValue*360)
        //     rectMode(CENTER)
        //     square(0,0,precision*ampValue*10)   
        //     pop()
            fill(r,g,b)
           if (aleatoire > 1) {
            square(xConverti,yConverti,precision*5)  
        } else {
            blendMode(DIFFERENCE)
            square(xConverti,yConverti,precision*5)  
           blendMode(BLEND)
    }
    ///////
    //  for (let x = 0; x < largeurVideo; x+=precision) {
    //     for (let y = 0; y < hauteurVideo; y+=precision) {
            
        }
         imgPrecedante = video.get();
}
        
    
    ////ELLIPSEEES
 for (let x = 0; x < largeurVideo/2; x+=precision) {
        for (let y = 0; y < hauteurVideo/2; y+=precision) {
        
            let c = getPixel(x,y,video); ///réutilisation de la fonction
            //fill((frameCount+100)%360,80,50);
            fill(0,augmentation,0)
            noStroke()
            //strokeWeight(1)
            let r= c[0]
           
            let xConverti =map(x,0,largeurVideo,0,height);
            let yConverti = map(y,0,hauteurVideo,0,height);
           
           //let opacity = map(c[1],250,0,0,210);
           let taille=map(r,0,255,0,augmentation);
           // fill(110,90,150,opacity/2)
           strokeWeight();
            ellipse(xConverti, yConverti,taille);
            // ellipse(xConverti+random(augmentation), yConverti,taille);
             square(xConverti,yConverti,taille);
    }
    }
    imgPrecedante = video.get();

/////SELE
    for (let x = 0; x < largeurVideo/2; x+=precision) {
        for (let y = hauteurVideo/2; y < hauteurVideo; y+=precision) {
            let c = getPixel(x,y,video)
            let r = c[0]
            let g = c[1]
            let b = c[2]

            

            let l = (r+g+b)/3

            let bleu = map(l, 0, 255, 140, 255);
            let rouge = map(l, 0, 255, 80, 160);
            let vert = map(l, 0, 255, 5, 40);

            fill(rouge, vert, bleu);


            let xConverti = map(x,0,largeurVideo,0,width)
            let yConverti = map(y,0,hauteurVideo,0,height)

            let taille = map(r, 0, 255, ascii.length -1,0 )
            taille = int(taille)

            textSize(60)
            text(ascii[taille],xConverti, yConverti)
        }
}
//AAAAAAAAAAAAAAA
  for (let x = largeurVideo/2; x < largeurVideo;x+=10) {
    for (let y = 0;y <hauteurVideo/2;y+=10) {
   let c = getPixel(x,y,video);
   fill(color(c));
   let Xconverti=map(x,0,largeurVideo,0,width);
   let Yconverti=map(y,0,hauteurVideo,0,height);
push();
   translate(Xconverti,Yconverti)
   rotate(frameCount)
   rectMode(CENTER)
   square(0,0,tailleCarre)
 pop()
  // if(aleatoire>1){
    // square(XConverti,YConverti,frameCount*0.5%30)
   //}else{
    //ellipse(XConverti,YConverti,frameCount*0.5%30)
  // }
    //ellipse(x,y,frameCount%10+5)
  //  ellipse(x,y,frameCount*0.5%80)
    }
}

    for (let x = largeurVideo/2; x < largeurVideo; x+=precision) {
        for (let y = hauteurVideo/2; y < hauteurVideo; y+=precision) {
            
            let c = getPixel(x, y, video);
            let r = c[0];
            let g = c[1];
            let b = c[2];
            let a = c[3];   
            
            let xConverti = map(x,0,largeurVideo,0,width);
            let yConverti = map(y,0,hauteurVideo,0,height);
            
            let aleatoire = random(100)   ;
            let decalage = map(r,0,255,-50,50)
            let taille = map(r,0,255,0,ascii.length-1)
            taille = int(taille)
           //square(xConverti,yConverti,frameCount %10)
            //fill(255)
            // textSize(30)
            // fill(r,g,b)       
            // square(xConverti,yConverti,ampValue*100)   
            // text(ascii[taille],xConverti+decalage,yConverti+decalage)
        //     push()
        //    translate(xConverti,yConverti)
        //       fill(r,g,b)
        //     rotate(ampValue*360)
        //     rectMode(CENTER)
        //     square(0,0,precision*ampValue*10)   
        //     pop()
            fill(r,g,b)
           if (aleatoire > 10) {
            //text(ascii[taille],xConverti,yConverti)  
             blendMode(DIFFERENCE)
            ellipse(xConverti,yConverti,tailleCarre/2)
                blendMode(BLEND)
        } else {
            blendMode(DIFFERENCE)
            square(xConverti,yConverti,precision*5)  
            blendMode(BLEND)
}
        }
    }
}


/////////////////////////////NE PAS TOUCHER !!!
function getPixel(x, y, img) {
  let i = 4 * (y * img.width + x);
  return [
    img.pixels[i],
    img.pixels[i + 1],
    img.pixels[i + 2],
    img.pixels[i + 3]
  ];
}
function mouvementDetect(_cam,_previousFrame,threshold,vitesse){
    precisionAnalyse = 5;
      _cam.loadPixels();//ajouter
  _previousFrame.loadPixels(); //ajouter
      let diffGlobale = 0;
    for (let y = 0; y < _cam.height; y += precisionAnalyse) {
    for (let x = 0; x < _cam.width; x += precisionAnalyse) {
     let pixel =  getPixel(x,y,_cam)
      let r1 = pixel[0];
      let g1 = pixel[1];
      let b1 = pixel[2];
    let pixel2 =  getPixel(x,y,_previousFrame);
      let r2 = pixel2[0];
      let g2 = pixel2[1];
      let b2 = pixel2[2];
      let diff = dist(r1, g1, b1, r2, g2, b2);
      if (diff > threshold) {
        diffGlobale += diff;
      }
    }
    
  }
  let aug = map(diffGlobale, 0, _cam.width * _cam.height/precisionAnalyse, -vitesse,vitesse);
 aug = constrain(aug,-vitesse,vitesse)
  return aug
}
