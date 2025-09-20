function boxer() {
  let img1 = [
    `https://www.w3schools.com/w3images/woods.jpg`,
    `https://www.w3schools.com/w3images/bridge.jpg`,
  ].reverse();

  let box = document.querySelector(`.box`);
  let box1 = document.querySelector(`.box1`);
  let container = document.querySelector(`.container`);

  container.style.display = `flex`;
  container.style.flexWrap = `wrap`;
  container.style.gap = `25px`;
  container.style.margin = `30px`;

  let vernagir = [`TITLE HEADING`, `BLOG ENTRY`];
  let title = [
    `Title description, April 7, 2014`,
    `Title description, April 2, 2014`,
  ];
  let text = [
    `Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat...`,
    `Mauris neque quam, fermentum ut nisl vitae, convallis maximus nisl. Sed mattis nunc id lorem euismod placerat...`,
  ];

  for (let i = 0; i < 2; i++) {
    let div1 = document.createElement(`div`);
    box.prepend(div1);
    box.style.display = `flex`;
    box.style.flexDirection = `column`;
    box.style.gap = `25px`;

    div1.style.width = `100%`;
    div1.style.maxWidth = `900px`;
    div1.style.height = `auto`;
    div1.style.boxShadow = `6px 6px 10px 6px rgba(0,0,0,0.3)`;
    div1.style.margin = `10px`;

    let photo = document.createElement(`img`);
    div1.prepend(photo);
    photo.src = img1[i];
    photo.style.width = `100%`;
    photo.style.height = `auto`;

    let h3 = document.createElement(`h3`);
    photo.after(h3);
    h3.innerHTML = vernagir[i];
    h3.style.fontSize = `27px`;
    h3.style.fontFamily = `Courier`;
    h3.style.margin = `10px`;

    let h4 = document.createElement(`h4`);
    h3.after(h4);
    h4.innerHTML = title[i];
    h4.style.fontSize = `17px`;
    h4.style.fontFamily = `Courier`;
    h4.style.margin = `10px`;

    let p = document.createElement(`p`);
    h4.after(p);
    p.innerHTML = text[i];
    p.style.fontSize = `16px`;
    p.style.fontFamily = `Courier`;
    p.style.margin = `10px`;
  }

  // Боковая панель
  let div3 = document.createElement(`div`);
  box1.prepend(div3);
  box1.style.display = `flex`;
  box1.style.flexDirection = `column`;
  box1.style.gap = `25px`;
  box1.style.margin = `15px`;

  div3.style.width = `100%`;
  div3.style.maxWidth = `470px`;
  div3.style.height = `auto`;
  div3.style.boxShadow = `6px 6px 10px 6px rgba(0,0,0,0.3)`;

  let photo1 = document.createElement(`img`);
  div3.prepend(photo1);
  photo1.src = `https://www.w3schools.com/w3images/avatar_g.jpg`;
  photo1.style.width = `100%`;
  photo1.style.height = `auto`;

  let myName = document.createElement(`h3`);
  photo1.after(myName);
  myName.innerHTML = `My Name`;
  myName.style.fontSize = `20px`;
  myName.style.fontFamily = `Courier`;
  myName.style.margin = `10px`;

  let mybio = document.createElement(`p`);
  myName.after(mybio);
  mybio.innerHTML = `Just me, myself and I, exploring the universe...`;
  mybio.style.fontSize = `13px`;
  mybio.style.fontFamily = `Courier`;
  mybio.style.margin = `10px`;
}

boxer();
