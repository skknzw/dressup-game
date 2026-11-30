
// =========================
// 衣装・背景データ
// =========================

const items = [
  // 前髪
  {
    id: "hair001",
    name: "みつあみ",
    category: "hair",
    image: "images/hair001.png",
    thumbnail: "images/thumbnails/hair001.jpg",
    color: "#eddbb6"
  },
  {
    id: "hair002",
    name: "ツインテール",
    category: "hair",
    image: "images/hair002.png",
    thumbnail: "images/thumbnails/hair002.jpg",
    color: "#e3edff"
  },
  {
    id: "hair003",
    name: "セミロング・前",
    category: "hair",
    image: "images/hair003.png",
    thumbnail: "images/thumbnails/hair003.jpg",
    color: "#ecb7db"
  },
  {
    id: "hair004",
    name: "ボブ・前",
    category: "hair",
    image: "images/hair004.png",
    thumbnail: "images/thumbnails/hair004.jpg",
    color: "#1f5289"
  },
  {
    id: "hair005",
    name: "ロング・前",
    category: "hair",
    image: "images/hair005.png",
    thumbnail: "images/thumbnails/hair005.jpg",
    color: "#997c77"
  },

  // 後ろ髪
  {
    id: "back003",
    name: "セミロング・後",
    category: "backhair",
    originalFor: "hair003",
    originalImage: "images/back003_original.png",
    grayImage: "images/back003_gray.png",
    image: "images/back003_original.png",
    thumbnail: "images/thumbnails/back003_original.jpg"
  },
  {
    id: "back004",
    name: "ボブ・後",
    category: "backhair",
    originalFor: "hair004",
    originalImage: "images/back004_original.png",
    grayImage: "images/back004_gray.png",
    image: "images/back004_original.png",
    thumbnail: "images/thumbnails/back004_original.jpg"
  },
  {
    id: "back005",
    name: "ロング・後",
    category: "backhair",
    originalFor: "hair005",
    originalImage: "images/back005_original.png",
    grayImage: "images/back005_gray.png",
    image: "images/back005_original.png",
    thumbnail: "images/thumbnails/back005_original.jpg"
  },

  // トップス
  {
    id: "top001",
    name: "シャツ",
    category: "top",
    image: "images/top001.png",
    thumbnail: "images/thumbnails/top001.jpg"
  },
  {
    id: "top002",
    name: "ゴシックトップス",
    category: "top",
    image: "images/top002.png",
    thumbnail: "images/thumbnails/top002.jpg"
  },

  // ボトムス
  {
    id: "bottom001",
    name: "ストライプスカート",
    category: "bottom",
    image: "images/bottom001.png",
    thumbnail: "images/thumbnails/bottom001.jpg"
  },
  {
    id: "bottom002",
    name: "マーメイドスカート",
    category: "bottom",
    image: "images/bottom002.png",
    thumbnail: "images/thumbnails/bottom002.jpg",
    hideBase: ["legs"]
  },
  {
    id: "bottom003",
    name: "ゴシックスカート",
    category: "bottom",
    image: "images/bottom003.png",
    thumbnail: "images/thumbnails/bottom003.jpg"
  },

  // ワンピース
  {
    id: "onepiece001",
    name: "ワンピース",
    category: "onepiece",
    image: "images/onepiece001.png",
    thumbnail: "images/thumbnails/onepiece001.jpg"
  },

  // アウター
  {
    id: "outer001",
    name: "アウター",
    category: "outer",
    image: "images/outer001.png",
    thumbnail: "images/thumbnails/outer001.jpg"
  },

  // 靴
  {
    id: "shoes001",
    name: "シューズ",
    category: "shoes",
    image: "images/shoes001.png",
    thumbnail: "images/thumbnails/shoes001.jpg"
  },
  {
    id: "shoes002",
    name: "シューズ2",
    category: "shoes",
    image: "images/shoes002.png",
    thumbnail: "images/thumbnails/shoes002.jpg"
  },

  // アクセサリー
  {
    id: "accessory001",
    name: "リボン",
    category: "accessory",
    image: "images/accessory001.png",
    thumbnail: "images/thumbnails/accessory001.jpg"
  },
  {
    id: "accessory002",
    name: "ティアラ",
    category: "accessory",
    image: "images/accessory002.png",
    thumbnail: "images/thumbnails/accessory002.jpg"
  },

  // 背景
  {
    id: "room001",
    name: "庭",
    category: "background",
    image: "images/backgrounds/room001.jpg",
    thumbnail: "images/thumbnails/room001.jpg"
  },
  {
    id: "room002",
    name: "夜空",
    category: "background",
    image: "images/backgrounds/room002.jpg",
    thumbnail: "images/thumbnails/room002.jpg"
  },
  {
    id: "room003",
    name: "遊園地",
    category: "background",
    image: "images/backgrounds/room003.jpg",
    thumbnail: "images/thumbnails/room003.jpg"
  }
];


