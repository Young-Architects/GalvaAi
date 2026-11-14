/**
 * The signature GALVA.AI backdrop.
 *
 * A fixed sheet of six heavily blurred colour blobs (lavender #C39FFF,
 * periwinkle #A19FFF, blue #77AAFF) with a 25px backdrop-blur pane on top,
 * so every page sits on the same soft aurora wash. Purely decorative, and
 * kept at the bottom of the stacking order.
 */
export function Backdrop({ src = '/assets/GALVA.AI-BG.svg' }: { src?: string }) {
  return (
    <>
      <div
        aria-hidden
        className="fixed inset-0 min-h-screen bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${src}')` }}
      />
      <div aria-hidden className="fixed inset-0 min-h-screen bg-[#ffffff00] backdrop-blur-[25px]" />
    </>
  )
}
