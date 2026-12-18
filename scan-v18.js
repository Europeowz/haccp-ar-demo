import {demoCase} from "./case-data.js";
import {setupHaccpLink} from "./haccp-link.js?v=18";
// Exhibit labels and camera presets from the v15 equipment catalog.
const equipment = [
  {
    "name": "空瓶上料输送机",
    "description": "输送链板、驱动、导轨和进瓶挡轮的完整单机结构示意。",
    "target": "-0.0418m 0.2505m 0.0498m",
    "orbit": "28deg 68deg 2.4093m",
    "parts": [
      {
        "name": "输送机架与调平脚",
        "description": "独立卫生机架、横梁和可调脚支承整台空瓶输送机。"
      },
      {
        "name": "驱动电机与减速箱",
        "description": "电机、减速箱、联轴器与防护罩从侧面取出。"
      },
      {
        "name": "主动与从动滚筒",
        "description": "端部滚筒、轴和轴承座展示链板的驱动与回转关系。"
      },
      {
        "name": "链板输送面与承托床",
        "description": "链板条、耐磨承托和输送床组成可拆上层。"
      },
      {
        "name": "可调导轨与支座",
        "description": "两侧瓶体导轨、调节杆和锁紧块共同保持瓶流路径。"
      },
      {
        "name": "进瓶挡轮与光电检测",
        "description": "入口挡瓶轮、检测光电和安装支架演示空瓶进入位置。"
      }
    ]
  },
  {
    "name": "旋转冲洗机",
    "description": "夹瓶转盘、倒置瓶、环形喷洗歧管及独立驱动的结构示意。",
    "target": "0.0810m 0.3325m 0.0320m",
    "orbit": "28deg 68deg 2.7562m",
    "parts": [
      {
        "name": "冲洗机架与接液台",
        "description": "独立机架和接液台支承转盘；接液盘说明喷洗后的收集位置。"
      },
      {
        "name": "冲洗机驱动与中心轴",
        "description": "电机、减速箱、联轴器和中心驱动轴从底部侧向分离。"
      },
      {
        "name": "冲洗转盘与定位座",
        "description": "复用原产线冲洗转盘、瓶位和辐条。"
      },
      {
        "name": "夹瓶机构与倒置样瓶",
        "description": "夹爪、铰接轴和倒置瓶体展示夹持及冲洗姿态，属原理示意。"
      },
      {
        "name": "喷头与供液歧管",
        "description": "环形供液歧管、分支喷头、快装卡箍和进液阀展示喷洗路径。"
      },
      {
        "name": "防护罩与门联锁",
        "description": "透明防护罩和结构框架向前上方打开。"
      },
      {
        "name": "控制面板与排液组件",
        "description": "操作面板和接液排放支管作为辅助服务部件展示。"
      }
    ]
  },
  {
    "name": "旋转灌装机",
    "description": "原产线灌装转盘、阀组与供液系统的独立结构示意。",
    "target": "0.1008m 0.3902m 0.1048m",
    "orbit": "28deg 68deg 3.2320m",
    "parts": [
      {
        "name": "卫生机架与工作台",
        "description": "独立承重机架、调平脚和卫生工作台；拆分后保留为定位基准。"
      },
      {
        "name": "驱动电机与减速传动",
        "description": "电机、减速箱、联轴器及中心传动轴，为转盘提供驱动。"
      },
      {
        "name": "瓶托转盘与样瓶",
        "description": "复用原产线的旋转瓶托、定位槽和辐条，展示瓶体定位关系。"
      },
      {
        "name": "灌装阀组与升降机构",
        "description": "复用原产线20头灌装阀及连接管，向上展开观察阀组与瓶口对应。"
      },
      {
        "name": "分液腔与卫生供液管",
        "description": "分液碗、上盖、快装卡箍、供液支管和阀门组成供液层。"
      },
      {
        "name": "安全围护与检修面板",
        "description": "透明围护、框架、门联锁及机身面板从操作侧打开。"
      },
      {
        "name": "操作面板与状态灯",
        "description": "触控面板、按钮及灯塔的独立电控展示模块。"
      }
    ]
  },
  {
    "name": "旋转旋盖机",
    "description": "瓶托、旋盖头、传动与理盖落盖轨道组成的完整单机结构示意。",
    "target": "0.0136m 0.3622m 0.0433m",
    "orbit": "28deg 68deg 2.5774m",
    "parts": [
      {
        "name": "旋盖机架与工作台",
        "description": "独立机架、卫生台面及调平脚保持装配基准。"
      },
      {
        "name": "驱动与旋转传动",
        "description": "主电机、减速箱、中心轴及联轴器从侧下方展开。"
      },
      {
        "name": "瓶托转盘与定位机构",
        "description": "复用原旋盖转盘、瓶位和样瓶，展示封盖时瓶体定位。"
      },
      {
        "name": "旋盖头与升降组件",
        "description": "复用原产线旋盖头组，补充夹盖套筒及驱动带轮。"
      },
      {
        "name": "理盖盘与落盖轨道",
        "description": "理盖盘、落盖导槽与示意瓶盖展示瓶盖供给路径。"
      },
      {
        "name": "防护罩与控制面板",
        "description": "透明罩体、门联锁及触控控制板向操作侧分离。"
      }
    ]
  },
  {
    "name": "检测与贴标单机",
    "description": "检测相机、背光、标签供卷、剥离执行机构及剔除器的组合单机示意。",
    "target": "0.0643m 0.2984m 0.0253m",
    "orbit": "28deg 68deg 2.7635m",
    "parts": [
      {
        "name": "检测贴标机架",
        "description": "单机机架、卫生台面和调平脚支承检测与贴标模块。"
      },
      {
        "name": "输送与瓶体导向",
        "description": "输送链板、端部滚筒、导轨及样瓶展示检测贴标路径。"
      },
      {
        "name": "检测相机与镜头",
        "description": "相机、镜头调焦环、安装横梁和光电触发展开后可独立查看。"
      },
      {
        "name": "背光与成像支架",
        "description": "背光面板与支架展示相机对射成像关系。"
      },
      {
        "name": "标签供卷与收卷",
        "description": "供卷、回收卷、卷轴与导向滚轮组成标签供给模块。"
      },
      {
        "name": "剥离板与贴标压辊",
        "description": "标签带、剥离板、贴标辊与压紧轮组成贴标执行模块。"
      },
      {
        "name": "剔除器与控制单元",
        "description": "检测后的推杆、接料槽、隔离箱和触控面板展示剔除关系。"
      }
    ]
  },
  {
    "name": "成品下料输送机",
    "description": "滚筒、驱动、导轨、出口挡停和成品样瓶的完整下料单机。",
    "target": "0.0852m 0.3302m 0.0944m",
    "orbit": "28deg 68deg 2.4324m",
    "parts": [
      {
        "name": "下料输送机架",
        "description": "独立机架、调平脚、侧梁和承载框架。"
      },
      {
        "name": "驱动与同步传动",
        "description": "电机、减速箱、轴与示意同步带轮从侧面展开。"
      },
      {
        "name": "滚筒输送模块",
        "description": "成组滚筒、轴与轴承座作为整体上层拆出。"
      },
      {
        "name": "成品导向与防坠边",
        "description": "两侧导轨、调节夹具和出料导向板保持产品路线。"
      },
      {
        "name": "出口挡停与传感器",
        "description": "可升降挡停、气缸与出料检测光电展示下料控制位置。"
      },
      {
        "name": "示意成品与接料托盘",
        "description": "带标签成品瓶和接料托盘，用于说明成品输出姿态。"
      }
    ]
  }
];