// =========================
// 最初から持っているアイテム
// =========================

const starterItems = [
  "hair001",
  "hair002",
  "hair003",
  "hair004",
  "hair005",
  "back003",
  "back004",
  "back005",
  "top001",
  "top002",
  "bottom001",
  "bottom002",
  "bottom003",
  "onepiece001",
  "outer001",
  "shoes001",
  "shoes002",
  "accessory001",
  "accessory002",
  "room001",
  "room002",
  "room003"
];


// =========================
// 所持アイテムの保存・読み込み
// =========================

let savedItems = [];

try {
  savedItems = JSON.parse(
    localStorage.getItem("ownedItems") || "[]"
  );

  if (!Array.isArray(savedItems)) {
    savedItems = [];
  }
} catch {
  savedItems = [];
}

let ownedItems = [...new Set([
  ...starterItems,
  ...savedItems
])];

function saveItems() {
  localStorage.setItem(
    "ownedItems",
    JSON.stringify(ownedItems)
  );
}

saveItems();


// =========================
// ベース画像
// =========================

const baseParts = {
  body: document.getElementById("base-body"),
  arms: document.getElementById("base-arms"),
  legs: document.getElementById("base-legs")
};


// =========================
// 背景レイヤー
// =========================

const backgroundLayer =
  document.getElementById("background");


// =========================
// 衣装レイヤー
// =========================

const layers = {
  shoes: document.getElementById("shoes"),
  bottom: document.getElementById("bottom"),
  top: document.getElementById("top"),
  onepiece: document.getElementById("onepiece"),
  outer: document.getElementById("outer"),
  backhair: document.getElementById("backhair"),
  hair: document.getElementById("hair"),
  accessory: document.getElementById("accessory")
};


// =========================
// レイヤーの前後関係
// =========================

// 背景 → 後ろ髪 → 素体 → 衣装 → 前髪 → アクセサリー
function setLayerOrder() {
  if (backgroundLayer) {
    backgroundLayer.style.zIndex = "0";
  }

  if (layers.backhair) {
    layers.backhair.style.zIndex = "1";
  }

  if (baseParts.body) {
    baseParts.body.style.zIndex = "2";
  }

  if (baseParts.arms) {
    baseParts.arms.style.zIndex = "3";
  }

  if (baseParts.legs) {
    baseParts.legs.style.zIndex = "3";
  }

  if (layers.shoes) {
    layers.shoes.style.zIndex = "4";
  }

  if (layers.bottom) {
    layers.bottom.style.zIndex = "6";
  }

  if (layers.top) {
    layers.top.style.zIndex = "7";
  }

  if (layers.onepiece) {
    layers.onepiece.style.zIndex = "8";
  }

  if (layers.outer) {
    layers.outer.style.zIndex = "9";
  }

  if (layers.hair) {
    layers.hair.style.zIndex = "11";
  }

  if (layers.accessory) {
    layers.accessory.style.zIndex = "12";
  }
}


// =========================
// クローゼット関連
// =========================

const itemsArea = document.getElementById("items");
const countText = document.getElementById("collection-count");

const categoryButtons =
  document.querySelectorAll("#categories button");

const resetButton =
  document.getElementById("reset-button");

let currentCategory = "all";


// =========================
// トップス・ボトムスの前後関係
// =========================

let topBottomFront = "top";

function updateTopBottomOrder() {
  if (topBottomFront === "top") {
    layers.top.style.zIndex = "7";
    layers.bottom.style.zIndex = "6";
  } else {
    layers.top.style.zIndex = "6";
    layers.bottom.style.zIndex = "7";
  }
}


// =========================
// 現在着ているアイテム
// =========================

const equippedItems = {
  shoes: null,
  bottom: null,
  top: null,
  onepiece: null,
  outer: null,
  backhair: null,
  hair: null,
  accessory: null
};

let equippedBackground = null;


