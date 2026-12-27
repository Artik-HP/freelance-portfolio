import { find, recordAndroid, shell } from "../android.mjs";

// Only the built-in offline dialogues: no key, no language model.
export const layout = "phone";
const APP = "com.artik.rehearsal";

export async function run(recording) {
  await shell(`am force-stop ${APP}; monkey -p ${APP} -c android.intent.category.LAUNCHER 1`);
  await find("Начать репетицию", { timeout: 20000 });
  const d = await recordAndroid(recording);
  await d.start();
  recording.step("home");
  await d.pause(2800);
  recording.step("talk");
  await d.tap("Начать репетицию", { after: 2200 });
  await d.swipe(560, 700);
  await d.pause(1500);
  for (const answer of [/^Извини, но я не смогу/, /^Мой ответ не изменится/]) {
    const option = await d.reach(answer, { step: 330 });
    await d.pause(900);
    await d.tapAt(option.x, option.y, 3200);
  }
  recording.step("review");
  const finish = await d.reach(/^Завершить и посмотреть разбор/, { step: 400 });
  await d.tapAt(finish.x, finish.y, 3000);
  await d.swipe(600, 800);
  await d.pause(2600);
  recording.step("scenarios");
  await d.tap("Сценарии", { last: true, after: 2200 });
  await d.swipe(600, 800);
  await d.pause(1600);
  await d.swipe(600, 800);
  await d.pause(1600);
  recording.step("progress");
  await d.tap("Прогресс", { last: true, after: 3400 });
  await d.stop();
}
