# Cloudinary media publishing

The source videos stay in the local `media/` folder for development. Production
builds use Cloudinary URLs from `media-cloudinary-manifest.json`, so the large
videos are not copied into the Vercel deployment.

1. Create or select a Cloudinary Image and Video API product environment. Check
   its storage and delivery allowance before uploading; Cloudinary's free plan
   currently includes 25 monthly credits.
2. Copy `.env.example` to `.env.local` and fill in the cloud name, API key, and
   API secret for that environment. Keep the API secret private; `.env.local`
   is ignored by Git and these variables are not exposed to the browser.
3. Run `npm run upload:media`. This uploads the current portfolio assets,
   excluding the unused `media/extra/` folder, and writes their public delivery
   URLs to `media-cloudinary-manifest.json`. Re-running it skips unchanged
   files.
   For a video that exceeds the account's per-file limit, stage a compressed MP4
   under `.media-upload/` using the same relative path and an `.mp4` extension.
   For example, `media/ugc/1.MOV` can use `.media-upload/ugc/1.mp4`. The uploader
   uses the staged copy while leaving the original media unchanged.
4. Run `npm run build`, then commit the code and generated manifest. Do not add
   the local `media/` files to Git.

The Vercel build needs no Cloudinary secret or environment variable. The
manifest contains only public delivery URLs; upload credentials remain local.