// Bottle centre from LineCycle, glTF Y up. First sample at frame 1, step 2 at 30 fps. Units 10 micrometres.
const bottlePath = [
  [-65000, 16425, 0],
  [-63633, 16425, 0],
  [-62266, 16425, 0],
  [-60898, 16425, 0],
  [-59531, 16425, 0],
  [-58164, 16425, 0],
  [-56797, 16425, 0],
  [-55430, 16425, 0],
  [-54062, 16425, 0],
  [-52695, 16425, 0],
  [-51328, 16425, 0],
  [-49961, 16536, 0],
  [-48594, 16944, 0],
  [-47227, 17515, 0],
  [-45859, 18104, 0],
  [-44492, 18564, 0],
  [-43125, 18750, 0],
  [-43080, 18750, -849],
  [-42947, 18750, -1689],
  [-42727, 18905, -2511],
  [-42423, 19303, -3305],
  [-42036, 19793, -4062],
  [-41573, 20188, -4776],
  [-41038, 20372, -5437],
  [-40437, 20385, -6038],
  [-39776, 20345, -6573],
  [-39063, 20325, -7036],
  [-38305, 20325, -7423],
  [-37511, 20325, -7727],
  [-36689, 20325, -7947],
  [-35849, 20325, -8080],
  [-35000, 20325, -8125],
  [-34151, 20325, -8080],
  [-33311, 20325, -7947],
  [-32489, 20325, -7727],
  [-31695, 20325, -7423],
  [-30937, 20325, -7036],
  [-30224, 20345, -6573],
  [-29563, 20385, -6038],
  [-28962, 20372, -5437],
  [-28427, 20187, -4776],
  [-27964, 19793, -4062],
  [-27577, 19303, -3305],
  [-27273, 18905, -2511],
  [-27053, 18750, -1689],
  [-26920, 18750, -849],
  [-26875, 18750, 0],
  [-25156, 18750, 0],
  [-23438, 18750, 0],
  [-21719, 18750, 0],
  [-20000, 18750, 0],
  [-19975, 18750, 785],
  [-19901, 18750, 1567],
  [-19779, 18750, 2342],
  [-19607, 18750, 3109],
  [-19388, 18750, 3863],
  [-19122, 18750, 4602],
  [-18810, 18750, 5322],
  [-18454, 18750, 6022],
  [-18054, 18750, 6698],
  [-17613, 18750, 7347],
  [-17131, 18750, 7968],
  [-16612, 18750, 8557],
  [-16057, 18750, 9112],
  [-15468, 18750, 9631],
  [-14847, 18750, 10113],
  [-14198, 18750, 10554],
  [-13522, 18750, 10954],
  [-12822, 18750, 11310],
  [-12102, 18750, 11622],
  [-11363, 18750, 11888],
  [-10609, 18750, 12107],
  [-9842, 18750, 12279],
  [-9067, 18750, 12401],
  [-8285, 18750, 12475],
  [-7500, 18750, 12500],
  [-6715, 18750, 12475],
  [-5933, 18750, 12401],
  [-5158, 18750, 12279],
  [-4391, 18750, 12107],
  [-3637, 18750, 11888],
  [-2898, 18750, 11622],
  [-2178, 18750, 11310],
  [-1478, 18750, 10954],
  [-802, 18750, 10554],
  [-153, 18750, 10113],
  [468, 18750, 9631],
  [1057, 18750, 9112],
  [1612, 18750, 8557],
  [2131, 18750, 7968],
  [2613, 18750, 7347],
  [3054, 18750, 6698],
  [3454, 18750, 6022],
  [3810, 18750, 5322],
  [4122, 18750, 4602],
  [4388, 18750, 3863],
  [4607, 18750, 3109],
  [4779, 18750, 2342],
  [4901, 18750, 1567],
  [4975, 18750, 785],
  [5000, 18750, 0],
  [6500, 18750, 0],
  [8000, 18750, 0],
  [8074, 18750, -939],
  [8294, 18750, -1854],
  [8654, 18750, -2724],
  [9146, 18750, -3527],
  [9757, 18750, -4243],
  [10473, 18750, -4854],
  [11276, 18750, -5346],
  [12146, 18750, -5706],
  [13061, 18750, -5926],
  [14000, 18750, -6000],
  [14939, 18750, -5926],
  [15854, 18750, -5706],
  [16724, 18750, -5346],
  [17527, 18750, -4854],
  [18243, 18750, -4243],
  [18854, 18750, -3527],
  [19346, 18750, -2724],
  [19706, 18750, -1854],
  [19926, 18750, -939],
  [20000, 18750, 0],
  [21800, 18142, 0],
  [23600, 17018, 0],
  [25400, 16425, 0],
  [27200, 16425, 0],
  [29000, 16425, 0],
  [30800, 16425, 0],
  [32600, 16425, 0],
  [34400, 16425, 0],
  [36200, 16425, 0],
  [38000, 16425, 0],
  [39800, 16425, 0],
  [41600, 16425, 0],
  [43400, 16425, 0],
  [45200, 16425, 0],
  [47000, 16425, 0],
  [48800, 16425, 0],
  [50600, 16425, 0],
  [52400, 16425, 0],
  [54200, 16425, 0],
  [56000, 16425, 0],
  [57800, 16425, 0],
  [59600, 16425, 0],
  [61400, 16425, 0],
  [63200, 16425, 0],
  [65000, 16425, 0],
  [21667, 16425, 0],
  [-21667, 16425, 0],
  [-65000, 16425, 0]
];


