<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Define all site corner radii centrally through semantic Tailwind radius tokens so every element follows the same corner treatment.
- Use reference-edited product photography through shared category data so the homepage and catalog always show the same packaging.
- Keep product-specific specifications in shared product detail data, keyed by stable slug, so edits affect only the intended product and can be tested independently.
- Resolve compositions only from confirmed shared detail records; render an explicit pending state for missing compositions so catalog names are never treated as ingredient lists.
- New product-specific usage guidance belongs in the shared product details record; the detail page prefers it over legacy per-product fallbacks to keep new products isolated.
- An explicitly empty product usage array hides the usage section, so products without confirmed instructions do not inherit unrelated guidance.
- Optional product type, grind and purpose specifications live in shared detail records; the page renders them only when supplied to avoid applying mixture attributes to other products.
- Optional nut taste, kind and processing specifications live in shared detail records; render only supplied fields and omit absent forms to avoid inventing product attributes.
- Keep product galleries in shared product image data keyed by stable slug; derive catalog previews from the first gallery image so photo updates cannot diverge.
- Product search results use stable product hash anchors in the catalog; the catalog handles scrolling and highlighting on each navigation so repeated selections work below the sticky header.
- Keep unconfirmed storage limits absent in shared product details and display a pending statement instead of borrowing another product's limits.
- Key the stateful product detail view by slug so gallery and weight selections reset on related-product navigation.
