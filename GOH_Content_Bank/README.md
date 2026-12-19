# Goodness of Hemp Content Bank

[Browse the image library](https://tangent-west.github.io/GOH_surfside/GOH_Content_Bank/) · [Catalog CSV](GOH_Asset_Catalog.csv) · [Catalog JSON](GOH_Asset_Catalog.json)

Imported from GOH_Content_Bank.zip on October 27, 2026. Updated December 15, 2026. Includes 490 catalog records: 462 image records (including duplicate mappings) and 28 video records. There are 440 distinct photograph/reference originals and 468 thumbnails. The default working collection contains 450 records.

## Browse and review

Use the gallery link above, or download this repository, extract it, and open GOH_Content_Bank.html. GitHub's file view does not run HTML galleries. Filter by content type, scene, media type, or planned use; search by asset ID, filename, or topic. Expand Source and context before choosing an image. Export results downloads the filtered selection as CSV.

For team feedback, open a GitHub issue in this repository and include the asset ID (for example GOH-001), your proposed use, and your requested change or selection decision. Feedback is recorded in GitHub issues; the gallery itself does not save shared review decisions.

Photographs and thumbnails are included locally. Duplicate records point to a preferred image. Reference-only images and duplicates are hidden from the default view.

## Add images later

1. Save each new full-size image in Originals/ with a new, unused stable ID, starting at GOH-491 (for example Originals/GOH-491.jpg). Keep existing IDs unchanged. Save a JPEG thumbnail as Thumbnails/GOH-491.jpg.
2. Add its record to GOH_Asset_Catalog.json, following an existing image record. Update its original filename, actual file extension/path, dimensions, byte count, SHA-256 checksum, description, source/context, and tags. Remove any copied source account IDs, source links, duplicate mappings, or planned uses that do not apply. Set canonical to the new ID and working_selection to true for an active image. Add new tag labels to GOH_Tag_Taxonomy.json if needed.
3. Run `python3 GOH_Content_Bank/tools/update_catalog.py` from the repository root. This validates IDs, thumbnail paths, local originals, and supplied checksums, then refreshes the gallery, CSV, and SQLite database from JSON. Python 3 uses only its standard library.
4. Open the gallery and check the new image and filters, then commit and push the content-bank folder to GitHub.

GOH_Asset_Catalog.json is the editable source for future updates. The HTML embeds catalog data so the downloaded gallery works without a server. Keep all generated formats together in each update. See BROWSING_GUIDE.txt, CREATIVE_DIRECTION.txt, and Duplicate_Resolution.txt for the supplied editorial guidance.

## November 3 additions

Added 90 photos and one internal concept reference from GOH-Image-Uploads-2026-11-03.zip, with original files preserved. Three exact duplicates map to existing assets GOH-078, GOH-183, and GOH-218. New IDs are GOH-328 through GOH-418. Search `2026-11-03` to see the new photos; choose Include duplicates and references to also see the concept screenshot. New images retain unreviewed publication status and source notes. The source manifest and per-file import report are in imports/2026-11-03/.

## November 5 additions — Shawn Ledig / Delta Ag Fiber

Added 17 photos and 7 video clips (GOH-419 through GOH-442). Search `Delta Ag Fiber`, `Shawn Ledig`, or `2026-11-05` to find the collection. Attribution identifies the source and does not identify people shown. Bamboo imagery is labeled separately from hemp. Originals retain their supplied HEIC, JPEG, and MOV formats; Browser/ contains JPEG and MP4 viewing copies. Each new card offers a viewing link and a Download original link. MP4 viewing copies are converted at up to 1280 × 720; original videos retain their original resolution.

GOH-432 uses a silent MP4 viewing copy because the standard conversion failed; its unchanged MOV remains available through Download original.

## November 17 additions — LaRue Farms, Oregon

Added 13 photographs (GOH-443 through GOH-455), with user-supplied floral hemp and cannabinoid context. Search `LaRue Farms`, `Oregon`, or `2026-11-17`; Floral hemp and Cannabinoids are also available as content-type filters. Supplied HEIC/JPEG files remain in Originals/; JPEG viewing copies are in Browser/.

## December 15 additions — stock photos and Victory Hemp Foods

Added 25 supplied Unsplash photographs (GOH-456–480) and the ten explicitly supplied Victory Hemp Foods videos (GOH-481–490). Search `2026-12-15`, `Unsplash`, or `Victory Hemp Foods`. Photographer credits follow the supplied filenames; publication rights and releases remain unreviewed. General stock imagery is not labeled as hemp.

The ten full-length Victory viewing copies total 51.7 MB, reduced from 3.70 GB of supplied sources. H.264 MP4 copies use up to 1280 × 720, CRF 25 and a 2.5 Mbps video ceiling. Only these compressed copies are uploaded; the full-resolution Victory sources remain in the user's original Downloads folder. The import report records source filenames, sizes and SHA-256 hashes without private filesystem paths. No full-resolution Victory download is offered by the gallery.

Seven existing browser videos were also recompressed to reduce the total site size. Their supplied MOV originals remain unchanged in Git. Photo originals remain unchanged; new web JPEGs use up to 1920 pixels.

### Publishing size

GitHub Pages has a 1 GB site limit; regular Git files must stay below 100 MiB. Root `_config.yml` excludes `GOH_Content_Bank/Originals`, `imports` and `tools` from the Pages artifact. The gallery serves original downloads from the public GitHub repository through raw.githubusercontent.com when running on github.io; local browsing uses local original paths. Keep `.nojekyll` absent so Pages honors these exclusions. Browser copies and thumbnails remain on Pages.

After staging changes, run `python3 GOH_Content_Bank/tools/check_publish_size.py` before pushing. It checks all tracked files against the Git limit and conservatively totals the publishing source.

The four Bish Enterprises videos (GOH-072, GOH-089, GOH-090 and GOH-128) play from the gallery’s own MP4 files. Search `Bish` or `FiberCut`. Full-resolution originals remain in the supplied Bish archive.

The seven campaign listings use five hosted MP4s from the America 250 archive. GOH-035 uses the matching GOH-036 video. GOH-295 uses GOH-036 as a viewing fallback because the captioned MOV was unavailable. The listing identifies this difference.