const retries = new Map();
function modelURL(name) {
  const path = modelPath(name);
  return retries.has(path) ? path + "?retry=" + retries.get(path) : path;
}
function modelPath(name) {
  if (window.scanFast) {
    if (name === "machine.glb") return "assets/line-v17.glb";
    if (name === "factory-mobile.glb") return "assets/shop-v17.glb";
    return "assets/equipment/" + name.replace(".glb", "-v17.glb");
  }
  if (name === "machine.glb") return "assets/line-v16.glb";
  if (name === "factory-mobile.glb") return "assets/shop-v16.glb";
  return "assets/equipment/" + name;
}
const $ = id => document.getElementById(id);
const viewer = document.querySelector("model-viewer");
let fraction = 1;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad = n => String(n).padStart(2, "0");
let machine, scene, loaded = false, loadFailed = false;
const stations = [
  null,
  ["空瓶上料输送机", "空瓶随输送带进入冲洗工位。", "-0.57m 0.17m 0m"],
  ["旋转冲洗机", "空瓶倒转，瓶口朝下冲洗，再翻正送往灌装。", "-0.35m 0.208m 0m"],
  ["旋转灌装机", "瓶口与灌装头同步转动，透过瓶身可以看到液位上升。", "-0.075m 0.214m 0.067m"],
  ["旋转旋盖机", "瓶盖送至瓶口，旋盖机构完成封盖。", "0.14m 0.21m 0m"],
  ["检测与贴标单机", "瓶体经过检测位置和贴标机构。", "0.34m 0.20m -0.02m"],
  ["成品下料输送机", "封装后的瓶装产品送往转运区。", "0.63m 0.18m 0m"],
];
// Visual tour of the demonstration machine. It never edits the plan, step or CCP decision.
const stops = [
  ["进瓶", 14, 0, "空瓶进入输送带", "10deg 73deg 0.37m"],
  ["冲洗", 62, 32, "翻瓶冲洗，再翻正", "217deg 72deg 0.248m"],
  ["灌装", 150, 97, "对准瓶口，液位升高", "6deg 79deg 0.245m"],
  ["旋盖", 228, 202, "瓶盖落下，旋紧瓶口", "209deg 74deg 0.236m"],
  ["瓶检贴标", 276, 245, "经过瓶检，再贴标签", "-8deg 71deg 0.31m"],
  ["出瓶", 286, 278, "成品送出", "14deg 72deg 0.35m"],
];
const focusOrbits = ["", "19deg 68deg 0.86m", "-16deg 70deg 0.83m",
  "12deg 76deg 0.84m", "-22deg 68deg 0.74m", "15deg 63deg 0.86m", "22deg 69deg 0.84m"];