// =========================
// 画像読み込み
// =========================

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();

    image.onload = () => resolve(image);

    image.onerror = () => {
      reject(new Error(
        `画像を読み込めませんでした: ${src}`
      ));
    };

    image.src = src;
  });
}


// =========================
// HEXカラーをRGBに変換
// =========================

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");

  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    throw new Error(`カラーコードが不正です: ${hex}`);
  }

  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16)
  };
}


// =========================
// グレー画像の着色処理
// =========================

const tintedImageCache = new Map();

async function tintGrayImage(src, color) {
  const cacheKey = `${src}_${color}`;

  if (tintedImageCache.has(cacheKey)) {
    return tintedImageCache.get(cacheKey);
  }

  const image = await loadImage(src);

  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;

  const context = canvas.getContext("2d", {
    willReadFrequently: true
  });

  if (!context) {
    throw new Error("着色用canvasを作成できませんでした。");
  }

  context.drawImage(image, 0, 0);

  const imageData = context.getImageData(
    0,
    0,
    canvas.width,
    canvas.height
  );

  const pixels = imageData.data;
  const rgb = hexToRgb(color);

  for (let i = 0; i < pixels.length; i += 4) {
    // RGB全体から明るさを計算
    const brightness = (
      pixels[i] * 0.299 +
      pixels[i + 1] * 0.587 +
      pixels[i + 2] * 0.114
    ) / 255;

    // グレー画像の明暗を残して髪色に変換
    pixels[i] = Math.round(rgb.r * brightness);
    pixels[i + 1] = Math.round(rgb.g * brightness);
    pixels[i + 2] = Math.round(rgb.b * brightness);

    // 透明度は変更しない
  }

  context.putImageData(imageData, 0, 0);

  const result = canvas.toDataURL("image/png");

  tintedImageCache.set(cacheKey, result);

  return result;
}


// =========================
// 後ろ髪の表示更新
// =========================

let backhairUpdateNumber = 0;

async function updateBackhairDisplay() {
  const backhair = equippedItems.backhair;
  const hair = equippedItems.hair;
  const layer = layers.backhair;

  if (!layer) return;

  const updateNumber = ++backhairUpdateNumber;

  if (!backhair || !hair) {
    layer.removeAttribute("src");
    return;
  }

  try {
    let imageSource;

    // 対応する前髪ならオリジナル画像
    if (backhair.originalFor === hair.id) {
      imageSource = backhair.originalImage;
    } else {
      // 違う前髪ならグレー画像を前髪の色に着色
      const hairColor = hair.color || "#C879AE";

      imageSource = await tintGrayImage(
        backhair.grayImage,
        hairColor
      );
    }

    // 処理中に髪型が変更されていたら古い結果を使わない
    if (updateNumber !== backhairUpdateNumber) {
      return;
    }

    // 画像を読み込んでから表示
    const loadedImage = await loadImage(imageSource);

    if (updateNumber !== backhairUpdateNumber) {
      return;
    }

    layer.src = loadedImage.src;

  } catch (error) {
    console.error("後ろ髪の表示に失敗しました:", error);
    layer.removeAttribute("src");
  }
}


// =========================
// 初期装備
// =========================

function setInitialItems() {
  const initialHair = items.find(
    item => item.id === "hair001"
  );

  const initialBackground = items.find(
    item => item.id === "room001"
  );

  // 後ろ髪は初期状態では未装備
  equippedItems.backhair = null;

  // 古い非同期処理を無効化
  backhairUpdateNumber++;

  if (layers.backhair) {
    layers.backhair.removeAttribute("src");
  }

  // 初期前髪
  if (initialHair && layers.hair) {
    layers.hair.src = initialHair.image;
    equippedItems.hair = initialHair;
  }

  // 初期背景
  if (initialBackground && backgroundLayer) {
    backgroundLayer.src = initialBackground.image;
    equippedBackground = initialBackground;
  }
}


// =========================
// ベース画像の表示状態
// =========================

function updateBaseParts() {
  const hiddenParts = new Set();

  Object.values(equippedItems).forEach(item => {
    if (item && Array.isArray(item.hideBase)) {
      item.hideBase.forEach(part => {
        hiddenParts.add(part);
      });
    }
  });

  Object.entries(baseParts).forEach(([part, image]) => {
    if (image) {
      image.hidden = hiddenParts.has(part);
    }
  });
}


// =========================
// アイテムを着せ替える
// =========================

