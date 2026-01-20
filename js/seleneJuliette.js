function seleneJuliette(){
    let mouvement = mouvementDetect(video, imgPrecedante, 30, 5);
  augmentation += mouvement;
  augmentation = constrain(augmentation, 0, 30);
  let precision = 3;
  let aleatoire = random(2);
  let largeurVideo = video.height;
  let hauteurVideo = video.height;

 

  for (let x = width / 2; x < largeurVideo; x += precision) {
    for (let y = 0; y < hauteurVideo / 2; y += precision) {
      let c = getPixel(x, y, video);
      let r = c[0];
      let g = c[1];
      let b = c[2];

      let xConverti = map(x, 0, largeurVideo, 0, width);
      let yConverti = map(y, 0, hauteurVideo, 0, height);

      fill(r, g, b);

      if (aleatoire > 1) {
        square(xConverti, yConverti, precision * 5);
      } else {
        blendMode(DIFFERENCE);
        square(xConverti, yConverti, precision * 5);
        blendMode(BLEND);
      }
    }
  
  }

  for (let x = 0; x < largeurVideo / 2; x += precision) {
    for (let y = 0; y < hauteurVideo / 2; y += precision) {
      let c = getPixel(x, y, video);
      fill(0, augmentation, 0);
      noStroke();

      let r = c[0];
      let xConverti = map(x, 0, largeurVideo, 0, height);
      let yConverti = map(y, 0, hauteurVideo, 0, height);
      let taille = map(r, 0, 255, 0, augmentation);

      ellipse(xConverti, yConverti, taille);
      square(xConverti, yConverti, taille);
    }
  }

  

  for (let x = 0; x < largeurVideo / 2; x += precision) {
    for (let y = hauteurVideo / 2; y < hauteurVideo; y += precision) {
      let c = getPixel(x, y, video);
      let r = c[0];
      let g = c[1];
      let b = c[2];

      let l = (r + g + b) / 3;

      let bleu = map(l, 0, 255, 140, 255);
      let rouge = map(l, 0, 255, 80, 160);
      let vert = map(l, 0, 255, 5, 40);

      fill(rouge, vert, bleu);

      let xConverti = map(x, 0, largeurVideo, 0, width);
      let yConverti = map(y, 0, hauteurVideo, 0, height);

      let taille = map(r, 0, 255, ascii.length - 1, 0);
      taille = int(taille);

      textSize(60);
      text(ascii[taille], xConverti, yConverti);
    }
  }

  for (let x = largeurVideo / 2; x < largeurVideo; x += 10) {
    for (let y = 0; y < hauteurVideo / 2; y += 10) {
      let c = getPixel(x, y, video);
      fill(color(c));

      let Xconverti = map(x, 0, largeurVideo, 0, width);
      let Yconverti = map(y, 0, hauteurVideo, 0, height);

      push();
      translate(Xconverti, Yconverti);
      rotate(frameCount);
      rectMode(CENTER);
      square(0, 0, tailleCarre);
      pop();
    }
  }

  for (let x = largeurVideo / 2; x < largeurVideo; x += precision) {
    for (let y = hauteurVideo / 2; y < hauteurVideo; y += precision) {
      let c = getPixel(x, y, video);
      let r = c[0];
      let g = c[1];
      let b = c[2];

      let xConverti = map(x, 0, largeurVideo, 0, width);
      let yConverti = map(y, 0, hauteurVideo, 0, height);

      let aleatoire = random(100);

      fill(r, g, b);

      if (aleatoire > 10) {
        blendMode(DIFFERENCE);
        ellipse(xConverti, yConverti, tailleCarre / 2);
        blendMode(BLEND);
      } else {
        blendMode(DIFFERENCE);
        square(xConverti, yConverti, precision * 5);
        blendMode(BLEND);
      }
    }
  }
}