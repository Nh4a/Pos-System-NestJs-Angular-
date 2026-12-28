// 1-Minute Environmental Protection Story (1440 frames @ 24 fps)
var doc = fl.createDocument();
doc.width = 800;
doc.height = 400;
doc.frameRate = 24;
doc.backgroundColor = "#1E1E2E";

var lib = doc.library;
var tl = doc.getTimeline();
var totalFrames = 1440;

function drawLimb(x, y, a1, len1, a2, len2) {
  var midX = x + Math.sin(a1) * len1;
  var midY = y + Math.cos(a1) * len1;
  var endX = midX + Math.sin(a2) * len2;
  var endY = midY + Math.cos(a2) * len2;
  doc.addNewLine({ x: x, y: y }, { x: midX, y: midY });
  doc.addNewLine({ x: midX, y: midY }, { x: endX, y: endY });
}

function drawWalkerPose(phase) {
  var bob = -Math.abs(Math.cos(phase)) * 6;
  var hipX = 0;
  var hipY = bob;
  var neckX = hipX + 4;
  var neckY = hipY - 52;
  var headX = neckX + 2;
  var headY = neckY - 18;

  doc.setStrokeColor("#94E2D5");
  doc.setStrokeSize(5);
  var leg2A1 = Math.sin(phase + Math.PI) * 0.55;
  drawLimb(
    hipX,
    hipY,
    leg2A1,
    38,
    leg2A1 - (0.35 + 0.35 * Math.cos(phase + Math.PI)),
    38,
  );
  var arm2A1 = Math.sin(phase) * 0.45;
  drawLimb(neckX, neckY, arm2A1, 26, arm2A1 + 0.35, 24);

  doc.setStrokeColor("#FFFFFF");
  doc.setFillColor("#FFFFFF");
  doc.setStrokeSize(6);
  doc.addNewLine({ x: hipX, y: hipY }, { x: neckX, y: neckY });
  doc.addNewOval({
    left: headX - 13,
    top: headY - 13,
    right: headX + 13,
    bottom: headY + 13,
  });

  doc.setStrokeColor("#89B4FA");
  doc.setStrokeSize(5);
  var leg1A1 = Math.sin(phase) * 0.55;
  drawLimb(
    hipX,
    hipY,
    leg1A1,
    38,
    leg1A1 - (0.35 + 0.35 * Math.cos(phase)),
    38,
  );
  var arm1A1 = Math.sin(phase + Math.PI) * 0.45;
  drawLimb(neckX, neckY, arm1A1, 26, arm1A1 + 0.35, 24);
}

function drawSolidRect(l, t, r, b, color) {
  doc.setFillColor(color);
  doc.setStrokeColor(color);
  doc.setStrokeSize(1);
  doc.addNewRectangle({ left: l, top: t, right: r, bottom: b }, 0);
}

function addCaption(text) {
  doc.addNewText({ left: 40, top: 20, right: 760, bottom: 70 });
  doc.setTextString(text);
  doc.setElementTextAttr("face", "Arial");
  doc.setElementTextAttr("size", 26);
  doc.setElementTextAttr("fillColor", "#FFFFFF");
  doc.setElementTextAttr("alignment", "center");
}

function placeWalkCycle(x, y) {
  lib.addItemToDocument({ x: x, y: y }, "WalkCycle");
  if (doc.selection && doc.selection.length > 0) {
    doc.selection[0].loop = "loop";
  }
}

function selectLayerByName(name) {
  var idx = tl.findLayerIndex(name);
  if (idx && idx.length > 0) {
    tl.setSelectedLayers(idx[0]);
  }
}

// 1. Create Reusable Symbols
lib.addNewItem("graphic", "WalkCycle");
lib.editItem("WalkCycle");
var symTl = doc.getTimeline();
for (var i = 0; i < 8; i++) {
  var f = i * 2;
  if (f > 0) symTl.insertBlankKeyframe(f);
  symTl.currentFrame = f;
  drawWalkerPose((i / 8) * Math.PI * 2);
}
symTl.currentFrame = 14;
symTl.insertFrames(1);
doc.exitEditMode();

lib.addNewItem("graphic", "TreeSymbol");
lib.editItem("TreeSymbol");
drawSolidRect(-10, -80, 10, 0, "#7F5539");
doc.setFillColor("#40916C");
doc.setStrokeColor("#40916C");
doc.addNewOval({ left: -45, top: -145, right: 45, bottom: -65 });
doc.setFillColor("#52B788");
doc.setStrokeColor("#52B788");
doc.addNewOval({ left: -32, top: -165, right: 32, bottom: -95 });
doc.exitEditMode();

