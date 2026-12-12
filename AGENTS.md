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

- Battle experiences use reusable structured phase data and remain isolated from character progress; this preserves historical-map extensibility without changing XP or unlock logic.
- Character journeys select data-defined episodes; chapter episodes retain TEMPLATE_STAGES and embedded battle chapters, while story episodes use a reusable page reader, so new characters and episodes need no component edits.
- Episode-scoped local progress uses v2 with idempotent question and completion awards; character completion requires every episode including forthcoming entries, preventing premature unlocks.
- Story prose lives in dedicated data arrays and renders as whole paragraphs; browser speech is started only by a user action and canceled on page change or unmount, preserving SSR and reading continuity.
- Story-reader navigation renders outside the animated chapter section so transforms cannot change its mobile viewport-fixed positioning.