let tick, lastStop = -1;
function setGuards(transparent) {
  for (const mat of viewer.model?.materials || []) {
    if (!mat.name.startsWith("Guard | ")) continue;
    const pbr = mat.pbrMetallicRoughness;
    const [r, g, b] = pbr.baseColorFactor;
    mat.setAlphaMode(transparent ? "BLEND" : "OPAQUE");
    pbr.setBaseColorFactor([r, g, b, transparent ? 0.035 : 1]);
  }
}
function centerBottle(frame) {
  const t = Math.min(291, Math.max(4, frame));
  const i = Math.floor(t / 2);
  const coord = bottlePath[i].map((x, j) => (x + (bottlePath[i + 1][j] - x) * (t / 2 - i)) / 100000);
  const step = stops.reduce((j, s, k) => t >= s[2] ? k : j, 0);
  viewer.cameraTarget = coord.map(value => value.toFixed(5) + "m").join(" ");
  if (lastStop !== step) {
    lastStop = step; machine = step + 1; explain(machine);
    viewer.cameraOrbit = stops[step][4];
    $("bottle-status").querySelector("span").textContent = pad(step + 1) + "　" + stops[step][3];
    [...$("stops").children].forEach((el, j) => el.setAttribute("aria-pressed", String(step === j)));
  }
  viewer.jumpCameraToGoal();
  $("scrub").value = t;
  $("scrub").setAttribute("aria-valuetext", stops[step][0] + " " + Math.round(t / 291 * 100) + "%");
}
function setBottleTime(frame) {
  // The glTF mixer scales absolute seeks as well as playback. Seek at unit speed.
  viewer.timeScale = 1;
  viewer.currentTime = (frame + 1) / 30;
  viewer.timeScale = .45;
}
function seek(frame) {
  if (!loaded || scene !== "follow") return;
  viewer.pause();
  setBottleTime(frame);
  lastStop = -1;
  centerBottle(frame);
  renderModes();
}
function followFrame() {
  if (!loaded || scene !== "follow" || viewer.paused || loadFailed) return;
  let frame = viewer.currentTime * 30 - 1;
  if (frame > 291 || frame < 0) {
    frame = 4;
    setBottleTime(frame);
  }
  centerBottle(frame);
  tick = requestAnimationFrame(followFrame);
}
function followBottle() {
  $("stops").replaceChildren(...stops.map(([name, frame]) => button(name, () => seek(frame))));
  $("scrub").oninput = e => seek(Number(e.target.value));
  $("follow").hidden = $("bottle-status").hidden = false;
  setGuards(true);
  lastStop = -1;
  const frame = stops[machine - 1][1];
  setBottleTime(frame);
  centerBottle(frame);
  if (reduced || chain.isOpen()) viewer.pause();
  else {
    viewer.play();
    tick = requestAnimationFrame(followFrame);
  }
}

