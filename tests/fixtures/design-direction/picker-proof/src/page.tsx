import { ExplorePicker, useExploreVariant } from "./__explore__/demo/picker";

export const variants = ["table first", "summary first", "empty first"];

export function Page() {
  const variant = useExploreVariant(variants);
  return (
    <main>
      <h1 data-testid="shown">{variant ?? "original"}</h1>
      <ExplorePicker variants={variants} />
    </main>
  );
}
