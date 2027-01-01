# Layer pictures

The six layers on the home page are pictures in `public/layers`. This folder draws them in 3D. Nothing here is sent to visitors.

You only need it to change how a layer looks.

1. Edit `layers.ts` (the objects) or `textures.ts` (what's on their screens).
2. Start the tool and open http://localhost:8000/tools/layers/

   ```bash
   pnpm dlx esbuild tools/layers/render.ts --bundle --outfile=tools/layers/out.js --servedir=.
   ```

3. Press the button to save six PNG files.
4. Crop each one to 2350 × 1280, starting 300 from the left and 290 from the top. Save it as WebP at 1280 and 720 wide, for example `public/layers/1-1280.webp` and `public/layers/1-720.webp`. With ImageMagick:

   ```bash
   for i in 1 2 3 4 5 6; do for w in 1280 720; do
     magick $i.png -crop 2350x1280+300+290 +repage -resize ${w}x -quality 82 public/layers/$i-$w.webp
   done; done
   ```

If you change the angle, the crop or the frame, update the shares at the top of `src/components/stack/setup.ts` to match.

`src/assets/stack.png` is the same object on the share images.
