import { adb, find, nodes, recordAndroid, shell } from "../android.mjs";
import { sleep } from "../recorder.mjs";

// Needs a few audio files in the emulator's Music/Мелодии (Android's own
// ringtones from /product/media/audio/ringtones will do).
export const layout = "phone";
const APP = "app.ringshift";

export async function run(recording) {
  await adb("emu", "gsm", "cancel", "5551234"); // a call left over from an interrupted run
  await shell(`pm clear ${APP}; pm grant ${APP} android.permission.READ_PHONE_STATE; appops set ${APP} WRITE_SETTINGS allow`);
  for (const system of ["com.google.android.documentsui", "com.google.android.dialer"]) {
    await shell(`cmd locale set-app-locales ${system} --locales ru-RU; am force-stop ${system}`);
  }
  await shell(`settings put secure immersive_mode_confirmations confirmed; monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);
  await find(/^Мелодии \(0\)/);
  const d = await recordAndroid(recording);
  await d.start();
  recording.step("start");
  await d.pause(2200);
  recording.step("add");
  await d.tap("Добавить", { after: 1200 });
  await recording.cut(async () => {
    if ((await nodes()).some((n) => n.text === "Andromeda.ogg")) return;
    await shell("input tap 56 96");
    for (const folder of [/^sdk_gphone/, "Music", "Мелодии"]) {
      const n = await find(folder, { last: true });
      await shell(`input tap ${n.x | 0} ${n.y | 0}`);
      await sleep(900);
    }
    await find("Andromeda.ogg");
  });
  await d.pause(1100);
  const files = await recording.cut(async () => (await nodes()).filter((n) => n.text.endsWith(".ogg")));
  await shell(`input swipe ${files[0].x | 0} ${files[0].y - 130 | 0} ${files[0].x | 0} ${files[0].y - 130 | 0} 800`);
  for (const f of files.slice(1)) await d.tapAt(f.x, f.y - 130, 350);
  await d.pause(500);
  await d.tap("Выбрать", { after: 2400 });
  recording.step("enable");
  await d.tapAt(588, 296, 2600);
  recording.step("switch");
  await d.tap("Переключить сейчас", { after: 2600 });
  recording.step("call");
  await adb("emu", "gsm", "call", "5551234");
  await d.pause(3000);
  // the call card is drawn over the program, uiautomator does not list it
  await d.tapAt(510, 275, 2600);
  await adb("emu", "gsm", "cancel", "5551234");
  await d.pause(1500);
  // the call may leave the phone's own screen on top
  await recording.cut(async () => {
    if (!(await nodes()).some((n) => n.text === "RingShift")) await shell(`monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);
    await find(/всего смен: 3/);
  });
  await d.pause(3600);
  recording.step("queue");
  await d.swipe(620, 700);
  await d.pause(1800);
  await d.swipe(620, 700);
  await d.pause(2600);
  await d.stop();
}