function node(tag, text, name) {
  const el = document.createElement(tag);
  el.textContent = text;
  if (name) el.className = name;
  return el;
}
function button(text, callback, active) {
  const btn = node("button", text);
  btn.type = "button";
  btn.onclick = callback;
  if (active !== undefined) btn.setAttribute("aria-pressed", String(active));
  return btn;
}
// Project the same process IDs as the control chain onto the existing animated GLB.
// Slot markers are in model space. The labels stay legible when the camera moves.
const ccpLayer = $("ccp-layer");
const ccpToggle = $("ccp-toggle");
const svgNS = "http://www.w3.org/2000/svg";
const wires = document.createElementNS(svgNS, "svg");
wires.setAttribute("aria-hidden", "true");
ccpLayer.append(wires);
let labelsOn = true;
let labelFrame = 0;
const shortNames = ["上料", "冲洗", "灌装", "旋盖", "瓶检", "下料"];
const labels = demoCase.processes.map(process => {
  const id = Number(process.number);
  const anchor = node("span", "", "ccp-anchor");
  anchor.slot = "hotspot-ccp-" + process.id;
  anchor.dataset.position = stations[id][2];
  anchor.dataset.normal = "0 1 0";
  anchor.setAttribute("aria-hidden", "true");
  viewer.append(anchor);
  const wire = document.createElementNS(svgNS, "g");
  const path = document.createElementNS(svgNS, "polyline");
  const dot = document.createElementNS(svgNS, "circle");
  dot.setAttribute("r", "4");
  wire.append(path, dot);
  wires.append(wire);
  const mark = button("", () => {
    if (scene === "follow") {
      cancelAnimationFrame(tick);
      viewer.pause();
      renderModes();
    }
    machine = id;
    explain(id);
    chain.open();
  });
  mark.className = "ccp-mark";
  mark.dataset.process = process.id;
  mark.setAttribute("aria-haspopup", "dialog");
  const status = process.ccpStatus || "待确认";
  mark.setAttribute("aria-label", process.number + " " + process.name + "，CCP 判定：" + status + "，查看判定依据");
  const title = node("strong", "");
  title.append(node("b", process.number), node("span", shortNames[id-1]));
  mark.append(title, node("small", status === "待企业判定" ? "CCP 待判定" : "CCP · " + status));
  ccpLayer.append(mark);
  return {id, anchor, mark, wire, path, dot};
});
function requestLabels() {
  if (labelFrame || ccpLayer.hidden) return;
  labelFrame = requestAnimationFrame(drawLabels);
}
function refreshLabels() {
  ccpLayer.hidden = !loaded || !labelsOn || loadFailed;
  ccpLayer.dataset.view = scene;
  ccpLayer.classList.toggle("single", scene === "parts" || scene === "follow");
  for (const {id, mark, wire} of labels) {
    const detail = scene !== "line" && scene !== "shop";
    mark.hidden = detail && id !== machine;
    wire.style.display = "none";
  }
  requestLabels();
}
function drawLabels() {
  labelFrame = 0;
  if (ccpLayer.hidden || scene === "parts" || scene === "follow") return;
  const w = ccpLayer.clientWidth, h = ccpLayer.clientHeight;
  if (!w || !h) return;
  const gap = 6;
  const width = Math.max(1, Math.min(w < 530 ? 88 : 104, Math.floor((w - 4 * gap) / 3)));
  const height = h < 235 ? 38 : 44;
  const margin = h < 240 ? 5 : Math.min(16, Math.round(h * .036));
  ccpLayer.style.setProperty("--tag-width", width + "px");
  ccpLayer.style.setProperty("--tag-height", height + "px");
  const visible = [];
  for (const item of labels) {
    const {id, anchor, mark, wire} = item;
    if (scene === "focus" && id !== machine) continue;
    const p = viewer.queryHotspot(anchor.slot)?.canvasPosition;
    const inside = !!p && p.z >= -1 && p.z <= 1 && p.x >= 0 && p.x <= w && p.y >= 0 && p.y <= h;
    mark.hidden = !inside;
    wire.style.display = inside ? "" : "none";
    if (inside) visible.push({...item, x:p.x, y:p.y});
  }
  if (!visible.length) return;
  // From the end of the line, use the left and right edges to avoid crossing leads.
  const spread = key => Math.max(...visible.map(p => p[key])) - Math.min(...visible.map(p => p[key]));
  const side = scene !== "focus" && h >= 3 * height + 4 * gap && spread("x") < Math.max(1.1 * width, spread("y") * .92);
  const axis = side ? "y" : "x";
  const extent = side ? h : w;
  const size = side ? height : width;
  for (const tier of [0, 1]) {
    const row = visible.filter(p => scene === "focus" ? tier === 0 : (p.id - 1) % 2 === tier);
    row.sort((a, b) => a[axis] - b[axis]);
    if (!row.length) continue;
    const centers = row.map(p => scene === "focus" ? (p.x < w / 2 ? w * .78 : w * .22) : p[axis]);
    // Align the labels with their anchors, sharing horizontal or vertical overflow equally.
    const mid = centers.reduce((a,b)=>a+b) / row.length;
    let next = gap;
    const positions = centers.map((center, i) => {
      const at = Math.min(extent - (row.length - i) * (size + gap), Math.max(next, center - size / 2));
      next = at + size + gap;
      return at;
    });
    const shift = Math.max(gap - positions[0], Math.min(extent - gap - size - positions[positions.length-1],
      mid - positions.reduce((a,b)=>a+b) / row.length - size / 2));
    row.forEach(({x,y,mark,dot,path}, i) => {
      const at = Math.round(positions[i] + shift);
      const left = side ? (tier ? w - margin - width : margin) : at;
      const top = side ? at : (tier ? h - margin - height : margin);
      mark.style.transform = "translate(" + left + "px," + top + "px)";
      const startX = left + (side ? (tier ? 0 : width) : width / 2);
      const startY = top + (side ? height / 2 : (tier ? 0 : height));
      const dx = side ? (x - startX) * .36 : 0;
      const dy = side ? 0 : (y - startY) * .36;
      path.setAttribute("points", [startX, startY, startX + dx, startY + dy, x, y].join(" "));
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
    });
  }
}
ccpToggle.onclick = () => {
  labelsOn = !labelsOn;
  ccpToggle.setAttribute("aria-pressed", String(labelsOn));
  ccpToggle.setAttribute("aria-label", labelsOn ? "隐藏 CCP 标注" : "显示 CCP 标注");
  refreshLabels();
};
viewer.addEventListener("camera-change", requestLabels);
// model-viewer can finish reframing without emitting a second camera-change.
new ResizeObserver(() => {
  requestLabels();
  requestAnimationFrame(() => requestAnimationFrame(requestLabels));
}).observe($("stage"));


