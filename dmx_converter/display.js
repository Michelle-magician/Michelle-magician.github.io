const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

/* --------------------------------- Canvas --------------------------------- */
// Canvasのサイズをブラウザの画面サイズに合わせる関数
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
// ページ読み込み時と、画面サイズ変更（リサイズ）時に実行する
window.addEventListener("load", resizeCanvas);
window.addEventListener("resize", resizeCanvas);