function equipItem(item) {

  // 背景
  if (item.category === "background") {
    if (equippedBackground?.id === item.id) {
      return;
    }

    backgroundLayer.src = item.image;
    equippedBackground = item;

    return;
  }

  const layer = layers[item.category];

  if (!layer) return;


  // 前髪
  if (item.category === "hair") {

    // 同じ前髪を再タップしても外れない
    if (equippedItems.hair?.id === item.id) {
      return;
    }

    layer.src = item.image;
    equippedItems.hair = item;

    // 前髪変更後に後ろ髪を再描画
    updateBackhairDisplay();

    return;
  }


  // 後ろ髪
  if (item.category === "backhair") {

    // 同じ後ろ髪を再タップしても外れない
    if (equippedItems.backhair?.id === item.id) {
      return;
    }

    equippedItems.backhair = item;

    updateBackhairDisplay();

    return;
  }


  // 通常の衣装
  if (equippedItems[item.category]?.id === item.id) {
    layer.removeAttribute("src");
    equippedItems[item.category] = null;

  } else {
    layer.src = item.image;
    equippedItems[item.category] = item;

    // トップス・ボトムスの前後関係
    if (
      item.category === "top" ||
      item.category === "bottom"
    ) {
      topBottomFront = item.category;
      updateTopBottomOrder();
    }
  }

  updateBaseParts();
}


// =========================
// クローゼットを表示
// =========================

function renderItems() {
  itemsArea.innerHTML = "";

  const filteredItems = items.filter(item => {
    return ownedItems.includes(item.id) &&
      (
        currentCategory === "all" ||
        item.category === currentCategory
      );
  });

  filteredItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "item";

    const image = document.createElement("img");
    image.src = item.thumbnail || item.image;
    image.alt = item.name;

    const name = document.createElement("p");
    name.textContent = item.name;

    card.appendChild(image);
    card.appendChild(name);

    card.addEventListener("click", () => {
      equipItem(item);
    });

    itemsArea.appendChild(card);
  });

  countText.textContent =
    `所持アイテム：${ownedItems.length}種類`;
}


// =========================
// カテゴリー切り替え
// =========================

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentCategory = button.dataset.category;
    renderItems();
  });
});


// =========================
// コーデをリセット
// =========================

resetButton.addEventListener("click", () => {

  // 髪以外の衣装を外す
  Object.keys(layers).forEach(category => {

    if (
      category === "hair" ||
      category === "backhair"
    ) {
      return;
    }

    const layer = layers[category];

    if (layer) {
      layer.removeAttribute("src");
    }

    equippedItems[category] = null;
  });

  // トップスとボトムスの前後関係を戻す
  topBottomFront = "top";
  updateTopBottomOrder();

  // 初期前髪・背景に戻す
  setInitialItems();

  updateBaseParts();
});


// =========================
// QRコードからアイテムを受け取る
// =========================

const claimArea = document.getElementById("claim-area");
const claimName = document.getElementById("claim-name");
const claimButton = document.getElementById("claim-button");

const params = new URLSearchParams(
  window.location.search
);

const itemId = params.get("item");

const claimItem = items.find(
  item => item.id === itemId
);

if (claimItem) {

  if (ownedItems.includes(claimItem.id)) {
    claimName.textContent =
      "このアイテムはすでに持っているよ！";

    claimButton.hidden = true;
    claimArea.hidden = false;

  } else {
    claimName.textContent =
      `${claimItem.name} が届いたよ！`;

    claimArea.hidden = false;

    claimButton.addEventListener("click", () => {

      if (!ownedItems.includes(claimItem.id)) {
        ownedItems.push(claimItem.id);
        saveItems();
      }

      claimName.textContent =
        `${claimItem.name} を受け取ったよ！`;

      claimButton.hidden = true;
      renderItems();
    });
  }
}


// =========================
// 最初の表示
// =========================

setLayerOrder();
setInitialItems();
updateTopBottomOrder();
updateBaseParts();
renderItems();


// =========================
// コーデ画像のJPEG保存
// =========================

const saveCoordinateButton =
  document.getElementById("save-coordinate-button");

const saveModal =
  document.getElementById("save-modal");

const savedCoordinatePreview =
  document.getElementById("saved-coordinate-preview");

const downloadJpegButton =
  document.getElementById("download-jpeg-button");

const closeSaveModalButton =
  document.getElementById("close-save-modal-button");

let currentJpegBlob = null;
let currentJpegUrl = null;