function renderModes() {
  const box = $("modes");
  box.replaceChildren();
  if (!machine) return;
  box.append(button("看车间", () => show(machine, "shop"), scene === "shop"),button("看整线", () => show(machine, "line"), scene === "line"),
    button("看工位", () => show(machine, "focus"), scene === "focus"),
    button("跟瓶走", () => show(machine, "follow"), scene === "follow"),
    button("设备拆解", () => show(machine, "parts"), scene === "parts"));
  if (scene === "parts") {
    const range = node("input", "");
    range.type = "range";
    range.min = 0;
    range.max = 100;
    range.value = fraction * 100;
    range.setAttribute("aria-label", "设备拆解程度");
    range.oninput = () => {
      fraction = Number(range.value) / 100;
      viewer.currentTime = Math.max(0, viewer.duration - 0.001) * fraction;
      flip.textContent = fraction > 0.5 ? "合拢" : "展开";
    };
    const flip = button(fraction > 0.5 ? "合拢" : "展开", () => {
      range.value = fraction > 0.5 ? 0 : 100;
      range.oninput();
    });
    flip.disabled = range.disabled = !loaded;
    box.append(flip, range);
    return;
  }
  const play = button(viewer.paused ? "播放" : "暂停", () => {
    if (viewer.paused) {
      viewer.play();
      if (scene === "follow") tick = requestAnimationFrame(followFrame);
    } else {
      viewer.pause();
      cancelAnimationFrame(tick);
    }
    play.textContent = viewer.paused ? "播放" : "暂停";
  });
  play.disabled = !loaded;
  box.append(play);
}

