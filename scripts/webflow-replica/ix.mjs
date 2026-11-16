// Live IX2 entrances / hover targets (Ridgeline), shared by gen-page.mjs and gen-blocks.mjs.
// Pre-marks the targets in a live page's HTML with data-ix (WebflowInteractions.astro)
// and drops their IX2 initial inline opacity.
export function markIx(html) {
  // IX2 entrances (from the live interactions data: Webflow presets, 1000ms outQuart)
  const addAttr = (re, attrs) => { html = html.replace(re, (m) => (m.includes(" data-ix=") ? m : m.replace(/^<(\w+)/, `<$1 ${attrs}`))); };
  const byClass = (cls, attrs) => addAttr(new RegExp(`<[a-z0-9]+ [^>]*class="(?:[^"]* )?${cls}(?: [^"]*)?"[^>]*>`, "g"), attrs);
  const byId = (id, attrs) => addAttr(new RegExp(`<[a-z0-9]+ [^>]*data-w-id="${id}"[^>]*>`, "g"), attrs);
  byClass("slide-in", 'data-ix="up" data-ix-delay="200"');
  byClass("slide-in-2", 'data-ix="up" data-ix-delay="400"');
  byClass("slide-in-3", 'data-ix="up" data-ix-delay="600"');
  byClass("slide-in-4", 'data-ix="up" data-ix-delay="800"');
  byClass("slide-left-1", 'data-ix="left" data-ix-delay="200"');
  byClass("slide-right-1", 'data-ix="right" data-ix-delay="200"');
  byClass("content-block", 'data-ix="left" data-ix-delay="200"');
  byId("3fd4eb90-2fb2-0471-375b-7fb912625ce1", 'data-ix="flip-top"'); // home: Meet The Team
  byId("44c94316-7b04-00b5-41ec-78c06d583dd2", 'data-ix="up"');
  byId("66b8a932-b28a-1d54-30fc-042014baed1c", 'data-ix="up" data-ix-offset="10"');
  byId("66b8a932-b28a-1d54-30fc-042014baed1e", 'data-ix="up" data-ix-offset="10"');
  byId("b4e95462-5923-9ca4-34d7-5f57f087e707", 'data-ix="up" data-ix-offset="10"');
  byId("b4e95462-5923-9ca4-34d7-5f57f087e709", 'data-ix="up" data-ix-offset="10"');
  byId("caa868bb-cb69-ad68-ac1a-0a528d99375f", 'data-ix="up" data-ix-delay="200"');
  byId("f0688e8c-9735-0d7f-0092-d12a96c98d5f", 'data-ix="fade" data-ix-delay="800" data-ix-min="768"'); // blog cards (desktop/tablet only)
  byId("984da628-e679-9bda-7347-5a4da516a998", "data-banner-social"); // IX2 "Banner Social" hover
  // Flip In Top sections on the inner pages
  for (const id of ["f9995cf6-3eea-9634-3795-d0c700c06bf4", "b563ddbf-fe0c-0b88-df50-65fc9ca07bc5", "21b0e219-7cd6-e33c-6015-b1bf4f9b86e0", "71578b9e-d2a2-0925-5a3c-ab57801ade2c", "390ab115-24eb-0e1d-ac15-c6b0bd1142f4", "760dc704-8f0c-63db-e98f-65577b78a7d8", "86570943-576d-1c4c-74bd-c3b4223a69e6", "eb174c9f-67c5-a211-2113-6b30d73d34c2", "0f4c08dc-a881-8088-c3b2-46bd893a69ff"])
    byId(id, 'data-ix="flip-top"');
  byId("29fc170e-85d3-7dd2-8b3c-8c9fde480bc9", 'data-ix="up" data-ix-delay="200"');
  byId("13a3cbd0-a6c0-0233-f934-54ecbcda38ed", 'data-ix="fade" data-ix-delay="800" data-ix-min="768"'); // /blog cards
  byId("1fab8a73-f2fe-730d-b043-f27c53da2104", 'data-ix="fade" data-ix-delay="250" data-ix-min="768"'); // related posts
  byId("7f87fd87-ce56-d48c-42d3-f2ae68f89683", 'data-ix="up" data-ix-delay="1200" data-ix-min="768"'); // post title
  byId("7f87fd87-ce56-d48c-42d3-f2ae68f89685", 'data-ix="up" data-ix-delay="1450" data-ix-min="768"');
  byId("7f87fd87-ce56-d48c-42d3-f2ae68f89690", 'data-ix="up" data-ix-delay="1450" data-ix-min="768"');
  byId("5fb6039f-4bdf-818d-85e4-886842c9fbac", 'data-ix="up" data-ix-delay="200" data-ix-offset="20" data-ix-min="992"'); // team cards
  byClass("service-content-image", 'data-ix="right" data-ix-delay="200"');
  html = html.replace(/(<\w+ data-ix="[^"]*"[^>]*?) style="opacity:0"/g, "$1");
  return html;
}
