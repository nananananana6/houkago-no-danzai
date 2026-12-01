let currentSceneList = [];
let currentSceneIndex = 0;
const unlockedEndings = new Set();

// ▼ タイプライター・スキップ用変数
let isTyping = false;
let currentTextToType = "";
let typeTimer = null;
let charIndex = 0;

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.add('active');
  }
}

function startStory(routeKey) {
  currentSceneList = storyData[routeKey === 'kuroki' ? 'kuroki_start' : 'fujiwara_start'];
  currentSceneIndex = 0;
  showScreen('novel-screen');
  renderScene();
}

function renderScene() {
  const scene = currentSceneList[currentSceneIndex];
  if (!scene) return;

  const container = document.getElementById('game-container');
  const bgLayer = document.getElementById('bg-layer');

  bgLayer.className = scene.bg || 'bg-classroom-sunset';
  
  if (scene.effect === 'zoom') {
    container.classList.add('zoom-bg');
  } else {
    container.classList.remove('zoom-bg');
  }

  container.classList.remove('shake-active');
  if (scene.effect === 'shake') {
    setTimeout(() => container.classList.add('shake-active'), 50);
  }

  document.body.classList.remove('flash-white-active', 'flash-red-active');
  if (scene.effect === 'flashWhite') {
    document.body.classList.add('flash-white-active');
    setTimeout(() => document.body.classList.remove('flash-white-active'), 600);
  } else if (scene.effect === 'flashRed') {
    document.body.classList.add('flash-red-active');
    setTimeout(() => document.body.classList.remove('flash-red-active'), 600);
  }

  // キャラクター立ち絵の切り替え
  const standImg = document.getElementById('stand-img');
  let charImage = '';
  
  if (scene.speaker === '黒木') {
    charImage = 'kuroki.png';
  } else if (scene.speaker === '藤原') {
    charImage = 'fujiwara.png';
  } else if (scene.speaker === '佐野') {
    charImage = 'sano.png';
  } else if (scene.speaker === '澁澤') {
    charImage = 'shibusawa.png';
  }

  if (charImage) {
    standImg.src = charImage;
    standImg.style.display = 'block';
  } else {
    standImg.style.display = 'none';
  }

  const choiceOverlay = document.getElementById('choice-overlay');

  if (scene.speaker === '選択') {
    choiceOverlay.classList.add('active');
    const choiceContainer = document.getElementById('choice-container');
    choiceContainer.innerHTML = '';

    scene.choices.forEach(ch => {
      const btn = document.createElement('div');
      btn.className = 'choice-btn';
      btn.innerText = ch.text;
      btn.onclick = () => {
        choiceOverlay.classList.remove('active');
        currentSceneList = storyData[ch.target];
        currentSceneIndex = 0;
        renderScene();
      };
      choiceContainer.appendChild(btn);
    });
  } else {
    choiceOverlay.classList.remove('active');
    document.getElementById('speaker-tag').innerText = scene.speaker || 'ナレーション';
    
    // ▼ タイプライター効果の適用
    currentTextToType = scene.text;
    startTypingEffect(currentTextToType);

    if (scene.endingKey) {
      unlockEnding(scene.endingKey);
    }
  }
}

// ▼ タイプライターアニメーション関数
function startTypingEffect(text) {
  if (typeTimer) clearInterval(typeTimer);
  const dialogTextElem = document.getElementById('dialog-text');
  dialogTextElem.innerText = '';
  charIndex = 0;
  isTyping = true;

  typeTimer = setInterval(() => {
    if (charIndex < text.length) {
      dialogTextElem.innerText += text.charAt(charIndex);
      charIndex++;
    } else {
      clearInterval(typeTimer);
      isTyping = false;
    }
  }, 25); // 文字送りのスピード（小さいほど速い）
}

function advanceStory() {
  const scene = currentSceneList[currentSceneIndex];
  if (scene && scene.speaker === '選択') return;

  // ▼ タイプ中であれば、クリックで「全文一瞬表示」にスキップする
  if (isTyping) {
    clearInterval(typeTimer);
    document.getElementById('dialog-text').innerText = currentTextToType;
    isTyping = false;
    return;
  }

  if (currentSceneIndex < currentSceneList.length - 1) {
    currentSceneIndex++;
    renderScene();
  } else {
    showScreen('title-screen');
  }
}

function unlockEnding(key) {
  unlockedEndings.add(key);
  const card = document.getElementById(`card-${key}`);
  if (card) {
    card.classList.add('unlocked');
  }
}

document.addEventListener('keydown', (e) => {
  const novelScreen = document.getElementById('novel-screen');
  if (novelScreen && novelScreen.classList.contains('active')) {
    if (e.code === 'Space' || e.code === 'Enter') {
      e.preventDefault();
      advanceStory();
    }
  }
});

function startPrologue() {
  currentSceneList = storyData.prologue;
  currentSceneIndex = 0;
  showScreen('novel-screen');
  renderScene();
}