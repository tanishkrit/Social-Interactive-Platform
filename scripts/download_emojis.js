const https = require('https');
const fs = require('fs');
const path = require('path');

const targetDir = path.join(__dirname, '..', 'assets', 'emojis');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const emojis = [
  { name: 'party_popper.png', path: 'Party%20popper/3D/party_popper_3d.png' },
  { name: 'trophy.png', path: 'Trophy/3D/trophy_3d.png' },
  { name: 'heart.png', path: 'Red%20heart/3D/red_heart_3d.png' },
  { name: 'heart_arrow.png', path: 'Heart%20with%20arrow/3D/heart_with_arrow_3d.png' },
  { name: 'eyes.png', path: 'Eyes/3D/eyes_3d.png' },
  { name: 'sunglasses.png', path: 'Smiling%20face%20with%20sunglasses/3D/smiling_face_with_sunglasses_3d.png' },
  { name: 'airplane.png', path: 'Airplane/3D/airplane_3d.png' },
  { name: 'gamepad.png', path: 'Video%20game/3D/video_game_3d.png' },
  { name: 'restaurant.png', path: 'Fork%20and%20knife%20with%20plate/3D/fork_and_knife_with_plate_3d.png' },
  { name: 'lightning.png', path: 'High%20voltage/3D/high_voltage_3d.png' },
  { name: 'fire.png', path: 'Fire/3D/fire_3d.png' },
  { name: 'sparkles.png', path: 'Sparkles/3D/sparkles_3d.png' },
  { name: 'dice.png', path: 'Game%20die/3D/game_die_3d.png' },
  { name: 'stopwatch.png', path: 'Stopwatch/3D/stopwatch_3d.png' },
  { name: 'glasses.png', path: 'Clinking%20glasses/3D/clinking_glasses_3d.png' },
  { name: 'star.png', path: 'Star/3D/star_3d.png' },
  { name: 'check.png', path: 'Check%20mark%20button/3D/check_mark_button_3d.png' },
  { name: 'cross.png', path: 'Cross%20mark/3D/cross_mark_3d.png' },
  { name: 'shield.png', path: 'Shield/3D/shield_3d.png' },
  { name: 'crystal_ball.png', path: 'Crystal%20ball/3D/crystal_ball_3d.png' },
  { name: 'pizza.png', path: 'Pizza/3D/pizza_3d.png' },
  { name: 'headphones.png', path: 'Headphone/3D/headphone_3d.png' },
  { name: 'cocktail.png', path: 'Cocktail%20glass/3D/cocktail_glass_3d.png' },
  { name: 'popcorn.png', path: 'Popcorn/3D/popcorn_3d.png' },
  { name: 'wave.png', path: 'Waving%20hand/Default/3D/waving_hand_3d_default.png' },
  { name: 'speech.png', path: 'Speech%20balloon/3D/speech_balloon_3d.png' },
  { name: 'padel.png', path: 'Tennis/3D/tennis_3d.png' },
  { name: 'runner.png', path: 'Person%20running/Default/3D/person_running_3d_default.png' }
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const getWithRedirect = (currentUrl) => {
      https.get(currentUrl, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          getWithRedirect(res.headers.location);
          return;
        }
        if (res.statusCode !== 200) {
          reject(new Error(`Failed with status ${res.statusCode} for ${currentUrl}`));
          return;
        }
        res.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    };
    getWithRedirect(url);
  });
}

async function run() {
  for (const item of emojis) {
    const url = `https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@latest/assets/${item.path}`;
    const dest = path.join(targetDir, item.name);
    try {
      await download(url, dest);
      console.log(`Downloaded ${item.name} (${fs.statSync(dest).size} bytes)`);
    } catch (e) {
      console.error(`Failed ${item.name}: ${e.message}`);
    }
  }
  console.log('All downloads completed!');
}

run();
