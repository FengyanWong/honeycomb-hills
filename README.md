# Honeycomb Hills

Choose a tile, plant a field and see how much honey your bees can make. The daily meadow changes at midnight UTC. Open **Meadows** to try a numbered deal from 1 to 9,999.

Open [dist/index.html](dist/index.html) to play offline in a modern browser. The current meadow, moves and best harvests are stored locally when browser storage is available.

## How to play

One hive and two different flowers are already in the hills. The bag contains three more hives and thirteen fields. Your hand shows the first three distinct tile types remaining in the bag.

- Pick a tile, then click or tap an empty patch. Turn on **Scores** for a preview of the honey you would earn there.
- Each pair of matching flowers touching along an edge earns 1 honey.
- A hive and a flower sharing an edge earn 2 honey.
- Each hive touching at least one field of poppies, daisies and lavender earns 5 extra honey. A single flower can contribute to several hives.
- The harvest ends after 16 placements. Bronze starts at 35 honey, silver at 50 and gold at 65.

Choose a tile using **1**, **2** or **3**. Move between empty patches with the arrow keys and press **Enter** or **Space** to place the tile. Press **Z** to undo.

## Verify

Run `node verify.cjs` with Node.js 18 or newer. The checks cover all numbered deals, invalid placements, deterministic replay and independent score calculations during 513 games.

The artwork is drawn with SVG. [DM Sans](dist/assets/dm-sans-license.txt) and [Fraunces](dist/assets/fraunces-license.txt) are bundled under the SIL Open Font License.

[Browse Pocket Arcade on GitHub](https://github.com/topics/fengyanwong-arcade).
