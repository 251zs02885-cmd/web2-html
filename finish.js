// キャンバスとHTML要素取得
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");
const btn = document.getElementById("celebrateBtn");
const fireSound = document.getElementById("fireSound");

// 画面サイズに合わせる
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// ウィンドウサイズ変更時も自動調整
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// 粒
class Particle {
  constructor(x, y, color) {
    // 初期位置
    this.x = x;
    this.y = y;

    // 色
    this.color = color;

    // 粒の大きさ
    this.radius = Math.random() * 2 + 1;

    // 飛ぶ方向と速度
    this.speedX = (Math.random() - 0.5) * 6;
    this.speedY = (Math.random() - 0.5) * 6;

    // 寿命（フレーム数）
    this.life = 100;
  }

  // 位置更新
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.life--;
  }

  // 描画処理
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

// 花火粒を保存する配列：よく判らん
let particles = [];

// 花火生成処理
function createFirework() {
  // 打ち上げ位置
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.5;

  // 色
  const colors = ["#ff4d4d", "#ffd700", "#00e5ff", "#ff69b4", "#7cff00"];

  // 粒をまとめて生成
  for (let i = 0; i < 80; i++) {
    const color = colors[Math.floor(Math.random() * colors.length)];
    particles.push(new Particle(x, y, color));
  }
}

// ループ
function animate() {
  // 残像効果
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 寿命が残っている粒だけ残す：難しい
  particles = particles.filter(p => p.life > 0);

  // 各粒を更新と描画
  particles.forEach(p => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animate);
}

// ===== ボタンを押した時の処理 =====
btn.addEventListener("click", () => {
  // 効果音再生
  fireSound.currentTime = 0;
  fireSound.volume = 0.5;
  fireSound.play();

  // 連続打ち上げ
  for (let i = 0; i < 5; i++) {
    setTimeout(createFirework, i * 300);
  }
});

// アニメーション開始
animate();