function overviewAngle() {
  const box = $("stage").getBoundingClientRect();
  const ratio = Math.max(1,box.width / box.height);
  if (scene === "shop") return "22deg 58deg " + Math.max(3.51,4.64/ratio) + "m";
  if (box.width < 680 && ratio < 1.65) {
    viewer.cameraTarget = ".090m .125m 0m";
    return "34deg 58deg " + Math.max(2.7,3.97/ratio) + "m";
  }
  viewer.cameraTarget = ".051m .146m -.008m";
  return "19deg 67deg " + Math.max(1.78,4.09/ratio+.08) + "m";
}
new ResizeObserver(()=>{
  if(loaded && (scene==="line" || scene==="shop"))viewer.cameraOrbit=overviewAngle();
}).observe($("stage"));
function fit() {
  cancelAnimationFrame(tick);
  if (scene === "follow") {
    followBottle();
    renderModes();
    return;
  }
  const parts = scene === "parts";
  const equipmentView = equipment[machine - 1];
  if(scene !== "line") viewer.cameraTarget = parts ? equipmentView.target : scene === "shop" ? "-.03m .085m -.146m" : stations[machine][2];
  viewer.cameraOrbit = parts ? equipmentView.orbit : scene === "shop" || scene === "line" ? overviewAngle() : focusOrbits[machine];
  if (parts) {
    viewer.pause();
    viewer.currentTime = Math.max(0, viewer.duration - 0.001) * fraction;
  } else if (!reduced) viewer.play();
  renderModes();
}

function show(id, mode) {
  cancelAnimationFrame(tick);
  if (scene === "follow" && loaded) {
    setGuards(false);
    viewer.timeScale = 1;
  }
  $("follow").hidden = $("bottle-status").hidden = true;
  machine = id; explain(id);
  scene = mode;
  fraction = 1;
  $("jump").hidden = mode === "follow";
  $("parts").replaceChildren();
  if (!id) return;
  const parts = mode === "parts";

  viewer.hidden = false;
  $("label").textContent = parts ? "设备拆解示意" : mode === "line" ? "饮料灌装线示范模型" : stations[id][0];
  $("hint").textContent = "拖动旋转 · 双指缩放";
  $("intro").textContent = "示范工位　" + stations[id][1];
  if (mode === "follow") {
    $("label").textContent = "跟着橙环瓶看六个工位";
    $("hint").textContent = "示范线 · 可拖动进度";
    $("intro").textContent = "橙色双环标记同一只瓶子。点工位可定格，点播放继续。";
  }
  if (parts) {
    const spec = equipment[id - 1];
    $("intro").textContent = spec.name + " · " + spec.description;
    const desc = node("p", spec.parts[0].description);
    const buttons = node("div", "", "part-buttons");
    spec.parts.forEach(({ name, description }, index) => buttons.append(button(name, () => {
      desc.textContent = description;
      [...buttons.children].forEach((b, i) => b.setAttribute("aria-pressed", String(index === i)));
    }, !index)));
    $("parts").append(buttons, desc);
  } else if (mode === "line" || mode === "shop") {
    $("label").textContent = mode === "line" ? (innerWidth < 676 ? "一瓶水，要过几道关？" : "从空瓶到装箱") : "示范车间全景";
    $("intro").textContent = mode === "line" ? "点模型标注看 CCP 判定依据，点「跟瓶走」看瓶子经过六个工位。" : "前排是灌装设备，后排是水处理、清洗和监控区域。";
    $("station").textContent = mode === "line" ? "01 — 06　饮用水灌装线" : "水处理　/　灌装　/　装箱";
    $("ask").textContent = "这一批出了问题，能追到哪一步？";
    $("answer").textContent = "点一个工位，看看该查哪份记录。";
    [...$("jump").children].forEach(b=>b.setAttribute("aria-pressed","false"));
  }
  const source = modelURL(parts ? "equipment-p0" + id + ".glb" : mode === "shop" ? "factory-mobile.glb" : "machine.glb");
  $("retry").hidden = true;
  if (loadFailed || viewer.getAttribute("src") !== source) {
    loadFailed = false;
    $("loading").textContent = "模型加载中…";
    $("poster").src = mode === "shop" ? "assets/shop-v17.webp" : "assets/line-v17.webp";
    $("poster").hidden = parts;
    loaded = false;
    $("loading").hidden = false;
    viewer.setAttribute("src", source);
  } else if (loaded) fit();
  refreshLabels();
  renderModes();
}
viewer.addEventListener("load", async event => {
  if (!viewer.loaded || (event.detail?.url && new URL(event.detail.url, location.href).href !== new URL(viewer.getAttribute("src"), location.href).href)) return;
  const source = viewer.getAttribute("src");
  const clips = viewer.availableAnimations || [];
  if (clips.length) viewer.animationName = clips.includes("LineCycle") ? "LineCycle" : clips[0];
  await viewer.updateComplete;
  if (viewer.getAttribute("src") !== source) return;
  loaded = true;
  loadFailed = false;
  $("poster").hidden = $("retry").hidden = true;
  $("loading").hidden = true;
  if (machine) fit();
  refreshLabels();
});
function modelError(){
  cancelAnimationFrame(tick);
  loaded = false;
  loadFailed = true;
  refreshLabels();
  $("poster").hidden = false;
  $("retry").hidden = $("loading").hidden = false;
  $("loading").textContent = "3D 暂时不可用，可先查看控制链";
  renderModes();
}
$("retry").onclick = () => {
  if (!customElements.get("model-viewer")) { location.reload(); return; }
  // The viewer can cache a rejected load. Retry only this URL with a fresh key.
  const path = viewer.getAttribute("src")?.split("?")[0];
  if (path) retries.set(path, (retries.get(path) || 0) + 1);
  viewer.removeAttribute("src");
  requestAnimationFrame(() => show(machine, scene));
};
// A failed compressed asset should not lock older devices out of the exhibit.
viewer.addEventListener("error", event => {
  if (window.scanFast && event.detail?.type === "loadfailure" && machine) {
    window.scanFast = false;
    show(machine, scene);
    return;
  }
  modelError();
});
viewer.addEventListener("progress",event=>{
  if (!loaded && !loadFailed && event.detail?.totalProgress) {
    $("loading").textContent = "正在加载 3D 模型　" + Math.round(100*event.detail.totalProgress) + "%";
  }
});
const chapters=[
  ["空瓶上料","进线的瓶子，来自哪批包材？","看包装批次和验收记录。"],
  ["翻瓶冲洗","冲洗中断，哪些瓶子受影响？","看冲洗记录和中断时段。"],
  ["旋转灌装","这一瓶水，灌装时谁检查过？","看当班检查记录和对应批次。"],
  ["供盖旋盖","如果瓶盖没拧紧，怎么处理？","看密封检查和异常品处置记录。"],
  ["瓶检与贴标","瓶身标签，和这一批对得上吗？","看检测记录和换标核对记录。"],
  ["成品下料","这一批，放行依据找得到吗？","看批次记录、异常处理和复核结果。"]
];
function explain(id) {
 const next = "p" + pad(id);
 chain.setProcess(next);
 if(scene==="follow")refreshLabels();
 $("analysis").href = "analysis.html?case=water&view=result&process=" + next + "&rev=18";
 const [name,ask,answer]=chapters[id-1];
 $("station").textContent=pad(id)+"　"+name;
 $("ask").textContent=ask;
 $("answer").textContent=answer;
 [...$("jump").children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===id-1)));
}