// 画像が読み込まれるまで待つ
function waitForImage(image) {
  if (image.complete && image.naturalWidth > 0) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    image.addEventListener("load", resolve, { once: true });

    image.addEventListener("error", () => {
      reject(new Error(
        `画像を読み込めませんでした: ${image.src}`
      ));
    }, { once: true });
  });
}


// CSSのobject-fitに合わせて画像をcanvasへ描画
function drawImageFitted(context, image, width, height) {
  const fit = getComputedStyle(image).objectFit || "contain";

  if (fit === "fill") {
    context.drawImage(image, 0, 0, width, height);
    return;
  }

  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = width / height;

  if (fit === "cover") {
    let sx = 0;
    let sy = 0;
    let sw = image.naturalWidth;
    let sh = image.naturalHeight;

    if (imageRatio > canvasRatio) {
      sw = image.naturalHeight * canvasRatio;
      sx = (image.naturalWidth - sw) / 2;
    } else {
      sh = image.naturalWidth / canvasRatio;
      sy = (image.naturalHeight - sh) / 2;
    }

    context.drawImage(
      image,
      sx, sy, sw, sh,
      0, 0, width, height
    );

    return;
  }

  // object-fit: contain
  let drawWidth = width;
  let drawHeight = height;

  if (imageRatio > canvasRatio) {
    drawHeight = width / imageRatio;
  } else {
    drawWidth = height * imageRatio;
  }

  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;

  context.drawImage(
    image,
    x,
    y,
    drawWidth,
    drawHeight
  );
}


// 現在表示されているレイヤーを合成
async function createCoordinateJpeg() {
  const character = document.querySelector(".character");

  const images = Array.from(
    character.querySelectorAll("img")
  );

  const visibleImages = images.filter(image => {
    return !image.hidden &&
      image.getAttribute("src") &&
      getComputedStyle(image).display !== "none";
  });

  await Promise.all(visibleImages.map(waitForImage));

  const canvas = document.createElement("canvas");
  canvas.width = 680;
  canvas.height = 880;

  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("画像を作成できませんでした。");
  }

  context.fillStyle = "#fff9fb";
  context.fillRect(0, 0, canvas.width, canvas.height);

  const sortedImages = visibleImages
    .map((image, index) => ({
      image,
      index,
      zIndex: Number.parseInt(
        getComputedStyle(image).zIndex,
        10
      ) || 0
    }))
    .sort((a, b) => {
      return a.zIndex - b.zIndex || a.index - b.index;
    });

  for (const entry of sortedImages) {
    drawImageFitted(
      context,
      entry.image,
      canvas.width,
      canvas.height
    );
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => {
      if (blob) {
        resolve(blob);
      } else {
        reject(new Error(
          "JPEG画像の作成に失敗しました。"
        ));
      }
    }, "image/jpeg", 0.88);
  });
}


// =========================
// 完成ボタン
// =========================

saveCoordinateButton.addEventListener("click", async () => {
  saveCoordinateButton.disabled = true;
  saveCoordinateButton.textContent = "画像を作成中…";

  try {
    const blob = await createCoordinateJpeg();

    if (currentJpegUrl) {
      URL.revokeObjectURL(currentJpegUrl);
    }

    currentJpegBlob = blob;
    currentJpegUrl = URL.createObjectURL(blob);

    savedCoordinatePreview.src = currentJpegUrl;
    saveModal.hidden = false;

  } catch (error) {
    console.error(error);

    alert(
      "画像を作成できませんでした。画像ファイルの場所や読み込み状態を確認してね。"
    );

  } finally {
    saveCoordinateButton.disabled = false;
    saveCoordinateButton.textContent = "完成";
  }
});


// =========================
// JPEGを端末へ保存
// =========================

downloadJpegButton.addEventListener("click", () => {
  if (!currentJpegBlob || !currentJpegUrl) return;

  const link = document.createElement("a");
  link.href = currentJpegUrl;
  link.download = "my-coordinate.jpg";

  document.body.appendChild(link);
  link.click();
  link.remove();
});


// =========================
// ポップアップを閉じる
// =========================

function closeSaveModal() {
  saveModal.hidden = true;
}

closeSaveModalButton.addEventListener(
  "click",
  closeSaveModal
);

saveModal.addEventListener("click", event => {
  if (event.target === saveModal) {
    closeSaveModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !saveModal.hidden) {
    closeSaveModal();
  }
});
