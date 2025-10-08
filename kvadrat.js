const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// --- Kvadrat obyektining boshlang'ich xususiyatlari ---
const square = {
  x: 50,
  y: canvas.height - 70, // Yerdan boshlash
  width: 50,
  height: 50,
  color: "blue",
  // Fizika xususiyatlari
  velocityY: 0, // Vertikal tezlik
  speedX: 5, // Gorizontal harakat tezligi
  gravity: 0.8, // Tortishish kuchi
  jumpPower: -15, // Sakrash kuchi (manfiy qiymat yuqoriga harakatni anglatadi)
  isGrounded: true, // Yerdami
  // Geometrik xususiyatlar
  rotation: 0, // Aylanish burchagi (radianlarda)
  rotationSpeed: 0.1, // Aylanish tezligi (radian/freym)
};

// Kvadratning maksimal er yuzasi (pol)
const groundY = canvas.height - square.height - 10;

// Klaviatura holatini saqlash
const keys = {
  ArrowUp: false,
  ArrowLeft: false,
  ArrowRight: false,
};

// --- Klaviatura hodisalari ---
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") keys.ArrowUp = true;
  if (e.key === "ArrowLeft") keys.ArrowLeft = true;
  if (e.key === "ArrowRight") keys.ArrowRight = true;
});

document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowUp") keys.ArrowUp = false;
  if (e.key === "ArrowLeft") keys.ArrowLeft = false;
  if (e.key === "ArrowRight") keys.ArrowRight = false;
});


function update() {
    if (keys.ArrowRight){
        square.x += square.speedX;
        square.rotation += square.rotationSpeed;
    } else if (keys.ArrowLeft){
        square.x -= square.speedX;
        square.rotation -= square.rotationSpeed;
    }
    if (keys.ArrowUp && square.isGrounded ) {
square.velocityY = square.jumpPower;
square.isGrounded = false;
    }


if (!square.isGrounded) {
    square.velocityY += square.gravity; // Tezlikni oshirish
  }

  // 4. Vertikal pozitsiyani yangilash
  square.y += square.velocityY;

  // 5. Yer bilan to'qnashuvni tekshirish
  if (square.y >= groundY) {
    square.y = groundY; // Yerni bosib o'tishiga yo'l qo'ymaslik
    square.velocityY = 0; // Tezlikni nolga tenglash
    square.isGrounded = true; // Yerdan to'xtash

    // Yerga tekkanida aylanishni to'xtatish (ixtiyoriy)
    // square.rotation = Math.round(square.rotation / (Math.PI / 2)) * (Math.PI / 2); // Eng yaqin 90 gradusga moslash
  }

  // 6. Chegaralarni tekshirish (ekrandan chiqib ketmaslik)
  if (square.x < 0) {
    square.x = 0;
  } else if (square.x + square.width > canvas.width) {
    square.x = canvas.width - square.width;
  }
}

// --- Chizish funksiyasi ---
function draw() {
  // Kanvasni tozalash
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Yer chizish (ko'rinishi uchun)
  ctx.fillStyle = "#6b543d"; // Jigarrang
  ctx.fillRect(
    0,
    groundY + square.height,
    canvas.width,
    canvas.height - groundY - square.height
  );

  // Kvadratni chizish uchun CANVAS transformatsiyalaridan foydalanish

  // 1. Canvas holatini saqlash
  ctx.save();

  // 2. Transformatsiya markazini kvadrat markaziga ko'chirish
  // Aylanish kvadratning burchagidan emas, markazidan bo'lishi uchun kerak.
  const centerX = square.x + square.width / 2;
  const centerY = square.y + square.height / 2;
  ctx.translate(centerX, centerY);

  // 3. Kvadratni aylantirish
  ctx.rotate(square.rotation);

  // 4. Kvadratni chizish (ko'chirilgan markazga nisbatan manfiy ofset bilan)
  ctx.fillStyle = square.color;
  ctx.fillRect(
    -square.width / 2,
    -square.height / 2,
    square.width,
    square.height
  );

  // 5. Canvas holatini tiklash (keyingi chizmalar aylanishdan ta'sirlanmasligi uchun)
  ctx.restore();
}

// --- Animatsiya sikli ---
function loop() {
  update(); // Harakat va fizikani hisoblash
  draw(); // Kanvasga chizish
  requestAnimationFrame(loop); // Keyingi freymni chaqirish
}

loop();