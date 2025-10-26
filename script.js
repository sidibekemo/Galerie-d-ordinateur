function upDate(previewPic) {
    console.log("Événement survol déclenché");
    console.log("previewPic alt: " + previewPic.alt);
    console.log("previewPic src: " + previewPic.src);

    document.getElementById('image').innerHTML = previewPic.alt;
    document.getElementById('image').style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
    console.log("Événement souris quittée déclenché");

    document.getElementById('image').innerHTML = "Hover over an image below to display here";
    document.getElementById('image').style.backgroundImage = "url('')";
}