lib.addNewItem("graphic", "TrashSymbol");
lib.editItem("TrashSymbol");
drawSolidRect(-8, -20, 8, 0, "#90E0EF");
drawSolidRect(-4, -26, 4, -20, "#E63946");
doc.exitEditMode();

// 2. Set Up Main Timeline Layers (1440 frames each)
tl.layers[0].name = "Background";
tl.insertFrames(totalFrames - 1);

tl.addNewLayer("Props", "normal", true);
tl.insertFrames(totalFrames - 1);

tl.addNewLayer("Walker", "normal", true);
tl.insertFrames(totalFrames - 1);

tl.addNewLayer("Captions", "normal", true);
tl.insertFrames(totalFrames - 1);

// 3. Background Per Scene
selectLayerByName("Background");
var scenesBg = [
  { frame: 0, sky: "#3D405B", ground: "#6C757D" },
  { frame: 360, sky: "#457B9D", ground: "#6C757D" },
  { frame: 720, sky: "#4EA8DE", ground: "#74C69D" },
  { frame: 1080, sky: "#48CAE4", ground: "#52B788" },
];
for (var s = 0; s < scenesBg.length; s++) {
  var sb = scenesBg[s];
  if (sb.frame > 0) tl.insertBlankKeyframe(sb.frame);
  tl.currentFrame = sb.frame;
  drawSolidRect(0, 0, 800, 326, sb.sky);
  drawSolidRect(0, 326, 800, 400, sb.ground);
}

// 4. Captions Per Scene
selectLayerByName("Captions");
var captions = [
  { frame: 0, text: "1. Pollution and litter hurt our planet..." },
  { frame: 360, text: "2. Pick up trash and recycle!" },
  { frame: 720, text: "3. Plant trees for clean air!" },
  { frame: 1080, text: "4. Small actions create a greener Earth!" },
];
for (var c = 0; c < captions.length; c++) {
  if (captions[c].frame > 0) tl.insertBlankKeyframe(captions[c].frame);
  tl.currentFrame = captions[c].frame;
  addCaption(captions[c].text);
}

// 5. Props Layer
selectLayerByName("Props");
tl.currentFrame = 0;
lib.addItemToDocument({ x: 450, y: 318 }, "TrashSymbol");
lib.addItemToDocument({ x: 510, y: 320 }, "TrashSymbol");

tl.insertBlankKeyframe(360);
tl.currentFrame = 360;
drawSolidRect(580, 260, 640, 326, "#2D6A4F");
drawSolidRect(574, 250, 646, 262, "#40916C");
lib.addItemToDocument({ x: 400, y: 318 }, "TrashSymbol");

tl.insertBlankKeyframe(600);
tl.currentFrame = 600;
drawSolidRect(580, 260, 640, 326, "#2D6A4F");
drawSolidRect(574, 250, 646, 262, "#40916C");

tl.insertBlankKeyframe(720);
tl.currentFrame = 720;
lib.addItemToDocument({ x: 520, y: 326 }, "TreeSymbol");
doc.selectAll();
doc.scaleSelection(0.2, 0.2);

tl.insertKeyframe(1000);
tl.currentFrame = 1000;
doc.selectAll();
doc.scaleSelection(5, 5);
tl.setFrameProperty("tweenType", "motion", 720, 1000);

tl.insertBlankKeyframe(1080);
tl.currentFrame = 1080;
lib.addItemToDocument({ x: 520, y: 326 }, "TreeSymbol");
doc.setFillColor("#FFD166");
doc.setStrokeColor("#FFD166");
doc.addNewOval({ left: 660, top: 70, right: 740, bottom: 150 });

// 6. Walker Layer
selectLayerByName("Walker");
var walks = [
  { start: 0, end: 350, x1: -40, x2: 380 },
  { start: 360, end: 710, x1: 200, x2: 550 },
  { start: 720, end: 1070, x1: 120, x2: 450 },
  { start: 1080, end: 1439, x1: -40, x2: 840 },
];

for (var w = 0; w < walks.length; w++) {
  var wk = walks[w];
  if (wk.start > 0) tl.insertBlankKeyframe(wk.start);
  tl.currentFrame = wk.start;
  placeWalkCycle(wk.x1, 252);

  tl.insertKeyframe(wk.end);
  tl.currentFrame = wk.end;
  doc.selectAll();
  doc.moveSelectionBy({ x: wk.x2 - wk.x1, y: 0 });
  tl.setFrameProperty("tweenType", "motion", wk.start, wk.end);
}

tl.currentFrame = 0;