// Reuse the site's control chain. Freeze the moving target while a visitor is reading.
const chain = setupHaccpLink({
  mount: $("control"), decisionFirst: true,
  onProcess(value) {
    const id = Number(value.slice(1));
    if (scene === "follow" && loaded) seek(stops[id - 1][1]);
    else show(id, scene === "parts" ? "parts" : "focus");
  }
});
$("control").addEventListener("click", () => {
  if (scene === "follow" && loaded) {
    cancelAnimationFrame(tick);
    viewer.pause();
    renderModes();
  }
}, true);
chapters.forEach(([name],i)=>$("jump").append(button(pad(i+1)+" "+name,()=>{
  if(scene==="follow" && loaded)seek(stops[i][1]);else show(i+1,scene==="parts"?"parts":"focus");
})));
$("big").onclick=async()=>{try{
 if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()
}catch{}};
if(!document.fullscreenEnabled)$("big").hidden=true;
document.addEventListener("fullscreenchange",()=>{$("big").textContent=document.fullscreenElement?"退出全屏":"全屏展示"});
document.addEventListener("keydown",e=>{
 if(chain.isOpen() || e.target.matches("input,button,a"))return;
 if(e.code==='Space'){e.preventDefault();if(scene!=='parts')$("modes").lastElementChild.click()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft')$("jump").children[(machine-1+(e.key==='ArrowRight'?1:5))%6].click();
});
if (!document.documentElement.classList.contains("unknown")) {
  show(3,"line");
  async function startViewer() {
    if (window.scanFast) {
      if (await window.scanDecoder) {
        window.ModelViewerElement = { ...(window.ModelViewerElement || {}),
          meshoptDecoderLocation: new URL("vendor/meshopt/meshopt_decoder.js", location.href).href };
      } else {
        window.scanFast = false;
        show(machine, scene);
      }
    }
    await import("./vendor/model-viewer-4.3.1.min.js");
  }
  startViewer().catch(modelError);
}
