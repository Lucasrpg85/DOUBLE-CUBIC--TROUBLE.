
"use strict";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

var mouseIsPressed = false;
var mouseX = 0;
var mouseY = 0;
var key = "";
var keyCode = 0;

const CENTER = "center";
const LEFT = "left";
const RIGHT = "right";
const TOP = "top";
const BOTTOM = "bottom";

let currentFill = "#000";
let strokeEnabled = false;
let currentTextSize = 12;
let currentTextAlign = CENTER;

function noStroke() {
  strokeEnabled = false;
}

function fill(...args) {
  if (args.length === 1) {
    currentFill = args[0];
  } else {
    currentFill = `rgba(${args[0]},${args[1]},${args[2]},${args.length > 3 ? args[3] / 255 : 1})`;
  }
}

function rect(x, y, w, h, radius) {
  ctx.fillStyle = currentFill;

  if (radius && ctx.roundRect) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();
  } else {
    ctx.fillRect(x, y, w, h);
  }
}

function background(color) {
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function clear() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function constrain(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function random(a, b) {
  if (Array.isArray(a)) {
    return a[Math.floor(Math.random() * a.length)];
  }
  if (b === undefined) {
    return Math.random() * a;
  }
  return Math.random() * (b - a) + a;
}

function int(value) {
  return Math.floor(value);
}

function abs(value) {
  return Math.abs(value);
}

function textSize(size) {
  currentTextSize = size;
}

function textAlign(align) {
  currentTextAlign = align;
}

function text(value, x, y) {
  ctx.fillStyle = currentFill;
  ctx.font = currentTextSize + "px Arial";
  ctx.textAlign = currentTextAlign;
  ctx.textBaseline = "alphabetic";
  ctx.fillText(value, x, y);
}

function updatePointer(event) {
  const r = canvas.getBoundingClientRect();
  mouseX = (event.clientX - r.left) * canvas.width / r.width;
  mouseY = (event.clientY - r.top) * canvas.height / r.height;
}

canvas.addEventListener("pointerdown", function(event) {
  mouseIsPressed = true;
  updatePointer(event);
  canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("pointermove", function(event) {
  updatePointer(event);
});

canvas.addEventListener("pointerup", function() {
  mouseIsPressed = false;
});

canvas.addEventListener("pointercancel", function() {
  mouseIsPressed = false;
});

window.addEventListener("keydown", function(event) {
  key = event.key;
  keyCode = event.keyCode;

  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(event.key)) {
    event.preventDefault();
  }

  if (typeof keyPressed === "function") {
    keyPressed();
  }
});

window.addEventListener("keyup", function(event) {
  key = event.key;
  keyCode = event.keyCode;

  if (typeof keyReleased === "function") {
    keyReleased();
  }
});

function gameFrame() {
  if (typeof loop === "function") {
    loop();
  }
  requestAnimationFrame(gameFrame);
}

requestAnimationFrame(gameFrame);
