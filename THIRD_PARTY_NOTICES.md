# Third-party notices

TensorTrainer's original application code and documentation are licensed under the MIT License in [LICENSE](./LICENSE). This does not relicense third-party software or pretrained model assets.

This is an inventory of the direct dependencies declared in `package.json`, not a complete software bill of materials. Transitive dependency versions and their notices are determined by the installed dependency graph. Retain the license files and notices shipped with each dependency when redistributing bundled software.

## Direct dependencies

| Package | Purpose | Upstream license / source |
|---|---|---|
| `@tensorflow/tfjs` | Browser-side model training and inference | Apache-2.0 · [upstream license](https://github.com/tensorflow/tfjs/blob/master/LICENSE) |
| `@tensorflow-models/universal-sentence-encoder` | Pretrained sentence embeddings | Apache-2.0 · [upstream license](https://github.com/tensorflow/tfjs-models/blob/master/LICENSE) |
| `nuxt` | Application framework | MIT · [upstream license](https://github.com/nuxt/nuxt/blob/main/LICENSE) |
| `@nuxt/ui` | UI components | MIT · [upstream repository](https://github.com/nuxt/ui) |
| `@nuxthub/core` | NuxtHub integration | See the license file shipped with the resolved package · [upstream repository](https://github.com/nuxt-hub/core) |
| `@pinia/nuxt` | Pinia Nuxt integration | MIT · [upstream repository](https://github.com/vuejs/pinia) |
| `pinia` | State management | MIT · [upstream license](https://github.com/vuejs/pinia/blob/v2/packages/pinia/LICENSE) |
| `@iconify-json/heroicons` | Icon data | MIT · [upstream repository](https://github.com/iconify/iconify) |

## Pretrained model assets

The Universal Sentence Encoder package retrieves pretrained model assets from upstream hosting at runtime. Those assets are not copied into this repository or included in the JSON classifier export. The package's source-code license should not be treated as a blanket grant to redistribute separately hosted model artifacts. Check the current terms and attribution requirements at the model's upstream source before mirroring or redistributing those files.

## Verification

When preparing a release or a bundled distribution:

1. Install dependencies from the repository's lockfile.
2. Inspect the license metadata and license files for the exact resolved package versions.
3. Generate or review a complete dependency/SBOM report, including transitive dependencies.
4. Preserve all applicable third-party license and NOTICE files in the distribution.
