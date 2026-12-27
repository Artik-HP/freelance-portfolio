import { find, nodes, recordAndroid, shell } from "../android.mjs";
import { sleep } from "../recorder.mjs";

// The first start ("Русский" → "Работать без AI") is done by hand beforehand;
// everything here is computed on the phone, no language model is asked.
export const layout = "phone";
const APP = "app.promptforge.studio";
// the long text field scrolls by itself: the page is moved by its margin
const EDGE = 20;

export async function run(recording) {
  await shell(`am force-stop ${APP}; am start -n ${APP}/.MainActivity`);
  await find("Инструменты", { timeout: 20000, last: true });
  const d = await recordAndroid(recording);
  await d.start();
  recording.step("tools");
  await d.tap("Инструменты", { last: true, after: 2400 });
  recording.step("idea");
  await d.tap("Программа с нуля", { after: 1900 });
  await d.tap("Заполнить примером", { after: 2200 });
  recording.step("level");
  const level = await d.reach(/^Нормальная версия/, { x: EDGE });
  await d.pause(700);
  await d.tapAt(level.x, level.y, 1800);
  recording.step("result");
  await d.reach(/^# Программа с нуля/, { x: EDGE });
  await d.pause(2600);
  await d.swipe(650, 700, EDGE);
  await d.pause(1300);
  await d.swipe(650, 700, EDGE);
  await d.pause(1300);
  // the rest of the long text is left out of the video
  await recording.cut(async () => {
    for (let i = 0; i < 25 && !(await nodes()).some((n) => n.text === "Открыть в редакторе" && n.y < 1240); i++) await shell("input swipe 360 1150 360 250 160");
    await sleep(1800); // the list is still rolling: a tap would only stop it
  });
  recording.step("check");
  await d.tap("Открыть в редакторе", { after: 250 });
  await recording.cut(async () => {
    // the editor still holds the draft of an earlier run
    await sleep(900);
    const drop = (await nodes()).find((n) => n.text === "Отбросить и открыть");
    if (drop) await shell(`input tap ${drop.x | 0} ${drop.y | 0}`);
    await find("Новый промпт");
  });
  await d.pause(1800);
  const check = await d.reach(/^Проверить без AI/, { x: EDGE });
  await d.tapAt(check.x, check.y, 2600);
  await d.swipe(500, 700, EDGE);
  await d.pause(2800);
  recording.step("library");
  await d.tap("Сохранить", { after: 1800 }); // so that the library has something to show
  await d.tap("Библиотека", { last: true, after: 2800 });
  await d.stop();
  await sleep(100);
}
